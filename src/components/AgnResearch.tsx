import Image from "next/image";
import Link from "next/link";
import type { ResearchTopic } from "@/lib/research";
import gallery from "@/content/agn-gallery.json";
import Navbar from "@/components/Navbar";
import Contact from "@/components/home/Contact";
import ResearchFigure from "@/components/ResearchFigure";
import scenes from "@/content/cone-fade.json";

const section = "mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20";
const heading = "text-3xl font-extrabold tracking-tight text-white sm:text-4xl";
const copy = "mt-5 max-w-3xl leading-8 text-slate-300";
const link = "inline-flex min-h-11 items-center font-bold text-cyan-200 hover:text-white";

function EvidenceFigure({ file }: { file: string }) {
  const figure = gallery.find(item => item.src.endsWith(file));
  if (!figure) throw new Error("Missing AGN figure " + file);
  return (
    <figure className="mt-7">
      <a href={figure.src} className="block overflow-hidden rounded-xl">
        <Image src={figure.src} alt={figure.alt} width={figure.width} height={figure.height}
          unoptimized className="h-auto w-full" />
      </a>
      <figcaption className="mt-3 text-sm leading-6 text-slate-400">
        {figure.caption}{" "}
        <Link href={"/research/agn/gallery#" + figure.id}
          className="font-semibold text-cyan-200 underline underline-offset-4">Image notes</Link>
      </figcaption>
    </figure>
  );
}

export default function AgnResearch({ topic }: { topic: ResearchTopic }) {
  const scene = scenes[1];
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <article>
        <header className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-12 pt-28 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:pt-32">
          <div>
            <Link href="/research" className={link}>← All research</Link>
            <p className="mt-6 text-sm font-semibold text-cyan-200">UT San Antonio · MAE Research Group</p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-6xl">{topic.title}</h1>
            <p className="mt-5 text-xl leading-8 text-slate-200">{topic.summary}</p>
            <p className={copy}>{topic.whyItMatters} {topic.challenge}</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
              <Link href="/observatory/cones/angles" className="inline-flex min-h-11 items-center font-bold text-amber-200 hover:text-white">Try measuring a cone →</Link>
              <Link href="/research/agn/gallery" className={link}>Explore 15 images →</Link>
            </div>
          </div>
          <Link href="/research/agn/gallery#ngc1068-oxygen" className="mx-auto block max-w-sm overflow-hidden rounded-xl ring-1 ring-white/10">
            <Image priority unoptimized src={topic.image} alt={topic.imageAlt} width={1920} height={2280} className="h-auto w-full" />
          </Link>
        </header>

        <section className="border-y border-white/10 bg-slate-900/60">
          <div className={section}>
            <h2 className={heading}>What happens when I rotate a galaxy?</h2>
            <p className={copy}>I used CLOUDY spectra, stellar and nuclear light, dust, filter transmission, blur and noise to simulate JWST’s F187N images. On 125 held-out simulations, the model’s predicted bicone had a mean intersection over union (IoU) of 0.63. Selecting the brightest pixels over the same area gave 0.26. IoU measures the fraction of the combined footprint shared by both masks.</p>
            <EvidenceFigure file="15_rotation_test.png" />
            <p className={copy}>The JWST image of NGC 1068 contains both line and continuum light. I rotated the input by exactly 90° on a fixed grid. The predicted axis moved from 112.6° to 106.3°. Because a bicone axis repeats every 180°, the expected angle was 22.6°. This test exposed a failure of rotational consistency without requiring a labeled telescope image.</p>
          </div>
        </section>

        <section className={section}>
          <h2 className={heading}>Changing one feature of the gas at a time</h2>
          <p className={copy}>{topic.introduction} For this controlled series I used 64 × 64 images with a black background and no noise. I started with uniform cones. The model recovered almost every pixel, yet its mean opening error was 4.71°. A simple positive-intensity threshold recovered the entire mask.</p>
          <EvidenceFigure file="10_fading_gas_recovery.png" />
          <p className={copy}>I introduced a radial decline, filaments, arcs and knots inspired by Hubble observations of doubly ionized oxygen ([O III]). With no sharp outer edge, I used R90, the radius enclosing 90% of the clean line light. Retraining reduced the effective-radius error from 2.54 to 0.63 pixels. The opening error changed by only 0.09° on the same 205 simulated scenes.</p>
          <div className="mt-12 grid items-center gap-7 md:grid-cols-2">
            <div className="grid grid-cols-2 gap-3">
              {(["sharp", "soft"] as const).map(gas => (
                <figure key={gas} className="overflow-hidden rounded-xl border border-white/10 bg-black">
                  <Image unoptimized width={64} height={64} src={scene[gas]} alt={"Simulated bicone with " + gas + " sides"}
                    className="w-full [image-rendering:pixelated]" />
                  <figcaption className="bg-slate-900 py-2 text-center text-sm font-semibold">{gas === "sharp" ? "Sharp sides" : "Soft sides"}</figcaption>
                </figure>
              ))}
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">Same cone, different edges</h3>
              <p className={copy}>This bicone has a {scene.opening.toFixed(1)}° projected opening. I softened each side across 8° inward and 8° outward, keeping the gas structures, total light and display scale fixed. Both images use the same reference footprint, defined by the original sides and the sharp image’s R90.</p>
              <Link href="/observatory/cones/angles" className={link}>Measure the opening yourself →</Link>
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-slate-900/60">
          <div className={section}>
            <h2 className={heading}>{topic.featuredResult?.title}</h2>
            <p className={copy}>The original model trained on sharp-sided gas. I trained a second model from scratch on softened gas with the same 640 training scenes, 160 validation scenes and initialization seed. Both models recovered the correct lobe count in all 205 fresh positive scenes and returned no detections on 51 blanks.</p>
            <EvidenceFigure file="11_angular_recovery.png" />
            <div className="mt-8 grid gap-7 md:grid-cols-2">
              <div>
                <h3 className="text-2xl font-bold text-white">How much does the center matter?</h3>
                <p className={copy}>On the same softened images, mean IoU rose from 0.769 to 0.879 after retraining. The full-opening error increased from 9.00° to 11.13°, and the mean nucleus error rose from 0.69 to 1.73 pixels. I kept the predicted mask and gave the fitter the simulation’s reference nucleus heatmap. The opening error fell from 11.13° to 2.54°. This diagnostic uses information available in the simulation.</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-slate-950 p-5">
                <h3 className="font-bold text-white">Mean full-opening error on softened gas</h3>
                <dl className="mt-3 divide-y divide-white/10 text-sm">
                  {[
                    ["Predicted mask and center", "11.13°"],
                    ["Predicted mask, reference heatmap", "2.54°"],
                    ["Reference mask, predicted center", "13.07°"],
                    ["Reference mask and heatmap", "1.89°"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-3 py-3">
                      <dt className="text-slate-300">{label}</dt>
                      <dd className="font-bold tabular-nums text-cyan-200">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            <p className={copy}>Only 62 of 205 scenes met the joint geometry target after retraining, down from 107 with the original model. That test requires the correct lobe count, axis and opening errors within 10° each, and radius error within 10% of R90 or one pixel, whichever is larger. These are provisional criteria for this clean, single-seed experiment.</p>
            <Link href="/observatory/cones/angles#test-summary" className={link}>See all four model and input combinations →</Link>
          </div>
        </section>

        <section className={section}>
          <h2 className={heading}>How symmetric is the real gas?</h2>
          <p className={copy}>I compared Hubble [O III] maps of NGC 1068 and Circinus with 64 synthetic bicones per geometry. Published kinematic models set the viewing angles. I measured the positive residual light in two equally wide sectors and divided the opposite side’s light by the near side’s light.</p>
          <EvidenceFigure file="09_matched_viewing_angles.png" />
          <p className={copy}>In inner Circinus, the ratio stayed between 1.7% and 6.5% when I varied the center and continuum subtraction. NGC 1068 was more sensitive to centering. These two examples motivate a test of unequal lobe brightness. The maps can include unrelated gas and subtraction residuals. The toy renderer uses inclination to set the projected width. Reversing the tilt leaves its image unchanged.</p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
            <Link href="/observatory/cones" className={link}>Trace NGC 1068 →</Link>
            <Link href="/research/agn/gallery" className={link}>View the full gallery →</Link>
          </div>
          <details className="mt-6 border-t border-white/10 pt-5">
            <summary className="cursor-pointer font-bold text-cyan-200">Explore the earlier Hubble analysis of NGC 1068</summary>
            <ResearchFigure />
          </details>
        </section>

        <section className="border-t border-white/10 bg-slate-900/60">
          <div className={section}>
            <h2 className={heading}>What I’m testing next</h2>
            <ul className="mt-6 max-w-3xl space-y-4 leading-7 text-slate-300">
              {topic.nextSteps.map(step => <li key={step} className="border-l-2 border-cyan-300/40 pl-5">{step}</li>)}
            </ul>
            <p className={copy}>I developed the simulation, training and evaluation workflows with the UTSA Mid-Infrared Astrophysics &amp; Exoplanet Science Research Group. I presented the earlier framework at the Kyoto Torus Workshop and UTSA research symposia.</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1">
              {topic.resources?.filter(resource => !resource.featured).map(resource => (
                <a key={resource.href} href={resource.href} className={link}>{resource.label} ↗</a>
              ))}
            </div>
          </div>
        </section>
      </article>
      <Contact />
    </main>
  );
}
