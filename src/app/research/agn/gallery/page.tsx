import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Contact from "@/components/home/Contact";
import gallery from "@/content/agn-gallery.json";

export const metadata: Metadata = {
  title: "Ionization cone image gallery | William Eric Olson",
  description: "Explore 15 Hubble, JWST and simulated images of ionization cones with captions, display notes and full-resolution downloads.",
  alternates: { canonical: "/research/agn/gallery" },
};

export default function AgnGallery() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <Link href="/research/agn" className="inline-flex min-h-11 items-center font-bold text-cyan-200">← Cone research</Link>
        <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-6xl">Ionization cones in active galaxies</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
          These 15 images follow the light from the telescope to the simulation and the model’s predictions. Color represents brightness. Each portrait has its own scale, so compare shapes across galaxies. Select an image to see it at full size.
        </p>
        <nav aria-label="Gallery sections" className="mt-5 flex flex-wrap gap-x-6 text-sm font-bold text-cyan-200">
          <a href="#ngc1068-oxygen" className="py-3">Hubble and JWST</a>
          <a href="#bicone-fading-gas" className="py-3">Synthetic gas</a>
          <a href="#fading-gas-recovery" className="py-3">Model predictions</a>
          <a href="#credits" className="py-3">Observation credits</a>
        </nav>
        <div className="mt-8 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map(item => (
            <article key={item.src} id={item.id} className="flex min-w-0 scroll-mt-24 flex-col">
              <a href={item.src} className="flex aspect-[5/4] items-center justify-center overflow-hidden rounded-xl bg-black focus-visible:outline-2 focus-visible:outline-cyan-200">
                <Image src={item.src} alt={item.alt} width={item.width} height={item.height}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="h-full w-full object-contain" />
              </a>
              <p className="mt-5 text-sm font-semibold text-cyan-200">{item.kind}</p>
              <h2 className="mt-1 text-2xl font-bold text-white">{item.title}</h2>
              <p className="mt-3 leading-7 text-slate-300">{item.caption}</p>
              <details className="mt-3 text-sm leading-6 text-slate-400">
                <summary className="cursor-pointer py-2 font-semibold text-slate-200">Display choices</summary>
                <p className="pb-3">{item.changes}</p>
              </details>
              <a href={item.src} download className="mt-auto inline-flex min-h-11 items-center font-semibold text-cyan-200 hover:text-white">Download PNG ↓</a>
            </article>
          ))}
        </div>
        <section id="credits" className="mt-16 scroll-mt-24 border-t border-white/10 pt-8">
          <h2 className="text-2xl font-bold text-white">Observation credits</h2>
          <div className="mt-4 max-w-3xl space-y-3 leading-7 text-slate-300">
            <p>NASA/ESA Hubble · WFPC2 programs 5754 (NGC 1068) and 7273 (Circinus). I subtracted a scaled continuum image from the F502N image to highlight [O III] emission.</p>
            <p>NASA/ESA Hubble · WFC3 program 16246 (NGC 3227 and NGC 6300). The <a className="text-cyan-200 underline" href="https://archive.stsci.edu/hlsp/nlr-agn">NLR-AGN archive</a> provides the continuum-subtracted maps.</p>
            <p>NASA/ESA/CSA James Webb Space Telescope · NIRCam F187N, program 3707, observation 128 (NGC 1068), PI Adam Leroy.</p>
            <p>For the matched viewing-angle images I used the kinematic models of <a className="text-cyan-200 underline" href="https://doi.org/10.3847/1538-4357/abdcad">Revalski et al. (2021)</a> for NGC 1068 and <a className="text-cyan-200 underline" href="https://doi.org/10.1088/0067-0049/209/1/1">Fischer et al. (2013)</a> for Circinus.</p>
          </div>
        </section>
      </div>
      <Contact />
    </main>
  );
}
