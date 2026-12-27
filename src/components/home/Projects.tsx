import Image from "next/image";
import Link from "next/link";
import { profileLinks } from "@/lib/site";
import { majorProjects } from "@/lib/research";

const sideProjects = [
  {
    title: "Speed Food",
    description: "A food tracker for sprinters with recipes, shopping lists and personal food rankings.",
    repository: "Speed_Food_App",
  },
  {
    title: "Languid Elements",
    description: "A game prototype I’m developing with AI-assisted coding.",
    repository: "Languid_Elements",
  },
  {
    title: "OSCAR",
    description: "I use machine learning to flag unusual patterns in mid-resolution SETI data.",
    repository: "oscar",
  },
  {
    title: "Mid-Resolution SETI Tutorial",
    description: "A walkthrough of injecting and recovering a narrowband signal in Breakthrough Listen data.",
    repository: "midres-tutorial",
  },
  {
    title: "Portfolio website",
    description: "The source for this site, including the interactive observatory and research visualizations.",
    repository: "githubportfolio",
  },
];

export default function Projects() {
  return (
    <>
      <section aria-labelledby="major-projects">
        <h2 id="major-projects" className="scroll-mt-24 text-2xl font-extrabold text-white">Major projects</h2>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {majorProjects.map(topic => (
            <article key={topic.slug} className="flex flex-col rounded-2xl border border-white/10 bg-slate-900/60 p-6">
              <h3 className="text-xl font-extrabold text-white">
                {topic.title}
              </h3>
              <p className="mt-3 grow leading-7 text-slate-300">{topic.summary}</p>
              <div className="mt-4 flex flex-wrap gap-x-5 text-sm font-bold text-cyan-200">
                <Link href={`/research/${topic.slug}`} className="inline-flex min-h-11 items-center hover:text-white">Methods &amp; results →</Link>
                {topic.resources?.filter(resource => resource.cardLabel && resource.href.startsWith(profileLinks.github)).map(resource => (
                  <a key={resource.href} href={resource.href} className="inline-flex min-h-11 items-center hover:text-white">{resource.cardLabel} ↗</a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="minor-project" className="mt-10">
        <h2 id="minor-project" className="scroll-mt-24 text-2xl font-extrabold text-white">Minor project</h2>
        <article className="mt-5 flex flex-wrap items-center gap-6 border-y border-white/10 py-6">
          <Image src="/images/previews/utsa-event-analyzer.svg" width={160} height={100} alt="" className="rounded-xl" />
          <div className="max-w-2xl">
            <h3 className="text-xl font-bold text-white">Honors College Event Analyzer</h3>
            <p className="mt-2 leading-7 text-slate-300">I built a browser tool that turns attendance spreadsheets into reports on event turnout, SPICES themes and keyword patterns.</p>
            <div className="mt-2 flex flex-wrap gap-x-5 text-sm font-bold text-cyan-200">
              <a href={`${profileLinks.github}/SPICESsense`} className="inline-flex min-h-11 items-center hover:text-white">GitHub ↗</a>
              <a href="https://www.youtube.com/watch?v=uAhHcVu74n0" className="inline-flex min-h-11 items-center hover:text-white">Watch demo ↗</a>
            </div>
          </div>
        </article>
      </section>
      <section aria-labelledby="side-projects" className="mt-10">
        <h2 id="side-projects" className="scroll-mt-24 text-2xl font-extrabold text-white">Side projects &amp; tools</h2>
        <ul className="mt-4 divide-y divide-white/10">
          {sideProjects.map(project => (
            <li key={project.repository} className="py-4">
              <a href={`${profileLinks.github}/${project.repository}`} className="group grid gap-1 sm:grid-cols-[minmax(13rem,1fr)_2fr] sm:gap-6">
                <span className="font-bold text-cyan-200 group-hover:text-white">{project.title} ↗</span>
                <span className="leading-6 text-slate-300">{project.description}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
