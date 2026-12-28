# AGN ionization cone research

The [research page](../src/components/AgnResearch.tsx) follows the JWST rotation test, controlled gas experiments, center diagnostic and matched Hubble comparison. The [topic record](../src/lib/research.ts) supplies the homepage card and research index. The [image gallery](../src/app/research/agn/gallery/page.tsx) uses [caption and display metadata](../src/content/agn-gallery.json) and full-size PNGs in `public/images/research/agn/`. The [observatory guide](observatory.md) covers the two interactive labs.

## Evidence for the December 2026 update

Paths below are relative to the local IonizationCone-Automation checkout. Each experiment has its own reference definition and evaluation population.

| Website claim | Research record |
| --- | --- |
| F187N direct geometry and equal-area brightness baseline, 125 positive simulations | `results/cloudy/f187n_diffuse_host_analysis_20261204/synthetic_summary.json` |
| NGC 1068 quarter-turn, fixed sky grid, axis modulo 180° | `results/cloudy/f187n_rotation_audit_DoeKU2/run_v2/summary.json`, entry `jwst_v4_quarter` |
| Uniform emission and positive-intensity baseline | `results/simple_geometry/2026-12-15_iterative_baseline_v01/test_report.json` |
| Structured radial fade and clean flux radius | `results/simple_geometry/2026-12-20_radial_fade_r90_cpu_v1/fresh_test_seed20261220/test_report.json` |
| Angular fading, fixed sharp-image R90 and four model/input combinations | `results/simple_geometry/2026-12-24_angular_fade_cpu_v1/test_report.json` and the run README |
| Mask and nucleus substitutions | `results/simple_geometry/2026-12-24_angular_fade_cpu_v1/readout_audit.json` |
| Matched HST morphology, scale and sensitivity to centering | `results/2d/2026-12-24_matched_oiii_v1/measurements.json` and the run README |

The angular-fade study uses 205 positive scenes and 51 blank controls. IoU is averaged over positives. Geometry errors require the right lobe count. The reference heatmap is an input to the diagnostic fit and comes from the simulator. The real optical comparisons use positive residual light in equal-width sectors. The JWST rotation experiment tests consistency of a prediction on a single observation.

## Updating the gallery

1. Review the research checkout’s `outputs/outreach/README.md` and `manifest.json`. Check each image’s caption, source credits and display choices. The current collection includes seven plots from numerical data and eight original figures.
2. Copy the chosen PNGs into `public/images/research/agn/` and verify them against the manifest SHA-256 values. Keep the original dimensions. Use the image metadata in `src/content/agn-gallery.json` for title, kind, caption, alt text, changes, public path, pixel dimensions and stable anchor ID. Keep research filesystem paths out of public metadata.
3. Check the links to individual images from the research page and notebook. Keep the observation credits and the display notes with the images. If an observation changes, verify its program, instrument, filter, orientation and brightness stretch.
4. Update the research page and the homepage result together. Check the angle lab and notebook against the underlying test reports before changing their numbers. Use `npm run check` and inspect the research page, gallery, downloads and both labs on narrow and wide screens.
