import { motion, useReducedMotion } from "motion/react";
import { BUTTON, BUTTON_ICON } from "./button";
import { getYearsOfExperience } from "../utils/experience";
import heroPhoto from "../../imports/hero/mariam.webp";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import leadcardBg from "../../imports/project-bg/leadcard.webp";
import muxionBg from "../../imports/project-bg/muxion.webp";
import desniosenseBg from "../../imports/project-bg/desniosense.webp";
import faheenBg from "../../imports/project-bg/faheen-placeholder.webp";

const projects = [
  {
    name: "MUXION",
    tag: "Services & learning",
    copy: "Product design services and hands-on courses.",
    href: "https://muxion.in",
    cta: "Work with me",
    image: muxionBg,
  },
  {
    name: "DESNIO SENSE",
    tag: "E-commerce brand",
    copy: "My merch store, from catalogue to checkout.",
    href: "https://desniosense.com",
    cta: "Shop merch",
    image: desniosenseBg,
  },
  {
    name: "LEADCARD",
    tag: "SaaS use case",
    copy: "Turn event business cards into leads in seconds.",
    href: "https://mariamparvez.github.io/leadcard/",
    cta: "View use case",
    image: leadcardBg,
    imageAlt: "Two people exchanging contact information at an event",
  },
  {
    name: "FAHEEN",
    tag: "CPaaS product",
    status: "In development",
    copy: "Build and preview AI chatbots for business websites.",
    href: "https://faheen.mariamparvez.in/builder.html",
    cta: "Open builder",
    image: faheenBg,
  },
];

/**
 * Photo split into a 4×3 grid of tiles (matching the photo's 4:3 shape), with
 * a few tiles swapped for solid primary squares. The face sits inside one
 * large 2×2 tile so no seam ever crosses it.
 */
type Tile = { c: number; r: number; w?: number; h?: number; kind: "photo" | "solid" | "inset" };
const TILES: Tile[] = [
  { c: 1, r: 0, kind: "inset" },
  { c: 0, r: 1, kind: "solid" }, { c: 1, r: 1, w: 2, h: 2, kind: "photo" }, { c: 3, r: 1, kind: "photo" },
  { c: 0, r: 2, kind: "photo" }, { c: 3, r: 2, kind: "inset" },
];
const COLS = 4;
const ROWS = 3;
const PHOTO_ROWS = 2;
const GAP = 3; // px between tiles

function PhotoMosaic() {
  const reduce = useReducedMotion();
  return (
    <div className="relative aspect-[4/3] w-full" role="img" aria-label="Mariam Parvez, frontend developer in Chennai">
      {TILES.map((t, i) => {
        const w = t.w ?? 1;
        const h = t.h ?? 1;
        const style = {
          left: `calc(${(t.c / COLS) * 100}% + ${GAP / 2}px)`,
          top: `calc(${(t.r / ROWS) * 100}% + ${GAP / 2}px)`,
          width: `calc(${(w / COLS) * 100}% - ${GAP}px)`,
          height: `calc(${(h / ROWS) * 100}% - ${GAP}px)`,
        };
        const delay = reduce ? 0 : 0.06 * i;
        if (t.kind === "photo") {
          return (
            <motion.span
              key={i}
              className="absolute overflow-hidden"
              style={style}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay }}
            >
              <img
                src={heroPhoto}
                alt={t.c === 1 && t.r === 1 ? "Mariam Parvez, frontend developer in Chennai" : ""}
                className="absolute max-w-none object-fill"
                style={{
                  width: `${(COLS / w) * 100}%`,
                  height: `${(PHOTO_ROWS / h) * 100}%`,
                  left: `${(-t.c / w) * 100}%`,
                  top: `${(-(t.r - 1) / h) * 100}%`,
                }}
              />
            </motion.span>
          );
        }
        return (
          <motion.span key={i} className="absolute grid place-items-center" style={style} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4, delay }}>
            <span className={t.kind === "solid" ? "h-full w-full bg-[#3d38f5]" : "h-[58%] w-[58%] bg-[#3d38f5]"} />
          </motion.span>
        );
      })}
    </div>
  );
}

export function Hero() {
  return (
    <>
      <section id="home" className="relative flex h-[100svh] min-h-[540px] items-center overflow-hidden bg-[#121212] pt-16 lg:pt-20">
        <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-[3svh] px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Photo mosaic + scroll button */}
          <div className="lg:col-span-5">
            <div className="w-[min(100%,42svh)] sm:w-[min(100%,50svh)] lg:w-[min(100%,70svh)]">
              <PhotoMosaic />
            </div>
            {/* Scroll button with an offset outline, as in the reference */}
            <a href="#recent-projects" aria-label="Scroll to recent projects" className="group relative ml-[10px] mt-[5svh] hidden h-14 w-14 lg:block">
              <span className="absolute inset-0 -translate-x-[10px] translate-y-[10px] bg-[#3d38f5]" />
              <span className="absolute inset-0 grid place-items-center border-2 border-[#fdfdfd] text-[#fdfdfd] transition-transform duration-200 group-hover:translate-y-1">
                <ArrowDown className="h-5 w-5" strokeWidth={1.6} />
              </span>
            </a>
          </div>

          {/* Copy */}
          <div className="lg:col-span-7">
            {/* One h1 that carries the name and the promise, for people and search engines */}
            <h1>
              <motion.span className="block font-normal text-[#b8b8b8] text-[min(4.4vw,2.2svh)] sm:text-[min(2.4vw,2.6svh)] lg:text-[min(1.5vw,2.6svh)]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                Hi, there! I&apos;m <span className="font-bold text-[#fdfdfd]">Mariam Parvez</span>, and I..
              </motion.span>
              <motion.span
                className="mt-[1.2svh] block whitespace-nowrap font-black uppercase leading-[1.02] tracking-[-0.03em] text-[#fdfdfd] text-[min(10.2vw,6svh)] sm:text-[min(7.4vw,7.5svh)] lg:text-[min(5vw,9svh)]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <span className="block">Build</span>
                <span className="block pl-[8%] text-[#3d38f5]">complex apps</span>
              </motion.span>
            </h1>

            <motion.div className="mt-[2.5svh] grid gap-6 sm:grid-cols-[1.15fr_1fr] sm:gap-10 lg:mt-[4svh] lg:pl-[8%]" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}>
              <div className="font-medium leading-snug text-[#fdfdfd] text-[min(5vw,2.6svh)] sm:text-[min(2.8vw,3svh)] lg:text-[min(1.8vw,3.2svh)]">
                that feel easy to use, for the people who use them every day.
              </div>
              <div className="hidden sm:block">
                <div className="leading-relaxed text-[#b8b8b8] text-[min(1.9vw,2svh)] lg:text-[min(1.05vw,2svh)]">
                  Frontend developer with {getYearsOfExperience()}+ years of experience. Lead Frontend Developer at Prodapt, and a mentor to developers through{" "}
                  <a href="https://muxion.in" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#3d38f5] underline decoration-[#3d38f5]/40 underline-offset-4 hover:decoration-[#3d38f5]">Muxion Academy</a>.
                </div>
                <a href="#experience" className="mt-[1.5svh] inline-block font-bold text-[#fdfdfd] underline decoration-[#fdfdfd]/40 underline-offset-4 hover:decoration-[#fdfdfd] text-[min(1.9vw,2svh)] lg:text-[min(1.05vw,2svh)]">See my experience</a>
              </div>
            </motion.div>

            <motion.div className="mt-[3svh] flex flex-wrap items-center gap-3 lg:mt-[4.5svh] lg:pl-[8%]" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
              <a href="/my-story/" className={`${BUTTON} font-bold! max-sm:px-3!`}>My Story</a>
              <a
                href="https://mariamparvez.github.io/Faheen/builder.html"
                target="_blank"
                rel="noopener noreferrer"
                className={`${BUTTON} font-bold! max-sm:px-3!`}
              >
                Recent project
              </a>
              <a href="#contact" className={`${BUTTON} font-bold! max-sm:px-3!`}>Let’s Talk</a>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="recent-projects" className="relative overflow-hidden border-t-2 border-[#fdfdfd]/15 bg-[#121212] py-7 sm:py-10">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            className="mb-5 text-center"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="mb-2 text-xs font-light uppercase tracking-[0.2em] text-[#fdfdfd]">Independent ventures</p>
            <h2 className="text-3xl font-black leading-none tracking-tight text-[#fdfdfd] sm:text-4xl md:text-5xl">Recent projects</h2>
          </motion.div>
          <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 scrollbar-hide sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0 lg:pb-0">
            {projects.map((project, index) => (
              <motion.a
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.name} — ${project.cta}`}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                className="group relative isolate flex w-[min(82%,18rem)] shrink-0 snap-start flex-col overflow-hidden border border-[#fdfdfd]/20 bg-[#121212] transition-colors hover:border-[#fdfdfd]/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#fdfdfd] lg:w-auto"
              >
                <div className="h-[4.5rem] shrink-0">
                  <img
                    src={project.image}
                    alt={project.imageAlt ?? ""}
                    loading="lazy"
                    className="absolute inset-0 -z-20 size-full object-cover"
                  />
                  <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#121212] via-[#17112b]/85 to-[#3d38f5]/15" />
                </div>
                <div className="flex flex-1 flex-col gap-1.5 p-3">
                  <p className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#fdfdfd]/65">
                    <span>{project.tag}</span>
                    {project.status && <span className="text-[#fdfdfd]/85">{project.status}</span>}
                  </p>
                  <h3 className="text-lg font-black leading-tight text-[#fdfdfd]">{project.name}</h3>
                  <p className="text-sm leading-snug text-[#fdfdfd]/80">{project.copy}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-[#fdfdfd] group-hover:underline">
                    {project.cta}<ArrowUpRight className="size-3.5" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
