import Link from "next/link";
import Image from "next/image";
import HeroStatements from "@/components/HeroStatements";
import AsciiAccent from "@/components/AsciiAccent";
import HeroVideo from "@/components/HeroVideo";

export default function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[min(100svh,740px)] items-end overflow-hidden pt-24 sm:min-h-screen">
      <Image src="/images/general/hero-bg.jpg" alt="" fill priority sizes="100vw" className="absolute inset-0 -z-20 object-cover object-center opacity-40" />
      <div aria-hidden="true" className="pointer-events-none absolute right-[-14%] top-[8%] -z-10 h-[42%] w-[92%] animate-[slow-drift_18s_ease-in-out_infinite_alternate] opacity-55 mix-blend-screen sm:right-[-4%] sm:top-[8%] sm:h-[70%] sm:w-[62%]"><HeroVideo /></div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(2,6,23,.96)_0%,rgba(2,6,23,.72)_45%,rgba(2,6,23,.3)_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_20%,rgba(34,211,238,.18),transparent_32%),linear-gradient(0deg,#020617_0%,transparent_38%)]" />
      <div aria-hidden="true" className="hero-orbit hero-orbit-one"><span /></div>
      <div aria-hidden="true" className="hero-orbit hero-orbit-two"><span /></div>
      <AsciiAccent subject="satellite" className="absolute right-[9%] top-[16%] hidden text-sm lg:flex" />
      <AsciiAccent subject="comet" className="absolute right-[13%] top-[68%] hidden text-sm lg:flex" />
      <AsciiAccent subject="stars" className="absolute right-[38%] top-[16%] hidden opacity-75 lg:flex" />
      <div className="mx-auto w-full max-w-7xl px-5 pb-12 sm:px-8 sm:pb-24">
        <div className="max-w-3xl">
          <Image src="/images/profile/current_headshot.jpg" alt="William Eric Olson" width={1000} height={1500} sizes="(min-width: 640px) 144px, 120px" priority className="mb-7 mt-5 h-[120px] w-[120px] rounded-[2rem] border-2 border-cyan-100/50 object-cover object-[center_26%] shadow-2xl shadow-cyan-950/50 sm:h-36 sm:w-36" />
          <h1 className="max-w-2xl text-5xl font-black leading-[.9] tracking-[-.055em] text-white sm:text-7xl lg:text-8xl">William<br /><span className="text-cyan-100">Eric Olson</span></h1>
          <HeroStatements />
          <p className="mt-2 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">Undergraduate Researcher at UT San Antonio</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/#research" className="button-sweep rounded-full bg-cyan-300 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:-translate-y-0.5 hover:bg-cyan-200">Research <span aria-hidden="true">↓</span></Link>
            <Link href="/cv" className="button-sweep rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-cyan-200 hover:bg-white/10">View CV</Link>
            <Link href="/publications" className="rounded-full py-3.5 text-sm font-semibold text-cyan-200 transition hover:text-white sm:px-4">Talks &amp; posters <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </div>
    </section>
  );
}
