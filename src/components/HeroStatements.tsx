"use client";

import { useEffect, useState } from "react";
import { ChevronRight, Pause, Play } from "lucide-react";

const statements = [
  <>I create <strong>synthetic filter images</strong> for Hubble and JWST to train CNNs.</>,
  <>I’m expanding the <strong>Cosmic Haystack</strong> search with mid-resolution radio data.</>,
  <>I test how accurately we can measure the <strong>opening angles</strong> of ionization cones.</>,
  <>I lead <strong>independent outreach</strong> to help high school students get started in STEM research.</>,
  <>I test radio searches with <strong>Voyager 1</strong> and simulated signals.</>,
  <>I coach <strong>student sprinters</strong> on starts and acceleration.</>,
];

export default function HeroStatements() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion) return;
    let timer: number;
    function schedule() {
      window.clearInterval(timer);
      if (!document.hidden) {
        timer = window.setInterval(() => setIndex(current => (current + 1) % statements.length), 5500);
      }
    }
    schedule();
    document.addEventListener("visibilitychange", schedule);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, [paused, reducedMotion]);

  return (
    <div className="mt-6 max-w-xl">
      <div className="grid text-xl leading-8 text-cyan-100 sm:text-2xl sm:leading-9" aria-live={paused || reducedMotion ? "polite" : "off"}>
        {statements.map((statement, position) => (
          <p key={position} aria-hidden={position !== index}
            className={`col-start-1 row-start-1 transition-opacity duration-700 motion-reduce:transition-none ${position === index ? "opacity-100" : "pointer-events-none select-none opacity-0"}`}>
            {statement}
          </p>
        ))}
      </div>
      <div className="mt-2 flex items-center gap-2 text-cyan-100/80">
        {!reducedMotion && (
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Resume statements" : "Pause statements"}
            className="grid size-10 place-items-center rounded-full hover:bg-white/10 hover:text-white">
            {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
          </button>
        )}
        <div aria-hidden="true" className="flex gap-1.5">
          {statements.map((_, position) => (
            <span key={position} className={`h-1 w-4 rounded-full ${position === index ? "bg-cyan-200" : "bg-white/25"}`} />
          ))}
        </div>
        <button type="button" aria-label="Next statement" onClick={() => setIndex((index + 1) % statements.length)}
          className="grid size-10 place-items-center rounded-full hover:bg-white/10 hover:text-white">
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
