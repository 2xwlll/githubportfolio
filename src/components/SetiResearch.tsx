import Image from "next/image";
import Link from "next/link";
import type { ResearchTopic } from "@/lib/research";
import Navbar from "@/components/Navbar";
import Contact from "@/components/home/Contact";
import SetiResults from "@/components/SetiResults";

const section = "mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20";
const heading = "text-3xl font-extrabold tracking-tight text-white sm:text-4xl";
const copy = "mt-5 max-w-3xl leading-8 text-slate-300";
const link = "inline-flex min-h-11 items-center font-bold text-cyan-200 hover:text-white";

export default function SetiResearch({ topic }: { topic: ResearchTopic }) {
  const featuredResources = topic.resources?.filter(resource => resource.featured) ?? [];
  return <main className="min-h-screen bg-slate-950 text-slate-100">
    <Navbar />
    <article>
      <header className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-12 pt-28 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:pt-32">
        <div>
          <Link href="/research" className={link}>← All research</Link>
          <p className="mt-6 text-sm font-semibold text-cyan-200">Breakthrough Listen · Green Bank Telescope</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-6xl">{topic.title}</h1>
          <p className="mt-5 text-xl leading-8 text-slate-200">{topic.summary}</p>
          <p className={copy}>A search can only find signals that survive its data and processing. I used a known spacecraft signal, controlled injections, and reference observations to explore what a mid-resolution search can recover.</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1"><Link href="/observatory/voyager" className={link}>Find Voyager’s signal →</Link><a href="https://github.com/2xwlll/midres_narrow" className={link}>Explore the search code ↗</a></div>
        </div>
        <figure className="mx-auto w-full max-w-md overflow-hidden rounded-xl border border-white/10 bg-slate-900">
          <Image priority unoptimized src={topic.image} alt={topic.imageAlt} width={1000} height={700} className="h-auto w-full" />
          <figcaption className="p-4 text-sm leading-6 text-slate-400">{topic.caption}</figcaption>
        </figure>
      </header>

      <section className="border-y border-white/10 bg-slate-900/60"><div className={section}>
        <h2 className={heading}>What does a known signal look like?</h2>
        <p className={copy}>Voyager 1 gives us a signal we know is there. Fine-resolution spectra resolve its carrier across roughly 2.79 Hz channels. The mid-resolution product samples time faster, but each channel is about 2.86 kHz wide: it can identify the channel containing the carrier without precisely measuring its frequency or resolving its drift in that channel.</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">{[
          ["2.79 Hz", "fine-resolution channel width"], ["2.86 kHz", "mid-resolution channel width"], ["1.07 s", "mid-resolution time sampling"],
        ].map(([number,label]) => <div key={label} className="rounded-xl border border-white/10 bg-slate-950 p-5"><p className="text-2xl font-extrabold text-cyan-200">{number}</p><p className="mt-2 text-sm leading-6 text-slate-400">{label}</p></div>)}</div>
        <p className={copy}>In the tested configuration, I recovered the mid-resolution channel containing the carrier in all three ON observations, with no matching OFF detections. This known-signal check does not establish sensitivity to every signal.</p>
        <Link href="/observatory/voyager" className={link}>Explore both views in the Voyager lab →</Link>
      </div></section>

      <div className="py-12 sm:py-16"><SetiResults resources={featuredResources} /></div>

      <section className="border-y border-white/10 bg-slate-900/60"><div className={section}>
        <h2 className={heading}>When the sky itself makes a candidate</h2>
        <p className={copy}>Not every ON/OFF difference is a technological signal. Toward Andromeda X, a broad feature near the hydrogen line stood out. I compared the telescope spectrum with an independent Galactic hydrogen survey at the same pointings.</p>
        <figure className="mt-8 overflow-hidden rounded-xl border border-white/10 bg-slate-900">
          <Image unoptimized src="/images/research/seti/andromeda-x-foreground.svg" alt="At the Andromeda X target and a reference pointing, independently scaled Green Bank and EBHIS profiles show similar broad shapes, with visible differences." width={1955} height={780} className="h-auto w-full" />
          <figcaption className="px-5 pb-5 text-sm leading-6 text-slate-400">One target and one reference scan. Profiles were smoothed and scaled independently; no velocity shift was fitted. The velocity conversion assumes a topocentric input frame, and the reference survey has a larger beam than the telescope.</figcaption>
        </figure>
        <p className={copy}>The broad profiles are consistent with Galactic neutral hydrogen under that frame assumption. Narrower structure and other components remain unresolved; this comparison does not exclude the whole candidate family.</p>
      </div></section>

      <section className={section}>
        <h2 className={heading}>From detections to a search catalogue</h2>
        <p className={copy}>I searched the original observations at four maximum drift limits and five detection thresholds. The processing pass completed 5,036 of 5,043 original cadence–frequency groups. Follow-up searched usable portions of the seven affected groups and eight additional groups.</p>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">{[
          ["20", "search settings per original group"], ["3,997 + 41", "original and follow-up family records"], ["4,038", "family records retained"],
        ].map(([number,label]) => <div key={label} className="rounded-xl border border-white/10 bg-slate-900 p-5"><p className="text-2xl font-extrabold text-cyan-200">{number}</p><p className="mt-2 text-sm leading-6 text-slate-400">{label}</p></div>)}</div>
        <p className={copy}>A family groups related detections; its count is not a count of independent transmitters. Many reviewed features are consistent with interference, but a shared component can sit beside additional ON-source structure. I retained all families and unresolved cases for follow-up. No candidate has been confirmed as extraterrestrial technology.</p>
        <p className={copy}>Seven original groups still have time-coverage gaps, and the shortest two-row fragment could not be validated for the search. Injection tests cover a limited set of signals and backgrounds. Together, these limits mean we cannot yet claim a survey-wide completeness measurement or population limit.</p>
      </section>

      <section className="border-t border-white/10 bg-slate-900/60"><div className={section}>
        <h2 className={heading}>What I’m exploring next</h2>
        <ul className="mt-6 max-w-3xl space-y-4 leading-7 text-slate-300">{topic.nextSteps.map(step => <li key={step} className="border-l-2 border-cyan-300/40 pl-5">{step}</li>)}</ul>
        <p className={copy}>This work grew from my Breakthrough Listen REU at UC Berkeley. The tutorial and interactive lab make the data and methods easier to explore.</p>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1">{topic.resources?.map(resource => <a key={resource.href} href={resource.href} className={link}>{resource.label} {resource.href.startsWith('/') ? '→' : '↗'}</a>)}</div>
      </div></section>
    </article>
    <Contact />
  </main>;
}
