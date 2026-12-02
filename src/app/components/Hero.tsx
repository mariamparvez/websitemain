import { motion, useReducedMotion } from "motion/react";
import { BUTTON, BUTTON_ICON } from "./button";
import { getYearsOfExperience } from "../utils/experience";
import heroPhoto from "../../imports/hero/mariam.webp";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import leadcardBg from "../../imports/project-bg/leadcard.webp";
import muxionBg from "../../imports/project-bg/muxion.webp";
import desniosenseBg from "../../imports/project-bg/desniosense.webp";
import faheenBg from "../../imports/project-bg/faheen-builder.webp";

const projects = [
  { name: "MUXION", index: "01", tag: "Services & Learning", copy: "Hire me for product design work, or learn my process hands-on.", chips: ["UI/UX", "Product design", "Courses"], domain: "muxion.in", href: "https://muxion.in", cta: "Work with me", bg: muxionBg },
  { name: "DESNIO SENSE", index: "02", tag: "E-commerce brand", copy: "My own merch store, designed and run end to end, from catalogue to checkout.", chips: ["E-commerce", "Branding", "Custom orders"], domain: "desniosense.com", href: "https://desniosense.com", cta: "Shop merch", bg: desniosenseBg },
  { name: "LEADCARD", index: "03", tag: "SaaS use case", copy: "Turn the business cards you collect at events into leads, in about ten seconds a person.", chips: ["SaaS", "Android", "Google Sheets"], domain: "mariamparvez.github.io/leadcard", href: "https://mariamparvez.github.io/leadcard/", cta: "View use case", bg: leadcardBg },
  { name: "FAHEEN", index: "04", tag: "CPaaS product", copy: "Build and preview AI chatbots for business websites, with messaging workflows in development.", chips: ["In development", "Chatbot builder"], domain: "mariamparvez.github.io/Faheen", href: "https://mariamparvez.github.io/Faheen/builder.html", cta: "Open builder", bg: faheenBg, featuredImage: true },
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
    <div className="relative aspect-[4/3] w-full" role="img" aria-label="Mariam Parvez, product designer and UI/UX design lead in Chennai">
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
                alt={t.c === 1 && t.r === 1 ? "Mariam Parvez, UI/UX designer and frontend developer in Chennai" : ""}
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
                <span className="block">Design &amp; build</span>
                <span className="block pl-[8%] text-[#3d38f5]">complex apps</span>
              </motion.span>
            </h1>

            <motion.div className="mt-[2.5svh] grid gap-6 sm:grid-cols-[1.15fr_1fr] sm:gap-10 lg:mt-[4svh] lg:pl-[8%]" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}>
              <div className="font-medium leading-snug text-[#fdfdfd] text-[min(5vw,2.6svh)] sm:text-[min(2.8vw,3svh)] lg:text-[min(1.8vw,3.2svh)]">
                that feel easy to use, for the people who use them every day.
              </div>
              <div className="hidden sm:block">
                <div className="leading-relaxed text-[#b8b8b8] text-[min(1.9vw,2svh)] lg:text-[min(1.05vw,2svh)]">
                  UI/UX designer and developer with {getYearsOfExperience()}+ years of experience. Lead Developer Designer at Prodapt, and a mentor to designers through{" "}
                  <a href="https://muxion.in" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#3d38f5] underline decoration-[#3d38f5]/40 underline-offset-4 hover:decoration-[#3d38f5]">Muxion Academy</a>.
                </div>
                <a href="#experience" className="mt-[1.5svh] inline-block font-bold text-[#fdfdfd] underline decoration-[#fdfdfd]/40 underline-offset-4 hover:decoration-[#fdfdfd] text-[min(1.9vw,2svh)] lg:text-[min(1.05vw,2svh)]">See my experience</a>
              </div>
            </motion.div>

            <motion.div className="mt-[3svh] lg:mt-[4.5svh] lg:pl-[8%]" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
              <a href="#contact" className={BUTTON}>Discuss a project</a>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="recent-projects" className="relative overflow-hidden bg-[#121212] py-8 sm:py-16 md:py-20 border-t-2 border-[#fdfdfd]/15">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div className="mb-5 sm:mb-9 text-center" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><p className="mb-2 text-xs font-light uppercase tracking-[0.2em] text-[#fdfdfd]">Independent ventures</p><h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-none tracking-tight text-[#fdfdfd]">Recent projects</h2></motion.div>
          <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 scrollbar-hide sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0 md:grid-cols-2 md:gap-6 xl:grid-cols-4">
  {projects.map((p, i) => <motion.div key={p.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} className={`group relative w-[86%] shrink-0 snap-start p-px md:w-auto transition-transform duration-300 hover:-translate-y-1 ${p.featuredImage ? "border border-[#fdfdfd]/25" : "bg-gradient-to-br from-[#3d38f5]/60 via-[#fdfdfd]/10 to-[#3d38f5]/50 shadow-[0_24px_60px_-30px_rgba(61,56,245,0.8)]"}`}>
  <a href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} — ${p.domain}`} className={`relative isolate h-full min-h-[230px] overflow-hidden bg-[#121212] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3d38f5] md:min-h-[270px] ${p.featuredImage ? "flex flex-col" : "block"}`}>
                {p.featuredImage ? (
                  <img src={p.bg} alt="Faheen chatbot builder with a live chat preview" width="960" height="640" loading="lazy" className="aspect-[3/2] w-full shrink-0 border-b border-[#fdfdfd]/25 object-cover" />
                ) : (
                  <>
                    <img src={p.bg} alt="" aria-hidden="true" loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20 grayscale transition-[opacity,scale] duration-700 ease-out group-hover:scale-105 group-hover:opacity-30" />
                    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#121212] via-[#121212]/70 to-[#3d38f5]/25" />
                    <span aria-hidden="true" className="absolute -bottom-6 -right-2 -z-10 text-[8rem] md:text-[10rem] leading-none font-black text-transparent [-webkit-text-stroke:1.5px_rgba(253,253,253,0.12)]">{p.index}</span>
                  </>
                )}
                <div className={`relative flex min-h-[230px] flex-col gap-3 p-5 md:min-h-[270px] md:gap-4 md:p-6 ${p.featuredImage ? "flex-1" : "h-full"}`}>
  <div className="flex items-center justify-between gap-2"><span className={`inline-flex whitespace-nowrap items-center gap-1.5 border border-[#fdfdfd]/20 px-2.5 py-1 text-[10px] font-semibold text-[#fdfdfd] sm:text-xs ${p.featuredImage ? "bg-[#121212]" : "bg-[#121212]/50 backdrop-blur-sm"}`}><span className="h-1.5 w-1.5  bg-[#3d38f5]" />{p.tag}</span><span className="h-9 w-9 shrink-0  border border-[#fdfdfd]/40 text-[#fdfdfd] flex items-center justify-center transition-[background-color,color,rotate] duration-300 group-hover:bg-[#fdfdfd] group-hover:text-[#121212] group-hover:rotate-45"><ArrowUpRight className="w-4 h-4" /></span></div>
  <div className="mt-auto"><h3 className="font-black text-[#fdfdfd] leading-[0.95] tracking-[-0.03em] text-[clamp(1.75rem,3.2vw,2.75rem)]">{p.name}</h3><p className="mt-3 text-base leading-snug text-[#fdfdfd]/80 max-w-[34ch]">{p.copy}</p><div className="flex flex-wrap gap-2 pt-4">{p.chips.map((c) => <span key={c} className=" border border-[#fdfdfd]/20 bg-[#121212]/40 px-3 py-1 text-xs font-semibold text-[#fdfdfd]/85">{c}</span>)}</div></div>
                  <div className="flex items-center justify-between gap-3 border-t border-[#fdfdfd]/15 pt-3"><span className="truncate text-xs md:text-sm font-semibold text-[#fdfdfd]/60">{p.domain}</span><span className="inline-flex shrink-0 items-center gap-1.5 text-xs md:text-sm font-bold text-[#fdfdfd]">{p.cta}<ArrowUpRight className="w-4 h-4" /></span></div>
                </div>
              </a>
            </motion.div>)}
          </div>
        </div>
      </section>
    </>
  );
}
