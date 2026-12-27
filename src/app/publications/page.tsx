import type { Metadata } from "next";
import AsciiAccent from "@/components/AsciiAccent";
import Navbar from "@/components/Navbar";
import Contact from "@/components/home/Contact";
import { breakthroughListenTalkHref, presentations } from "@/lib/cv";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Talks and Posters | William Eric Olson",
  description: "Research posters and talks by William Eric Olson.",
  alternates: { canonical: "/publications" },
};

const outputs: { type: string; date: string; title: string; detail: string; href?: string; action?: string }[] = [
  { type: "Recorded talk", date: "August 2026", title: "One Person’s Trash Is Another Person’s Treasure: RFI Detection for Technosignature Searches", detail: "William Olson · Breakthrough Listen Undergraduate Research Symposium.", href: breakthroughListenTalkHref, action: "Watch talk" },
  ...presentations.map((item) => ({
    type: item.type,
    date: item.date,
    title: item.title,
    detail: `${item.authors} ${item.venue}.`,
    href: item.href,
    action: item.href ? "Open poster" : undefined,
  })),
];

export default function PublicationsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
        <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl">Talks &amp; posters</h1>
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-cyan-200">
          <Link href="/research">All research →</Link>
          <Link href="/projects">Software &amp; tutorials →</Link>
        </div>
        <AsciiAccent divider subject="book" className="mt-8" />
        <div className="divide-y divide-white/10">
          {outputs.map(item => (
            <article key={item.title + item.detail} className="grid gap-4 py-6 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <p className="text-sm font-semibold text-cyan-200">{item.type} · {item.date}</p>
                <h2 className="mt-2 text-xl font-bold leading-tight text-white">{item.title}</h2>
                <p className="mt-2 max-w-3xl leading-6 text-slate-400">{item.detail}</p>
              </div>
              {item.href && <a href={item.href} className="text-sm font-bold text-cyan-200 hover:text-white">{item.action} ↗</a>}
            </article>
          ))}
        </div>
      </div>
      <Contact />
    </main>
  );
}
