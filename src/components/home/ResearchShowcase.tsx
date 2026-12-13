import Image from "next/image";
import Link from "next/link";
import { researchTopics } from "@/lib/research";

export default function ResearchShowcase({ showNotebookLink = false }: { showNotebookLink?: boolean }) {
  return (
    <section id="research" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">Research topics</h2>
          {showNotebookLink && (
            <div className="flex shrink-0 flex-wrap items-center gap-x-5">
              <Link href="/research#research-notebook" prefetch={false} className="inline-flex min-h-11 items-center text-sm font-semibold text-slate-300 underline decoration-white/30 underline-offset-4 transition hover:text-white">
                Research notebook
              </Link>
              <Link href="/research" className="inline-flex min-h-11 items-center text-sm font-bold text-cyan-200 transition hover:text-white">All research →</Link>
            </div>
          )}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {researchTopics.map((item) => {
            const cardLinks = item.resources?.filter((resource) => resource.cardLabel) ?? [];
            const titleId = `research-card-${item.slug}`;

            return (
              <article key={item.slug} className={`motion-card flex flex-col overflow-hidden rounded-3xl border bg-slate-900/70 transition hover:-translate-y-1 hover:border-cyan-300/50 ${item.status === "Future direction" ? "border-dashed border-white/20" : "border-white/10"}`}>
                <Link href={`/research/${item.slug}`} aria-labelledby={titleId} className="group block grow focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan-200">
                  <div className="relative aspect-[16/8] overflow-hidden">
                    <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-slate-950/75 px-3 py-1.5 text-xs font-bold text-cyan-100 backdrop-blur">{item.status}</span>
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 id={titleId} className="text-3xl font-extrabold tracking-tight text-white transition group-hover:text-cyan-200">{item.title}</h3>
                      <span aria-hidden="true" className="text-xl font-bold text-cyan-200">→</span>
                    </div>
                    <p className="mt-3 max-w-prose leading-7 text-slate-300">{item.summary}</p>
                    <div className="mt-7">
                      {item.validation && <p className="mb-2 text-xs font-semibold text-slate-300">{item.validation.label}</p>}
                      <div className="grid grid-cols-3 gap-2">
                        {item.stats.map((stat) => <div key={stat.label} className="rounded-xl border border-white/10 bg-slate-950/65 p-3 sm:p-4"><p className="text-lg font-black text-cyan-200 sm:text-xl">{stat.value}</p><p className="mt-1 text-[11px] leading-4 text-slate-400 sm:text-xs">{stat.label}</p></div>)}
                      </div>
                      {item.validation && <p className="mt-3 text-sm leading-6 text-slate-300">{item.validation.observation}</p>}
                    </div>
                  </div>
                </Link>
                {cardLinks.length > 0 && (
                  <div className="flex flex-wrap gap-x-5 border-t border-white/10 px-6 py-1 sm:px-8">
                    {cardLinks.map((resource) => (
                      <a key={resource.href} href={resource.href} className="inline-flex min-h-11 items-center text-sm font-semibold text-cyan-200 underline decoration-cyan-200/40 underline-offset-4 transition hover:text-white">
                        {resource.cardLabel}
                      </a>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
