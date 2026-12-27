"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import scenes from "@/content/cone-fade.json";

const models = ["frozen", "retrained"] as const;
const labels = { frozen: "Original", retrained: "Retrained" };
const button = "min-h-11 rounded-xl border px-3 py-2 text-sm font-bold transition hover:border-cyan-200";
const selected = "border-cyan-200 bg-cyan-200 text-slate-950";
const idle = "border-slate-600 text-slate-200";
const degrees = (angle: number) => angle.toFixed(1) + "°";

function Scene({ index, next }: { index: number; next: () => void }) {
  const scene = scenes[index];
  const [soft, setSoft] = useState(true);
  const [opening, setOpening] = useState(60);
  const [revealed, setRevealed] = useState(false);
  const [model, setModel] = useState<(typeof models)[number] | null>(null);
  const [target, setTarget] = useState(true);
  const [guides, setGuides] = useState(true);
  const predicted = model && scene[model];
  const [x, y] = scene.center;
  const error = Math.abs(opening - scene.opening);

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
      <div className="mx-auto w-full max-w-md">
        <div aria-live="polite" className="mb-3 flex flex-wrap items-center justify-between gap-1 text-sm font-semibold text-slate-300">
          <span>Scene {index + 1} of {scenes.length}</span>
          <span>{scene.lobes === 1 ? "Single cone" : "Bicone"} · 64 × 64 px</span>
        </div>
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/15 bg-black [image-rendering:pixelated]">
          <Image unoptimized fill src={soft ? scene.soft : scene.sharp}
            alt={`Simulated ${scene.lobes === 1 ? "single cone" : "bicone"} with ${soft ? "softened" : "sharp"} sides`} />
          {revealed && target && <Image unoptimized fill src={scene.target} alt="Gold reference footprint" />}
          {model && <Image unoptimized fill src={scene[model].mask} alt={labels[model] + " model footprint in cyan"} />}
          {guides && (
            <div aria-hidden="true" className="absolute h-0 w-full"
              style={{ left: (x + 0.5) / 64 * 100 + "%", top: (y + 0.5) / 64 * 100 + "%" }}>
              {Array.from({ length: scene.lobes }, (_, lobe) =>
                [-1, 1].map(side => (
                  <span key={lobe + ":" + side} className="absolute h-0.5 origin-left bg-white shadow-[0_0_3px_black]"
                    style={{
                      width: scene.radius * 1.45 / 64 * 100 + "%",
                      transform: `rotate(${scene.axis - 90 + lobe * 180 + side * opening / 2}deg)`,
                    }} />
                ))
              )}
              <span className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white ring-1 ring-black" />
            </div>
          )}
          {predicted && (
            <span aria-hidden="true" className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 ring-2 ring-black"
              style={{ left: (predicted.center[0] + 0.5) / 64 * 100 + "%", top: (predicted.center[1] + 0.5) / 64 * 100 + "%" }} />
          )}
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2" role="group" aria-label="Gas appearance">
          <button aria-pressed={soft} className={button + " " + (soft ? selected : idle)} onClick={() => setSoft(true)}>Soft sides</button>
          <button aria-pressed={!soft} className={button + " " + (!soft ? selected : idle)} onClick={() => { setSoft(false); setModel(null); }}>Sharp sides</button>
        </div>
      </div>

      <div className="space-y-5">
        {!revealed ? (
          <>
            <h2 className="text-2xl font-extrabold text-white">How wide is the cone?</h2>
            <p className="leading-7 text-slate-300">Line up the white rays with the sides of the glowing gas. You get the true center and direction. The two U-Nets have to estimate both from the soft image.</p>
            <label className="block font-bold">
              <span className="flex justify-between">Full opening <span className="text-cyan-200 tabular-nums">{opening}°</span></span>
              <input type="range" min={10} max={140} value={opening} onChange={event => setOpening(Number(event.target.value))}
                className="mt-2 block h-11 w-full cursor-pointer accent-cyan-300" />
            </label>
            <button className={button + " w-full " + selected} onClick={() => { setRevealed(true); setSoft(true); }}>Check my angle</button>
            <p className="text-sm leading-6 text-slate-400">Switch between sharp and soft sides for a hint. Both images have the same geometry and total light.</p>
          </>
        ) : (
          <>
            <div role="status">
              <h2 className="text-2xl font-extrabold text-white">You were {degrees(error)} off.</h2>
              <p className="mt-2 text-slate-300">The projected opening was <strong className="text-amber-200">{degrees(scene.opening)}</strong>.</p>
            </div>
            <table className="w-full text-left text-sm tabular-nums">
              <thead className="text-slate-400">
                <tr><th scope="col">Fit</th><th scope="col">Opening</th><th scope="col">Error</th><th scope="col">IoU</th></tr>
              </thead>
              <tbody>
                <tr className="border-t border-white/10">
                  <th scope="row" className="py-3">You</th><td>{opening}°</td><td>{degrees(error)}</td><td>—</td>
                </tr>
                {models.map(key => (
                  <tr key={key} className="border-t border-white/10">
                    <th scope="row" className="py-3">{labels[key]}</th>
                    <td>{degrees(scene[key].opening)}</td><td>{degrees(Math.abs(scene[key].opening - scene.opening))}</td>
                    <td>{scene[key].iou.toFixed(3)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="grid grid-cols-2 gap-2" role="group" aria-label="Image overlays">
              <button className={button + " " + (guides ? "bg-white text-slate-950" : idle)} aria-pressed={guides} onClick={() => setGuides(!guides)}>Your rays</button>
              <button className={button + " " + (target ? "bg-amber-200 text-slate-950" : idle)} aria-pressed={target} onClick={() => setTarget(!target)}>Reference</button>
              {models.map(key => (
                <button key={key} className={button + " " + (model === key ? selected : idle)} aria-pressed={model === key}
                  onClick={() => { setModel(model === key ? null : key); setSoft(true); }}>
                  {labels[key]} mask
                </button>
              ))}
            </div>
            <p className="text-sm leading-6 text-slate-300">The cyan mask and dot show the model’s footprint and estimated center on soft gas. IoU measures pixel overlap with the gold reference. A perfect match scores 1.</p>
          </>
        )}
        <button className={button + " w-full " + idle} onClick={next}>
          {index + 1 === scenes.length ? "Start again" : "Next scene →"}
        </button>
      </div>
    </div>
  );
}

export default function ConeFade() {
  const [index, setIndex] = useState(0);
  const lab = useRef<HTMLDivElement>(null);

  function next() {
    setIndex((index + 1) % scenes.length);
    lab.current?.focus({ preventScroll: true });
    lab.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div ref={lab} tabIndex={-1} className="scroll-mt-24" aria-label="Cone angle challenge" role="region">
      <Scene key={index} index={index} next={next} />
    </div>
  );
}
