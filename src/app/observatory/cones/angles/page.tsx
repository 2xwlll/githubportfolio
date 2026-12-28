import type { Metadata } from "next";
import Link from "next/link";
import AsciiAccent from "@/components/AsciiAccent";
import Navbar from "@/components/Navbar";
import ConeFade from "@/components/labs/ConeFade";
import FrogGuide from "@/components/labs/FrogGuide";

export const metadata: Metadata = {
  title: "Guess the Opening | William Eric Olson",
  description: "Measure the projected opening of six simulated ionization cones and compare your estimates with two U-Nets.",
  alternates: { canonical: "/observatory/cones/angles" },
};

const comparisons = [
  ["Original", "Sharp", "0.900", "4.65°", "2.02°", "0.63 px", "0.76 px"],
  ["Original", "Soft", "0.769", "9.00°", "2.27°", "0.73 px", "0.69 px"],
  ["Retrained", "Soft", "0.879", "11.13°", "2.05°", "1.61 px", "1.73 px"],
  ["Retrained", "Sharp", "0.874", "11.95°", "2.23°", "1.82 px", "1.99 px"],
];

export default function ConeAnglesPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-5 pb-24 pt-32 text-slate-100 sm:px-8">
      <Navbar />
      <div className="mx-auto max-w-5xl">
        <Link href="/observatory" className="text-sm font-bold text-cyan-200">← Observatory</Link>
        <h1 className="mt-6 text-4xl font-black tracking-tight text-white sm:text-6xl">Guess the opening.</h1>
        <div className="my-7">
          <FrogGuide>Where does a cone end when the gas fades into darkness? Try measuring six simulated scenes. I’ve put the telescope away for this one.</FrogGuide>
        </div>
        <ConeFade />
        <AsciiAccent divider subject="cone" className="mt-12" />
        <section className="pt-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-white">A better mask, a worse angle</h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-300">
            On soft gas, retraining improved the overlap between the predicted and reference pixels. The estimated nucleus moved farther from its true position on average. That shift changes the angle to every pixel in the mask.
          </p>
          <p id="test-summary" className="mt-6 text-sm leading-6 text-slate-300">Mean IoU and mean absolute errors across 205 synthetic scenes with cones</p>
          <div className="mt-3 overflow-x-auto rounded-xl border border-white/10" tabIndex={0} role="region" aria-label="Synthetic test results">
            <table aria-describedby="test-summary" className="w-full text-left text-sm tabular-nums">
              <thead className="bg-slate-900 text-slate-300">
                <tr>{["Model", "IoU", "Full opening", "Axis", "Radius", "Center"].map(label =>
                  <th key={label} scope="col" className="px-2 py-3 sm:px-4">{label}</th>
                )}</tr>
              </thead>
              <tbody>
                {comparisons.map(([model, gas, ...values]) => (
                  <tr key={model + gas} className={"border-t border-white/10 " + (gas === "Soft" ? "text-cyan-100" : "text-slate-300")}>
                    <th scope="row" className="px-2 py-3 sm:px-4">{model}<span className="block text-xs font-normal text-slate-400">{gas} gas</span></th>
                    {values.map((value, index) => <td key={index} className="whitespace-nowrap px-2 py-3 sm:px-4">{value}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <details className="mt-5 rounded-xl border border-white/10 p-5">
            <summary className="cursor-pointer font-bold text-cyan-200">How the experiment works</summary>
            <div className="mt-4 max-w-3xl space-y-4 text-sm leading-7 text-slate-300">
              <p>Each pair shares the same filaments, total flux and projected opening. A raised cosine fades the gas across 8° on either side of each boundary. The reference covers the prescribed sector out to R90, the radius containing 90% of the sharp image’s flux.</p>
              <p>Both models use a 0.5 mask threshold. The fitter measures the full angle between the sides in the image plane. With the retrained mask and the reference nucleus heatmap, mean opening error fell from 11.13° to 2.54° on soft gas. The fitter estimates the center from that heatmap. This diagnostic uses information available in the simulation.</p>
              <p>The game uses the first six positive scenes from the December 24, 2026 test (seed 20261224). The test also included 51 blank scenes. Both models recovered every lobe count on both inputs. This pilot used one training initialization, zero background and no noise.</p>
              <p>The display uses the same asinh stretch for both images. The original U-Net trained on sharp sides and the retrained U-Net trained on softened sides. Both used 640 training scenes and 160 validation scenes.</p>
            </div>
          </details>
          <div className="mt-7 flex flex-wrap gap-5 font-bold text-cyan-200">
            <Link href="/observatory/cones">Trace NGC 1068 with Hubble data →</Link>
            <Link href="/research/agn">Explore the AGN research →</Link>
            <Link href="/research/agn/gallery">View the image gallery →</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
