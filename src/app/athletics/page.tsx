import Link from "next/link";
import Navbar from "@/components/Navbar";
import AsciiSprint from "@/components/athletics/AsciiSprint";
import InteractiveTrack from "@/components/athletics/InteractiveTrack";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/athletics" },
  title: "Athletics | William Eric Olson",
  description: "Explore William Olson’s sprint times, long jump and triple jump marks on an interactive track, alongside his training and volunteer coaching.",
};

export default function AthleticsPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-5 pb-24 pt-32 text-slate-100 sm:px-8">
      <Navbar />
      <article className="mx-auto max-w-3xl">
        <p className="text-xs font-bold uppercase tracking-[.24em] text-cyan-300">Body · Athletics</p>
        <h1 className="mt-4 text-5xl font-black tracking-tight text-white">Sprinting, strength, and coaching.</h1>
        <p className="mt-7 text-lg leading-8 text-slate-300">I sprint and strength train. Athletics gives me a daily practice in doing precise work at the edge of my ability, then recovering well enough to return and improve.</p>
        <div className="mt-7"><AsciiSprint /></div>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            ["Sprint training", "I break down starts, acceleration, upright mechanics, and race execution, then use times and video to judge the result."],
            ["Strength and recovery", "Weight training develops force, while nutrition, sleep, and restraint determine whether that work can continue."],
            ["Coaching", "I volunteer as a track and field coach, mentoring student athletes in sprint training, technique development, and athletic preparation."],
          ].map(([title, text]) => <div key={title} className="rounded-2xl border border-white/10 bg-white/[.045] p-5"><h2 className="font-bold text-white">{title}</h2><p className="mt-3 text-sm leading-6 text-slate-400">{text}</p></div>)}
        </div>
        <InteractiveTrack />
        <section className="mt-14 rounded-3xl border border-cyan-300/20 bg-cyan-300/[.06] p-7 sm:p-9"><p className="text-xs font-bold uppercase tracking-[.2em] text-cyan-300">Where athletics meets building</p><h2 className="mt-3 text-2xl font-extrabold text-white">Speed Food</h2><p className="mt-4 leading-7 text-slate-300">I started building a food-tracking and recipe tool specifically for sprinters. It is an early experiment in making the everyday logistics around training easier to manage.</p><a href="https://github.com/2xwlll/Speed_Food_App" target="_blank" rel="noreferrer" className="mt-5 inline-flex text-sm font-bold text-cyan-200">See the work in progress ↗</a></section>
        <Link href="/#philosophy" className="mt-10 inline-flex text-sm font-bold text-cyan-200">← Beyond the lab</Link>
      </article>
    </main>
  );
}
