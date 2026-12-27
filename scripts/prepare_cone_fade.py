"""Export the first six positive scenes from the December angular-fade test."""
import argparse
import base64
import csv
from io import BytesIO
import json
from pathlib import Path
import sys

from matplotlib import colormaps
from matplotlib.colors import AsinhNorm
import numpy as np
from PIL import Image
from scipy.ndimage import binary_erosion


def png(pixels):
    buffer = BytesIO()
    Image.fromarray(pixels).save(buffer, format="PNG")
    return "data:image/png;base64," + base64.b64encode(buffer.getvalue()).decode()


def gas(image):
    scale = AsinhNorm(linear_width=0.15, vmin=0, vmax=8, clip=True)
    return png(colormaps["magma"](scale(image), bytes=True))


def outline(mask, color):
    layer = np.zeros((*mask.shape, 4), dtype=np.uint8)
    layer[mask] = (*color, 52)
    layer[mask & ~binary_erosion(mask)] = (*color, 255)
    return png(layer)


def export(run):
    sys.path.insert(0, str(run / "source"))
    from src.simple_utils.toy_cone_progression import fit_projected_geometry

    config = json.loads((run / "config.json").read_text())
    plan = json.loads((run / "fresh_scene_plan.json").read_text())
    with (run / "fresh_measurements.csv").open() as stream:
        radii = {row["scene_id"]: float(row["sharp_r90_px"]) for row in csv.DictReader(stream)}
    models = ("frozen", "retrained")
    measurements = {}
    for model in models:
        with (run / f"{model}_soft.csv").open() as stream:
            measurements[model] = {row["scene_id"]: row for row in csv.DictReader(stream)}

    examples = []
    with np.load(run / "held_out_maps.npz") as data:
        np.testing.assert_array_equal(data["scene_ids"], [s["scene_id"] for s in plan])
        maps = {key: data[key] for key in ("sharp", "soft", "target_mask", "frozen_soft", "retrained_soft")}
        for index, scene in enumerate(plan):
            if not scene["lobe_count"]:
                continue
            target = maps["target_mask"][index]
            opening = scene["projected_full_opening_deg"]
            example = {
                "id": scene["scene_id"],
                "lobes": scene["lobe_count"],
                "sharp": gas(maps["sharp"][index]),
                "soft": gas(maps["soft"][index]),
                "target": outline(target, (255, 222, 108)),
                "opening": opening,
                "axis": scene["axis_pa_deg"],
                "radius": radii[scene["scene_id"]],
                "center": [scene["nucleus_col_px"], scene["nucleus_row_px"]],
            }
            for model in models:
                scores, nucleus = maps[f"{model}_soft"][index]
                mask = scores >= config["score_threshold"]
                fit = fit_projected_geometry(mask, nucleus, config["min_detection_pixels"])
                angle = fit["projected_full_opening_deg"]
                iou = np.count_nonzero(mask & target) / np.count_nonzero(mask | target)
                row = measurements[model][scene["scene_id"]]
                np.testing.assert_allclose([iou, abs(angle - opening)],
                                           [float(row["positive_iou"]), float(row["opening_error_deg"])])
                example[model] = {
                    "mask": outline(mask, (84, 248, 237)),
                    "opening": angle,
                    "iou": iou,
                    "center": [fit["nucleus_col_px"], fit["nucleus_row_px"]],
                }
            examples.append(example)
            if len(examples) == 6:
                break
    return examples


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("run", type=Path)
    args = parser.parse_args()
    output = Path(__file__).resolve().parents[1] / "src/content/cone-fade.json"
    output.write_text(json.dumps(export(args.run.resolve()), indent=2) + "\n")
