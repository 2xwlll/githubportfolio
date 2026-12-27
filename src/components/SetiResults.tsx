import type { ResearchTopic } from "@/lib/research";

const positionResults = [
  { label: "Channel center", count: 47, total: 48, percent: "97.9%", color: "bg-emerald-300" },
  { label: "Half-channel offset", count: 33, total: 48, percent: "68.8%", color: "bg-cyan-300" },
];

const processingResults = [
  { label: "Running median", block: "1,024 channels", count: 2 },
  { label: "Running median", block: "3,072 channels", count: 4 },
  { label: "OFF template + median", block: "1,024 channels", count: 8 },
  { label: "OFF template + median", block: "3,072 channels", count: 16 },
];

export default function SetiResults({ resources }: { resources: NonNullable<ResearchTopic["resources"]> }) {
  return <section className="mx-auto max-w-6xl px-5 pt-2 sm:px-8" aria-labelledby="seti-results-title">
    <div className="overflow-hidden rounded-3xl border border-cyan-200/20 bg-slate-900/80">
      <div className="border-b border-white/10 px-6 py-7 sm:px-8">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-cyan-300">A closer look</p>
        <h2 id="seti-results-title" className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">Signal recovery tests</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-300">I added signals with known properties to real observations, then checked which ones the search found. Here are two things those tests showed.</p>
      </div>

      <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-2">
        <figure aria-labelledby="position-title">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-cyan-300">Starting position · ±40 Hz/s</p>
          <h3 id="position-title" className="mt-3 text-xl font-bold text-white">A small shift made a difference</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">Strictly recovered Gaussian injections, by starting position:</p>
          <div className="mt-6 space-y-5">
            {positionResults.map((item) => <div key={item.label}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm"><span className="font-semibold text-slate-200">{item.label}</span><span className="font-bold tabular-nums text-white">{item.count}/{item.total} <span className="text-slate-400">· {item.percent}</span></span></div>
              <div className="mt-2 h-4 overflow-hidden rounded-full bg-slate-700/70"><div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.count / item.total * 100}%` }} /></div>
            </div>)}
            <div aria-hidden="true" className="flex justify-between text-xs text-slate-400"><span>0%</span><span>100%</span></div>
          </div>
          <figcaption className="mt-5 text-sm leading-6 text-slate-400">96 injections across two real backgrounds. Recovery required a frequency and drift match and no matching uninjected-control hit. Signals were added to recorded power spectra; this single-crop detector test did not model the instrument response or the full survey pipeline.</figcaption>
        </figure>

        <figure aria-labelledby="processing-title">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-cyan-300">Processing choices · ±5 Hz/s</p>
          <h3 id="processing-title" className="mt-3 text-xl font-bold text-white">The search setup matters, too</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">The same 16 injected signals, tested four ways:</p>
          <div className="mt-6 space-y-3">
            {processingResults.map((item) => <div key={item.label + item.block}>
              <div className="flex flex-wrap justify-between gap-x-3 text-sm"><span className="text-slate-200">{item.label} <span className="text-slate-400">· {item.block}</span></span><span className="font-bold tabular-nums text-white">{item.count}/16</span></div>
              <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-slate-700/70"><div className={`h-full rounded-full ${item.label.startsWith("OFF") ? "bg-emerald-300" : "bg-cyan-300"}`} style={{ width: `${item.count / 16 * 100}%` }} /></div>
            </div>)}
            <div aria-hidden="true" className="flex justify-between text-xs text-slate-400"><span>0/16</span><span>16/16</span></div>
          </div>
          <figcaption className="mt-5 text-sm leading-6 text-slate-400">A paired development test on one DDO 210 background. Changing block size can also change detector statistics, so the comparison does not isolate one cause or establish a false-positive rate.</figcaption>
        </figure>
      </div>

      <div className="border-t border-white/10 bg-slate-950/50 px-6 py-7 sm:px-8">
        <h3 className="text-lg font-bold text-white">Candidate verification</h3>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">We compare three views of the target with three reference pointings. A feature in both can point to interference, but a shared feature does not explain every possible nearby signal.</p>
        <div className="mt-5 flex flex-wrap gap-2" aria-label="Observing cadence: target, reference, target, reference, target, reference">
          {[1, 2, 3, 4, 5, 6].map((scan) => <span key={scan} className={`rounded-lg border px-3 py-2 text-xs font-bold ${scan % 2 ? "border-emerald-300/30 bg-emerald-300/10 text-emerald-200" : "border-violet-300/30 bg-violet-300/10 text-violet-200"}`}>{scan % 2 ? "Target" : "Reference"} {scan}</span>)}
        </div>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-cyan-200">
          {resources.map(resource => (
            <a key={resource.href} href={resource.href} className="inline-flex min-h-11 items-center hover:text-white">
              {resource.cardLabel ?? resource.label} {resource.href.startsWith("/") ? "→" : "↗"}
            </a>
          ))}
        </div>
      </div>
    </div>
  </section>;
}
