import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import artBg from "../../imports/art-bg.jpg";

const SCALE = 2; // simulate the water at half resolution, upscale with CSS
const DAMPING = 0.975;

/** Pond ripple: the palette photo sits under water; the cursor and falling drops ripple it. */
export function ArtCallout() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dropRef = useRef<(x: number, y: number, r: number, s: number) => void>(() => {});

  useEffect(() => {
    const section = sectionRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { willReadFrequently: true })!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, cur = new Float32Array(0), prev = new Float32Array(0);
    let src: Uint8ClampedArray | null = null, out: ImageData | null = null;
    let raf = 0, visible = false, lastDrop = 0;
    const img = new Image();
    img.src = artBg;

    const setup = () => {
      const r = section.getBoundingClientRect();
      w = Math.max(2, Math.round(r.width / SCALE));
      h = Math.max(2, Math.round(r.height / SCALE));
      canvas.width = w; canvas.height = h;
      cur = new Float32Array(w * h); prev = new Float32Array(w * h);
      if (!img.complete || !img.naturalWidth) return;
      // cover-fit the photo into the grid
      const k = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const dw = img.naturalWidth * k, dh = img.naturalHeight * k;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      src = ctx.getImageData(0, 0, w, h).data.slice();
      out = ctx.createImageData(w, h);
    };

    dropRef.current = (px, py, radius, strength) => {
      const cx = Math.round(px / SCALE), cy = Math.round(py / SCALE);
      for (let y = -radius; y <= radius; y++) for (let x = -radius; x <= radius; x++) {
        const X = cx + x, Y = cy + y;
        if (X < 1 || Y < 1 || X >= w - 1 || Y >= h - 1 || x * x + y * y > radius * radius) continue;
        prev[Y * w + X] += strength;
      }
    };

    const frame = (t: number) => {
      raf = 0;
      if (!visible || !src || !out) return;
      if (t - lastDrop > 900) { // a drop falls into the pond now and then
        lastDrop = t;
        dropRef.current(Math.random() * w * SCALE, Math.random() * h * SCALE, 3, 380);
      }
      const o = out.data;
      for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        let v = (prev[i - 1] + prev[i + 1] + prev[i - w] + prev[i + w]) / 2 - cur[i];
        cur[i] = v * DAMPING;
        // refract: shift the sample by the surface slope, brighten crests a touch
        const dx = cur[i - 1] - cur[i + 1], dy = cur[i - w] - cur[i + w];
        const sx = Math.min(w - 1, Math.max(0, x + (dx >> 3))), sy = Math.min(h - 1, Math.max(0, y + (dy >> 3)));
        const j = (sy * w + sx) * 4, k = i * 4, light = dx * 0.25;
        o[k] = src[j] + light; o[k + 1] = src[j + 1] + light; o[k + 2] = src[j + 2] + light; o[k + 3] = 255;
      }
      const tmp = prev; prev = cur; cur = tmp;
      ctx.putImageData(out, 0, 0);
      raf = requestAnimationFrame(frame);
    };

    const start = () => { if (!raf && visible && !reduce) raf = requestAnimationFrame(frame); };
    img.onload = () => { setup(); start(); };
    setup();
    const ro = new ResizeObserver(() => setup());
    ro.observe(section);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); });
    io.observe(section);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }, []);

  const ripple = (e: React.PointerEvent) => {
    const r = sectionRef.current!.getBoundingClientRect();
    dropRef.current(e.clientX - r.left, e.clientY - r.top, e.type === "pointerdown" ? 5 : 2, e.type === "pointerdown" ? 900 : 160);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={ripple}
      onPointerDown={ripple}
      className="relative flex h-[25vh] min-h-[200px] items-center overflow-hidden bg-[#121212]"
    >
      <canvas
        ref={canvasRef}
        aria-hidden
        className="absolute inset-0 h-full w-full"
        style={{ backgroundImage: `url(${artBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[#121212]/70" />

      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 sm:px-6 md:flex-row md:items-end md:justify-between md:gap-8 lg:px-8">
        <div>
          <h2 className="mb-2 text-2xl font-black leading-tight text-[#fdfdfd] md:text-4xl">I also paint, sculpt and sketch!</h2>
          <div className="max-w-2xl text-sm leading-relaxed text-[#fdfdfd]/90 md:text-base">
            Check out my Art Pieces on my art gallery. I create{" "}
            <span className="font-semibold text-[#fdfdfd]">Acrylic Painting</span>,{" "}
            <span className="font-semibold text-[#fdfdfd]">Watercolor Painting</span>,{" "}
            <span className="font-semibold text-[#fdfdfd]">Russian Sculpture Art</span>,{" "}
            <span className="font-semibold text-[#fdfdfd]">Sketching</span>, and{" "}
            <span className="font-semibold text-[#fdfdfd]">Mandala Art</span>
          </div>
        </div>
        <a
          href="https://instagram.com/themimpact"
          target="_blank"
          rel="noreferrer"
          className="group pointer-events-auto inline-flex shrink-0 items-center gap-2 font-semibold text-[#fdfdfd] transition-colors hover:text-[#3d38f5]"
        >
          <span>Ready for Art?</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </section>
  );
}
