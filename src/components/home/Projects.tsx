import Image from "next/image";

export default function Projects() {
  return (
    <section className="mt-12 border-t border-white/10 pt-8">
      <h2 className="text-2xl font-bold text-white">Other software</h2>
      <a href="https://github.com/2xwlll/SPICESsense" target="_blank" rel="noreferrer"
        className="group mt-5 flex max-w-3xl flex-col gap-5 sm:flex-row sm:items-center">
        <Image src="/images/previews/utsa-event-analyzer.svg" alt="" width={160} height={100} className="rounded-xl" />
        <div>
          <h3 className="text-xl font-bold text-cyan-200 group-hover:text-white">Honors College Event Analyzer ↗</h3>
          <p className="mt-2 leading-7 text-slate-300">
            A Python application that analyzes Honors College attendance by event category, SPICES theme and keyword relationships.
          </p>
        </div>
      </a>
    </section>
  );
}
