"use client";

import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";

const ramp = " .:-=+*#%@";
const cellWidth = 10;
const cellHeight = 17;
const palettes = {
  Ember: ["#813834", "#bc4030", "#ff5832", "#ff8342", "#ffad58", "#ffca70", "#ffe095", "#fff2d3", "#fffbe8"],
  Ice: ["#245783", "#247598", "#2597b7", "#34b7cf", "#4ed4eb", "#6fe7f8", "#9af1fc", "#c5faff", "#efffff"],
  Mono: Array(9).fill("#f1f5f9"),
};
type Palette = keyof typeof palettes;
type Point = { x: number; y: number };

function sample(image: HTMLImageElement, columns: number, portrait: boolean) {
  const aspect = portrait ? 1 : image.naturalHeight / image.naturalWidth;
  const rows = Math.round(columns * aspect * cellWidth / cellHeight);
  const source = document.createElement("canvas");
  source.width = columns;
  source.height = rows;
  const context = source.getContext("2d")!;
  context.imageSmoothingQuality = "high";
  if (portrait) {
    const size = image.naturalWidth;
    context.drawImage(image, 0, size * 0.13, size, size, 0, 0, columns, rows);
  } else {
    context.drawImage(image, 0, 0, columns, rows);
  }
  const pixels = context.getImageData(0, 0, columns, rows).data;
  return Array.from({ length: rows }, (_, row) => {
    let line = "";
    for (let column = 0; column < columns; column++) {
      const offset = (row * columns + column) * 4;
      const brightness = (pixels[offset] * 0.2126 + pixels[offset + 1] * 0.7152 + pixels[offset + 2] * 0.0722) / 255;
      const intensity = portrait
        ? Math.sqrt(Math.max(0, 1 - brightness / 0.86))
        : Math.sqrt(brightness);
      line += ramp[Math.round(intensity * (ramp.length - 1))];
    }
    return line;
  });
}

function draw(context: CanvasRenderingContext2D, lines: string[], palette: Palette, pointer: Point | null) {
  const { width, height } = context.canvas;
  context.clearRect(0, 0, width, height);
  context.font = "bold 17px monospace";
  context.textAlign = "center";
  context.textBaseline = "middle";
  const radius = width * 0.14;
  for (let row = 0; row < lines.length; row++) {
    for (let column = 0; column < lines[row].length; column++) {
      const glyph = lines[row][column];
      if (glyph === " ") continue;
      const x = (column + 0.5) * cellWidth;
      const y = (row + 0.5) * cellHeight;
      const dx = pointer ? x - pointer.x * width : 0;
      const dy = pointer ? y - pointer.y * height : 0;
      const strength = pointer ? Math.max(0, 1 - Math.hypot(dx, dy) / radius) : 0;
      const index = ramp.indexOf(glyph) - 1;
      context.fillStyle = strength > 0.15 ? palettes[palette === "Ice" ? "Ember" : "Ice"][index] : palettes[palette][index];
      const bend = 0.6 * strength * strength;
      context.fillText(glyph, x - dy * bend, y + dx * bend);
    }
  }
}

export default function AsciiBlackHole({ compact = false, portrait = false }: { compact?: boolean; portrait?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [columns, setColumns] = useState(portrait ? 80 : compact ? 62 : 120);
  const [palette, setPalette] = useState<Palette>(portrait ? "Ice" : "Ember");
  const [pointer, setPointer] = useState<Point | null>(null);
  const [message, setMessage] = useState("");
  const lines = useMemo(() => image ? sample(image, columns, portrait) : [], [image, columns, portrait]);

  useEffect(() => {
    const poster = new Image();
    poster.onload = () => {
      if (!compact && window.matchMedia("(max-width: 640px)").matches) setColumns(72);
      setImage(poster);
    };
    poster.onerror = () => setMessage("The image couldn’t load.");
    poster.src = portrait ? "/images/profile/current_headshot.jpg" : "/images/general/black-hole-poster.webp";
    return () => {
      poster.onload = null;
      poster.onerror = null;
    };
  }, [compact, portrait]);

  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    if (!context || !lines.length) return;
    const frame = requestAnimationFrame(() => draw(context, lines, palette, pointer));
    return () => cancelAnimationFrame(frame);
  }, [lines, palette, pointer]);

  function movePointer(event: PointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    setPointer({ x: (event.clientX - rect.left) / rect.width, y: (event.clientY - rect.top) / rect.height });
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setMessage("ASCII copied. Paste it into a monospaced editor.");
    } catch {
      setMessage("Clipboard unavailable. Use Download text instead.");
    }
  }

  function download() {
    const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "black-hole.txt";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <div className={compact ? "w-full" : "mt-6"}>
      <canvas ref={canvas} width={columns * cellWidth} height={lines.length * cellHeight || 680}
        className={`${portrait ? "aspect-square" : "aspect-[1040/600]"} w-full touch-pan-y focus-visible:outline-2 focus-visible:outline-cyan-200 ${compact ? "" : "rounded-2xl bg-black"}`}
        aria-hidden={compact} tabIndex={compact ? undefined : 0} aria-label={compact ? undefined : "ASCII black hole. Move the pointer or use the arrow keys to swirl the characters. Escape clears the effect."}
        onPointerMove={movePointer}
        onPointerDown={movePointer}
        onPointerLeave={() => setPointer(null)}
        onBlur={() => setPointer(null)}
        onKeyDown={event => {
          if (event.key === "Escape") setPointer(null);
          const direction = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
          if (!direction) return;
          event.preventDefault();
          const { x, y } = pointer ?? { x: 0.5, y: 0.5 };
          setPointer({
            x: Math.max(0, Math.min(1, x + direction[0] * 0.05)),
            y: Math.max(0, Math.min(1, y + direction[1] * 0.05)),
          });
        }}
      />
      {!compact && (
        <>
          <div className="mt-6 grid items-center gap-5 sm:grid-cols-2">
            <label className="font-bold text-slate-200">
              <span className="flex justify-between">Detail <span className="text-sm font-medium tabular-nums text-cyan-200">{columns} columns</span></span>
              <input type="range" min={48} max={192} step={8} value={columns}
                onChange={event => { setColumns(Number(event.target.value)); setMessage(""); }}
                className="mt-1 block h-11 w-full cursor-pointer accent-cyan-200" />
            </label>
            <div className="flex gap-2 sm:justify-end" role="group" aria-label="Color palette">
              {(Object.keys(palettes) as Palette[]).map(color => (
                <button key={color} aria-pressed={palette === color} onClick={() => setPalette(color)}
                  className={`min-h-11 rounded-xl border px-4 text-sm font-bold ${palette === color ? "border-cyan-200 bg-cyan-200 text-slate-950" : "border-white/20 hover:border-cyan-200"}`}>
                  {color}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button disabled={!lines.length} onClick={copy} className="min-h-11 rounded-xl bg-cyan-200 px-4 text-sm font-bold text-slate-950 disabled:opacity-50">Copy ASCII</button>
            <button disabled={!lines.length} onClick={download} className="min-h-11 rounded-xl border border-white/20 px-4 text-sm font-bold hover:border-cyan-200 disabled:opacity-50">Download text</button>
            <p role="status" className="text-sm text-cyan-100">{message}</p>
          </div>
        </>
      )}
    </div>
  );
}
