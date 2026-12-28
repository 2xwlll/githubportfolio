import Link from "next/link";
import Image from "next/image";

export default function BeyondTheLab() {
  const pillars = [
    {
      title: "Body",
      subtitle: "Sprinting and coaching",
      text: "I train for the 100 and 200 metres and volunteer as a track and field coach, helping student athletes develop their sprint technique.",
      link: "Track and coaching",
      href: "/athletics",
      image: "/images/athletics/bolt-svgrepo-com.svg",
    },
    {
      title: "Mind",
      subtitle: "Strategy games and side projects",
      text: "I build Yu-Gi-Oh decks and work on Speed Food, a food-tracking and recipe tool for sprinters.",
      link: "Games and side projects",
      href: "/hobbies",
      image: "/images/hobbies/card-game-svgrepo-com.svg",
    },
    {
      title: "Character",
      subtitle: "Learning from setbacks",
      text: "When a race or an experiment falls short, I pick one measurable change and test it on the next attempt.",
      link: "How I handle setbacks",
      href: "/attitude",
      image: "/images/attitude/attitude-negative-perspective-svgrepo-com.svg",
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
          <Link
            key={pillar.title}
            href={pillar.href}
            aria-label={`${pillar.title}: ${pillar.link}`}
            className="group motion-card rounded-3xl border border-white/10 bg-slate-900/70 p-8 transition duration-300 hover:-translate-y-2 hover:border-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
          >
            <div className="flex items-start justify-between gap-5">
              <h3 className="text-2xl font-extrabold tracking-tight text-white">
                {pillar.title}
              </h3>
              <span className="floating-icon grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-cyan-300/20 bg-cyan-300/10">
                <Image src={pillar.image} alt="" width={24} height={24} className="h-6 w-6 opacity-85 invert" />
              </span>
            </div>

            <p className="mt-2 text-cyan-400 font-medium">
              {pillar.subtitle}
            </p>

            <p className="mt-6 leading-8 text-slate-400">
              {pillar.text}
            </p>

            <span className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-cyan-200 transition group-hover:gap-3">
              {pillar.link} <span aria-hidden="true">→</span>
            </span>
          </Link>
        ))}
        </div>
      </div>
    </section>
  );
}
