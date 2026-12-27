import type { Metadata } from "next";
import Image from "next/image";
import scenes from "@/content/cone-fade.json";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import FrogGuide from "@/components/labs/FrogGuide";

export const metadata: Metadata = {
  title: "After Hours Observatory | William Eric Olson",
  description: "Find Voyager’s radio signal, trace a Hubble image and measure simulated ionization cones with Professor Ribbit.",
  alternates: { canonical: "/observatory" },
};

const experiments = [
  {
    title: "Guess the opening",
    description: "Adjust the rays to measure a simulated cone. How close can you get to the true angle?",
    href: "/observatory/cones/angles",
    image: scenes[1].soft,
    alt: "Simulated bicone with softly fading gas",
  },
  {
    title: "Find the cone",
    description: "Trace glowing gas in a Hubble image of NGC 1068 and compare your outline with a model.",
    href: "/observatory/cones",
    image: "/labs/cones/ngc1068.webp",
    alt: "Hubble [O III] emission in NGC 1068",
  },
  {
    title: "Find Voyager",
    waterfall: true,
    description: "Pick out the spacecraft’s radio signal and see what changes when you zoom in.",
    href: "/observatory/voyager",
    image: "/images/research/voyager-mid.webp",
    alt: "Voyager 1 radio power in a mid-resolution observation",
  },
  {
    title: "ASCII black hole",
    description: "Turn light into characters, swirl the disk and copy your artwork as text.",
    href: "/observatory/ascii",
    image: "/images/general/black-hole-poster.webp",
    alt: "A glowing disk around a black hole",
  },
];

export default function ObservatoryPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-5 pb-24 pt-24 text-slate-100 sm:px-8 sm:pt-32">
      <Navbar />
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="text-sm font-bold text-cyan-200">← Home</Link>
        <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-6xl">After Hours Observatory</h1>
        <div className="my-6">
          <FrogGuide>Pick an experiment or play with light. I’ll help you along the way.</FrogGuide>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {experiments.map(experiment => (
            <Link href={experiment.href} key={experiment.href} className="group flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-slate-900/70 transition hover:border-cyan-200/60">
              <div className="relative aspect-[912/560] bg-black">
                <Image src={experiment.image} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" alt={experiment.alt}
                  className={experiment.waterfall ? "object-cover" : "object-contain [image-rendering:pixelated]"} />
              </div>
              <div className="flex grow flex-col p-5 sm:p-6">
                <h2 className="text-2xl font-extrabold text-white group-hover:text-cyan-200">{experiment.title}</h2>
                <p className="mt-3 leading-7 text-slate-300">{experiment.description}</p>
                <span className="mt-auto pt-5 text-sm font-bold text-cyan-200">{experiment.href === "/observatory/ascii" ? "Make ASCII art" : "Start experiment"} →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
