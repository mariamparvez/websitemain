import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { BUTTON, BUTTON_ICON } from "./button";
import { ArrowUpRight } from "lucide-react";
import { ParticlesBackground } from "./ParticlesBackground";
const mediaRoot = "https://raw.githubusercontent.com/mariamparvez/designs/master/src/components/bestdesigns";
const designs = [
  { id: 1, src: `${mediaRoot}/1.gif`, alt: "Animated graphic design 01" },
  { id: 2, src: `${mediaRoot}/2.gif`, alt: "Animated graphic design 02" },
  { id: 3, src: `${mediaRoot}/3.gif`, alt: "Animated graphic design 03" },
  { id: 4, src: `${mediaRoot}/4.gif`, alt: "Animated graphic design 04" },
  { id: 5, src: `${mediaRoot}/5.gif`, alt: "Animated graphic design 05" },
  { id: 6, src: `${mediaRoot}/6.gif`, alt: "Animated graphic design 06" },
  ...[7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22].map((id) => ({
    id,
    src: `${mediaRoot}/${id}${id === 10 || id === 11 ? ".JPG" : ".jpg"}`,
    alt: `Graphic design ${String(id).padStart(2, "0")}`,
  })),
];

type TrailImage = { key: number; src: string; alt: string; x: number; y: number; rotate: number };

const MAX_VISIBLE = 7;
const SPACING = 90; // px the pointer must travel before the next design appears
const LIFETIME = 1100; // ms a design stays before fading

/** Photo trail: designs appear along the cursor's path and fade away. */
export function Designs() {
  const areaRef = useRef<HTMLDivElement>(null);
  const [trail, setTrail] = useState<TrailImage[]>([]);
  const counter = useRef(0);
  const last = useRef<{ x: number; y: number } | null>(null);
  const pointerInside = useRef(false);

  const spawn = useCallback((x: number, y: number) => {
    const n = counter.current++;
    const d = designs[n % designs.length];
    const item = { key: n, src: d.src, alt: d.alt, x, y, rotate: ((n * 37) % 14) - 7 };
    setTrail((t) => [...t.slice(-(MAX_VISIBLE - 1)), item]);
    window.setTimeout(() => setTrail((t) => t.filter((i) => i.key !== item.key)), LIFETIME);
  }, []);

  // Preload so the trail never shows blank frames
  useEffect(() => {
    designs.forEach((d) => { const img = new Image(); img.src = d.src; });
  }, []);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = areaRef.current!.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    pointerInside.current = true;
    const p = last.current;
    if (!p || Math.hypot(x - p.x, y - p.y) > SPACING) {
      last.current = { x, y };
      spawn(x, y);
    }
  };

  // No cursor (phones, or mouse elsewhere): the trail draws itself along a looping path
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t = 0;
    const id = window.setInterval(() => {
      const el = areaRef.current;
      if (!el || pointerInside.current) return;
      const { width, height } = el.getBoundingClientRect();
      t += reduce ? 1.2 : 0.55;
      const x = width / 2 + Math.sin(t) * width * 0.36;
      const y = height / 2 + Math.sin(t * 2) * height * 0.28;
      spawn(x, y);
    }, 420);
    return () => window.clearInterval(id);
  }, [spawn]);

  return (
    <section id="designs" className="relative flex h-[70svh] min-h-[460px] flex-col overflow-hidden border-t-2 border-[#fdfdfd]/15 bg-[#121212]">
      <ParticlesBackground />
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 pt-6 text-center sm:px-6 md:pt-8 lg:px-8">
        <h2 className="mb-2 text-3xl font-black text-[#fdfdfd] md:text-5xl">
          Creative <span className="text-[#3d38f5]">Graphic Designs</span>
        </h2>
        <p className="mx-auto max-w-3xl text-base text-[#b8b8b8]">
          Around 2019, I started my freelance journey by doing these designs. I had a lot of fun as a gigster!
        </p>
      </div>

      <div
        ref={areaRef}
        onPointerMove={onMove}
        onPointerLeave={() => { pointerInside.current = false; last.current = null; }}
        className="relative z-10 flex-1 cursor-crosshair"
        aria-label="Graphic designs appear as you move your cursor here"
      >
        <p aria-hidden className="pointer-events-none absolute inset-0 grid place-items-center text-sm text-[#fdfdfd]/25">
          <span className="hidden md:inline">Move your cursor here</span>
        </p>
        <AnimatePresence>
        {trail.map((item, i) => (
          <motion.img
            key={item.key}
            src={item.src}
            alt={item.alt}
            draggable={false}
            className="pointer-events-none absolute w-[132px] -translate-x-1/2 -translate-y-1/2 border border-[#fdfdfd]/20 object-cover shadow-[0_20px_40px_-12px_rgba(0,0,0,.8)] sm:w-[170px] md:w-[200px]"
            style={{ left: item.x, top: item.y, zIndex: i, aspectRatio: "1 / 1" }}
            initial={{ opacity: 0, scale: 0.86, rotate: item.rotate - 4 }}
            animate={{ opacity: 1, scale: 1, rotate: item.rotate }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", duration: 0.35, bounce: 0 }}
          />
        ))}
        </AnimatePresence>
      </div>

      <div className="relative z-20 mx-auto flex w-full max-w-7xl justify-center px-4 pb-6 sm:px-6 md:pb-8 lg:px-8">
        <a href="https://dribbble.com/themariamparvez" target="_blank" rel="noopener noreferrer" className={BUTTON}>
          View More <ArrowUpRight className={BUTTON_ICON} />
        </a>
      </div>
    </section>
  );
}
