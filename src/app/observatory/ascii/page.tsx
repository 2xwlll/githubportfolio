import type { Metadata } from "next";
import Link from "next/link";
import AsciiAccent from "@/components/AsciiAccent";
import Navbar from "@/components/Navbar";
import AsciiBlackHole from "@/components/labs/AsciiBlackHole";

export const metadata: Metadata = {
  title: "ASCII Black Hole | William Eric Olson",
  description: "Turn a black-hole illustration into ASCII art, swirl the characters and export the text.",
  alternates: { canonical: "/observatory/ascii" },
};

export default function AsciiPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-5 pb-20 pt-24 text-slate-100 sm:px-8 sm:pt-28">
      <Navbar />
      <div className="mx-auto max-w-4xl">
        <Link href="/research" className="text-sm font-bold text-cyan-200">← Research projects</Link>
        <h1 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">ASCII black hole</h1>
        <p className="mt-3 leading-7 text-slate-300">Move across the disk to swirl the characters. Use the arrow keys for finer control.</p>
        <AsciiBlackHole />
        <AsciiAccent subject="stars" divider className="mt-8" />
        <p className="mt-6 max-w-2xl text-sm leading-6 text-slate-400">
          Each character represents the brightness of a patch of the original illustration.
          The swirl is a visual effect. Text exports use the original character positions.
        </p>
      </div>
    </main>
  );
}
