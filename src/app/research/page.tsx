import type { Metadata } from "next";
import AsciiAccent from "@/components/AsciiAccent";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import { majorProjects, researchTopics } from "@/lib/research";
import AsciiBlackHole from "@/components/labs/AsciiBlackHole";
import ResearchNotebook from "@/components/home/ResearchNotebook";
import Contact from "@/components/home/Contact";
import ProjectFrogLink from "@/components/labs/ProjectFrogLink";

export const metadata: Metadata = {
  title: "Astrophysics Research | William Eric Olson",
  description: "Explore William Olson’s research on active galaxies, ionization cone detection, astronomical machine learning, and Breakthrough Listen radio searches.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  const methods = researchTopics.find(topic => topic.slug === "ml");
  const future = researchTopics.find(topic => topic.slug === "hwo");

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-28 sm:px-8 sm:pt-32">
        <header className="flex items-center justify-between gap-4">
          <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl">Research</h1>
          <Link href="/observatory/ascii" aria-label="Explore the interactive ASCII black hole" prefetch={false}
            className="w-32 shrink-0 rounded-xl sm:w-52">
            <AsciiBlackHole compact />
          </Link>
        </header>
        <nav aria-label="Research links" className="mt-4 flex flex-wrap gap-x-6 text-sm font-bold text-cyan-200">
          <Link href="#research-notebook" className="py-3 hover:text-white">Research notebook</Link>
          <Link href="/publications" className="py-3 hover:text-white">Talks &amp; posters</Link>
          <Link href="/observatory" className="py-3 text-amber-200 hover:text-white">Interactive labs</Link>
          <Link href="/projects" className="py-3 hover:text-white">All projects</Link>
        </nav>
        <AsciiAccent divider subject="stars" className="mt-6" />
        <section>
          {majorProjects.map(topic => (
            <article key={topic.slug} className="border-b border-white/10 py-7">
              <h2 className="text-2xl font-bold text-white">
                <Link href={`/research/${topic.slug}`} className="hover:text-cyan-200">{topic.title} →</Link>
              </h2>
              <p className="mt-3 max-w-3xl leading-7 text-slate-300">{topic.summary}</p>
              <div className="mt-3 flex flex-wrap gap-x-6 text-sm font-bold text-cyan-200">
                {topic.resources?.map(resource => (
                  <a href={resource.href} key={resource.href} className="inline-flex min-h-11 items-center hover:text-white">
                    {resource.cardLabel ?? resource.label} {resource.href.startsWith("/") ? "→" : "↗"}
                  </a>
                ))}
              </div>
            </article>
          ))}
        </section>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {methods && <Link href="/research/ml" className="group block">
            <h2 className="text-sm font-semibold text-slate-400">Methods</h2>
            <p className="mt-2 text-lg font-bold text-cyan-200 group-hover:text-white">{methods.title} →</p>
          </Link>}
          {future && <Link href="/research/hwo" className="group block">
            <h2 className="text-sm font-semibold text-slate-400">Future interests</h2>
            <p className="mt-2 text-lg font-bold text-cyan-200 group-hover:text-white">{future.title} →</p>
          </Link>}
        </div>
        <ProjectFrogLink />
      </div>
      <ResearchNotebook />
      <Contact />
    </main>
  );
}
