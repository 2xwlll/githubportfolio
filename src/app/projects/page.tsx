import type { Metadata } from "next";
import Link from "next/link";
import AsciiAccent from "@/components/AsciiAccent";
import Navbar from "@/components/Navbar";
import Projects from "@/components/home/Projects";
import Contact from "@/components/home/Contact";
import AsciiBlackHole from "@/components/labs/AsciiBlackHole";
import ProjectFrogLink from "@/components/labs/ProjectFrogLink";

export const metadata: Metadata = {
  title: "Projects | William Eric Olson",
  description: "William Olson’s research software, student engagement tools, sprint nutrition app and game projects.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-24 sm:px-8 sm:pt-28">
        <header className="mb-8 flex items-center justify-between gap-4">
          <div>
            <Link href="/#projects" className="text-sm font-bold text-cyan-200">← Home</Link>
            <h1 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-6xl">Projects</h1>
            <nav aria-label="Project sections" className="mt-4 flex flex-wrap gap-x-5 text-sm font-semibold text-cyan-200">
              <a href="#major-projects" className="py-2 hover:text-white">Major projects</a>
              <a href="#minor-project" className="py-2 hover:text-white">Minor project</a>
              <a href="#side-projects" className="py-2 hover:text-white">Side projects &amp; tools</a>
            </nav>
          </div>
          <div className="w-36 shrink-0 sm:w-56" role="img" aria-label="ASCII portrait of William Olson">
            <AsciiBlackHole compact portrait />
          </div>
        </header>
        <AsciiAccent divider subject="code" className="mb-8" />
        <Projects />
        <ProjectFrogLink />
      </div>
      <Contact />
    </main>
  );
}
