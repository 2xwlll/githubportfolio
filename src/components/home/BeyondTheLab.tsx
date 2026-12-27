import Link from "next/link";
import AsciiAccent from "@/components/AsciiAccent";

export default function BeyondTheLab() {
  const pillars = [
    {
      title: "Body",
      subtitle: "Sprinting and coaching",
      text: "I train for the 100 and 200 metres and volunteer as a track and field coach, helping student athletes develop their sprint technique.",
      link: "Track and coaching",
      href: "/athletics",
      art: "runner" as const,
    },
    {
      title: "Mind",
      subtitle: "Strategy games and side projects",
      text: "I build Yu-Gi-Oh decks and work on Speed Food, a food-tracking and recipe tool for sprinters.",
      link: "Games and side projects",
      href: "/hobbies",
      art: "cards" as const,
    },
    {
      title: "Character",
      subtitle: "Learning from setbacks",
      text: "When a race or an experiment falls short, I pick one measurable change and test it on the next attempt.",
      link: "How I handle setbacks",
      href: "/attitude",
      art: "mountain" as const,
    },
  ];

  return (
    <section
      id="philosophy"
      className="relative isolate overflow-hidden border-y border-white/10 bg-slate-950 scroll-mt-20 px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_88%_18%,rgba(34,211,238,.13),transparent_28%)]" />
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-6 text-xl font-bold text-white">Beyond the lab</h2>

        <div className="grid gap-5 md:grid-cols-3">
        {pillars.map((pillar) => (
          <div
            key={pillar.title}
            className="motion-card rounded-3xl border border-white/10 bg-slate-900/70 p-6 lg:p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-300"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-2xl font-extrabold tracking-tight text-white">
                {pillar.title}
              </h3>
              <AsciiAccent subject={pillar.art} className="shrink-0" />
            </div>

            <p className="mt-2 text-cyan-400 font-medium">
              {pillar.subtitle}
            </p>

            <p className="mt-6 leading-8 text-slate-400">
              {pillar.text}
            </p>

            <Link
              href={pillar.href}
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-cyan-200 transition hover:gap-3"
            >
              {pillar.link} <span aria-hidden="true">→</span>
            </Link>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
}
