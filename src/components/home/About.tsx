import AsciiAccent from "@/components/AsciiAccent";
import Link from "next/link";
import { researchAdvisor } from "@/lib/cv";

export default function About() {
  return (
    <section id="about" className="scroll-mt-20 border-y border-white/10 bg-slate-900 py-14 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          <div className="flex max-w-lg items-center justify-between gap-4">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">About me</h2>
            <AsciiAccent subject="planet" />
          </div>
          <p className="mt-4 max-w-lg leading-7 text-slate-300">
            I study physics at UT San Antonio and minor in mathematics and astrophysics.
            I research active galaxies in the MAE Research Group with my advisor, <a href={researchAdvisor.href} className="text-cyan-200 underline decoration-cyan-200/40 underline-offset-4 hover:text-white">Dr. {researchAdvisor.name}</a>.
            I study how the shape of glowing gas affects measurements of ionization cones.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">My path into astronomy</h3>
          <p className="mt-3 max-w-lg leading-7 text-slate-300">I started with infrared images of active galaxies at UTSA. In 2026, I presented my work in Kyoto and joined Breakthrough Listen at UC Berkeley to search for radio signals.</p>
          <Link href="/about" className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-cyan-200 underline decoration-cyan-200/40 underline-offset-4 hover:text-white">
            Full bio and timeline →
          </Link>
        </div>
      </div>
    </section>
  );
}
