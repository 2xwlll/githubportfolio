import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import FrogGuide from "@/components/labs/FrogGuide";

export const metadata: Metadata = {
  title: "After Hours Observatory | William Eric Olson",
  description: "Find Voyager’s radio signal, trace a Hubble image and measure simulated ionization cones with Professor Ribbit.",
  alternates: { canonical: "/observatory" },
};

export default function ObservatoryPage() {
  return <main className="min-h-screen bg-slate-950 px-5 pb-24 pt-32 text-slate-100 sm:px-8"><Navbar /><div className="mx-auto max-w-5xl">
    <Link href="/" className="text-sm font-bold text-cyan-200">Back to the main site</Link>
    <p className="mt-10 text-xs font-bold uppercase tracking-[.24em] text-cyan-300">The observatory after hours</p>
    <h1 className="mt-4 text-5xl font-black tracking-tight text-white sm:text-7xl">A little curiosity goes a long way.</h1>
    <p className="mt-7 max-w-3xl text-lg leading-8 text-slate-300">You found the night shift. Explore telescope data and simulated galaxies with a very enthusiastic frog.</p>
    <div className="mt-10"><FrogGuide>I’m Professor Ribbit. My telescope is small; my questions are not. Pick an experiment, make your own prediction, then inspect the evidence.</FrogGuide></div>
    <div className="mt-10 grid gap-6 md:grid-cols-3">
      <Link href="/observatory/voyager" className="group rounded-3xl border border-white/10 bg-slate-900/70 flex flex-col p-6 transition hover:border-cyan-200/50 hover:bg-slate-900"><p className="text-sm font-bold text-cyan-300">Radio astronomy</p><h2 className="mt-4 text-3xl font-extrabold text-white">Find Voyager.</h2><p className="mt-5 leading-8 text-slate-400">Find a spacecraft’s radio carrier in telescope observations. Explore what fine and mid-resolution data let you see.</p><span className="mt-auto pt-7 text-sm font-bold text-cyan-200">Enter the signal lab</span></Link>
      <Link href="/observatory/cones" className="group rounded-3xl border border-white/10 bg-slate-900/70 flex flex-col p-6 transition hover:border-cyan-200/50 hover:bg-slate-900"><p className="text-sm font-bold text-cyan-300">Astronomical imaging</p><h2 className="mt-4 text-3xl font-extrabold text-white">Find the cone.</h2><p className="mt-5 leading-8 text-slate-400">Trace an HST image, then compare your region with a U-Net prediction and published cone geometry projected onto the galaxy.</p><span className="mt-auto pt-7 text-sm font-bold text-cyan-200">Enter the cone lab</span></Link>
      <Link href="/observatory/cones/angles" className="flex flex-col rounded-3xl border border-amber-200/25 bg-slate-900/70 p-6 transition hover:border-amber-200/60 hover:bg-slate-900">
        <p className="text-sm font-bold text-amber-200">Synthetic galaxies</p>
        <h2 className="mt-4 text-3xl font-extrabold text-white">Guess the opening.</h2>
        <p className="mt-5 leading-8 text-slate-400">How wide is a cone with fading edges? Adjust the rays and compare your angle with two models.</p>
        <span className="mt-auto pt-7 text-sm font-bold text-amber-200">Measure a cone</span>
      </Link>
    </div>
    <p className="mt-10 text-sm leading-7 text-slate-500">These are guided explorations. Each lab includes its data source, display choices, and the limits of its comparison.</p>
  </div></main>;
}
