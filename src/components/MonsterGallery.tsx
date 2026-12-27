"use client";

import Image from "next/image";
import { useState } from "react";

const monsters = [
  { name: "Dark Magician", art: "magician", artist: "MaskedYusei" },
  { name: "Red-Eyes Black Dragon", art: "dragon", artist: "Nhociory" },
  { name: "Toon Dark Magician", art: "toon" },
];

export default function MonsterGallery() {
  const [index, setIndex] = useState(0);
  const monster = monsters[index];
  const src = `/images/ascii/${monster.art}.webp`;

  return (
    <section aria-labelledby="monster-heading" className="grid items-center gap-6 border-t border-white/10 py-10 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.85fr)]">
      <div>
        <h2 id="monster-heading" className="text-2xl font-extrabold text-white">Monsters in ASCII</h2>
        <div className="mt-5 flex flex-wrap gap-2 sm:flex-col sm:items-start" role="group" aria-label="Choose a monster">
          {monsters.map(({ name }, position) => (
            <button type="button" key={name} aria-pressed={index === position} onClick={() => setIndex(position)}
              className={`min-h-11 rounded-xl border px-4 text-sm font-bold transition-colors ${index === position ? "border-violet-200 bg-violet-200 text-slate-950" : "border-white/15 text-slate-200 hover:border-violet-200"}`}>
              {name}
            </button>
          ))}
        </div>
        <a href={src} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center text-sm font-bold text-violet-200 hover:text-white">
          View full resolution ↗
        </a>
        {monster.artist && <p className="mt-1 text-xs text-slate-400">Original artwork by {monster.artist}</p>}
      </div>
      <a href={src} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-2xl border border-violet-200/20">
        <Image src={src} alt={`${monster.name} rendered in colored ASCII characters`} width={2048} height={2044}
          sizes="(min-width: 900px) 555px, (min-width: 640px) 60vw, 90vw"
          className="w-full motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:scale-105" />
      </a>
    </section>
  );
}
