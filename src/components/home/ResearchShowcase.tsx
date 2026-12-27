import Image from "next/image";
import Link from "next/link";
import AsciiBlackHole from "@/components/labs/AsciiBlackHole";
import Projects from "./Projects";
import { researchTopics, type ResearchTopic } from "@/lib/research";

function ResearchCard({ topic }: { topic: ResearchTopic }) {
  const { slug, title, image, imageAlt, caption, featuredResult, resources } = topic;
  const isCone = slug === "agn";
  const cardLinks = resources?.filter(resource => resource.cardLabel) ?? [];
  const titleId = `research-card-${slug}`;

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 transition hover:border-cyan-300/50">
      <Link href={`/research/${slug}`} aria-labelledby={titleId} className="group block focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan-200">
        <figure className="bg-black">
          <div className="relative aspect-[912/560]">
            <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw"
              className={isCone ? "object-contain [image-rendering:pixelated]" : "object-cover"} />
          </div>
          {caption && <figcaption className="px-4 py-2 text-center text-xs leading-5 text-slate-300">{caption}</figcaption>}
        </figure>
        <div className="px-6 pt-6 sm:px-8 sm:pt-8">
          <p className="text-sm font-bold text-cyan-300">{isCone ? "Active galactic nuclei" : "Radio astronomy · SETI"}</p>
          <div className="mt-2 flex items-baseline justify-between gap-3">
            <h3 id={titleId} className="text-2xl font-extrabold tracking-tight text-white transition group-hover:text-cyan-200 sm:text-3xl">
              {title}
            </h3>
            <span aria-hidden="true" className="text-xl font-bold text-cyan-200">→</span>
          </div>
        </div>
      </Link>
      <div className="grow px-6 pb-6 sm:px-8 sm:pb-8">
        <p className="mt-3 max-w-prose leading-7 text-slate-300">{topic.summary}</p>
        {isCone && <p className="mt-4 text-sm font-semibold text-slate-300">Retraining on softened gas · 205 simulated scenes</p>}
        <dl className="mt-4 grid grid-cols-2 gap-3">
          {(isCone && featuredResult ? featuredResult.measurements : topic.stats.slice(0, 2)).map(stat => (
            <div key={stat.label} className="flex flex-col justify-between gap-1 border-t border-white/15 pt-3">
              <dt className="text-xs leading-5 text-slate-400 sm:text-sm">{stat.label}</dt>
              <dd className="text-base font-black tabular-nums text-cyan-200 sm:text-xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {cardLinks.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-white/10 px-6 py-3 sm:px-8">
          {cardLinks.map(resource => (
            <a key={resource.href} href={resource.href}
              className={`inline-flex min-h-11 items-center text-sm font-bold transition hover:text-white ${resource.href.startsWith("/observatory/") ? "text-amber-200" : "text-cyan-200"}`}>
              {resource.cardLabel} {resource.href.startsWith("/observatory/") && <span aria-hidden="true" className="ml-1">→</span>}
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export default function ResearchShowcase({ featuredOnly = false }: { featuredOnly?: boolean }) {
  const topics = researchTopics.filter(topic => topic.slug === "agn" || topic.slug === "seti");
  const methods = researchTopics.find(topic => topic.slug === "ml");
  const future = researchTopics.filter(topic => topic.status === "Future direction");
  const Heading = featuredOnly ? "h2" : "h1";

  return (
    <section id="research" className="scroll-mt-8 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-8 grid grid-cols-[1fr_auto] items-center gap-x-3 sm:gap-x-6">
          <Heading className="text-2xl font-extrabold tracking-tight text-white sm:text-5xl">Research projects</Heading>
          <Link href="/observatory/ascii" aria-label="Explore the interactive ASCII black hole" prefetch={false}
            className="w-24 shrink-0 rounded-xl opacity-90 transition hover:opacity-100 sm:row-span-2 sm:w-44">
            <AsciiBlackHole compact />
          </Link>
          <div className="col-span-2 flex flex-wrap items-center gap-x-5 text-sm font-bold sm:col-span-1 sm:mt-3">
            {featuredOnly && <Link href="/research" className="inline-flex min-h-11 items-center text-cyan-200 hover:text-white">All research →</Link>}
            <Link href="/research#research-notebook" prefetch={false} className="inline-flex min-h-11 items-center text-slate-300 hover:text-white">Research notebook</Link>
            <Link href="/observatory" prefetch={false} className="inline-flex min-h-11 items-center text-amber-200 hover:text-white">Try an experiment →</Link>
          </div>
        </div>
        <div id="projects" className="grid scroll-mt-24 gap-6 lg:grid-cols-2">
          {topics.map(topic => <ResearchCard key={topic.slug} topic={topic} />)}
        </div>
        {!featuredOnly && (
          <>
            {methods && (
              <section className="mt-12 border-t border-white/10 pt-8">
                <h2 className="text-2xl font-bold text-white">Methods</h2>
                <Link href="/research/ml" className="mt-5 block max-w-3xl">
                  <h3 className="text-xl font-bold text-cyan-200 hover:text-white">{methods.title} →</h3>
                  <p className="mt-2 leading-7 text-slate-300">{methods.summary}</p>
                </Link>
              </section>
            )}
            <Projects />
            <section className="mt-12 border-t border-white/10 pt-8">
              <h2 className="text-2xl font-bold text-white">Future interests</h2>
              {future.map(topic => (
                <Link key={topic.slug} href={`/research/${topic.slug}`} className="mt-5 block max-w-3xl">
                  <h3 className="text-xl font-bold text-cyan-200 hover:text-white">{topic.title} →</h3>
                  <p className="mt-2 leading-7 text-slate-300">{topic.summary}</p>
                </Link>
              ))}
            </section>
          </>
        )}
      </div>
    </section>
  );
}
