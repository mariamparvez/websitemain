import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ParticlesBackground } from "./ParticlesBackground";
import TechText from "./TechText";
import { VantaWaves } from "./VantaWaves";
import leadcardBg from "../../imports/project-bg/leadcard.webp";
import logoDeloitte from "../../imports/company-logos/mono/deloitte.png";
import logoProdapt from "../../imports/company-logos/mono/prodapt.png";
import logoInsoft from "../../imports/company-logos/mono/insoft.png";
import logoYoco from "../../imports/company-logos/mono/yoco.png";
import logoActe from "../../imports/company-logos/mono/acte.png";
import logoNetaxis from "../../imports/company-logos/mono/netaxis.png";
import muxionBg from "../../imports/project-bg/muxion.webp";
import desniosenseBg from "../../imports/project-bg/desniosense.webp";

const projects = [
  { name: "MUXION", index: "01", tag: "Services & Learning", copy: "Hire me for product design work, or learn my process hands-on.", chips: ["UI/UX", "Product design", "Courses"], domain: "muxion.in", href: "https://muxion.in", cta: "Work with me", bg: muxionBg },
  { name: "DESNIO SENSE", index: "02", tag: "E-commerce brand", copy: "My own merch store, designed and run end to end, from catalogue to checkout.", chips: ["E-commerce", "Branding", "Custom orders"], domain: "desniosense.com", href: "https://desniosense.com", cta: "Shop merch", bg: desniosenseBg },
  { name: "LEADCARD", index: "03", tag: "SaaS use case", copy: "Turn the business cards you collect at events into leads, in about ten seconds a person.", chips: ["SaaS", "Android", "Google Sheets"], domain: "mariamparvez.github.io/leadcard", href: "https://mariamparvez.github.io/leadcard/", cta: "View use case", bg: leadcardBg },
];

const TANGLED = "M0 24 C 170 -40, -40 90, 120 24 C 300 -44, 60 96, 240 24 C 420 -40, 180 92, 360 24 C 540 -44, 300 96, 480 24 C 650 -40, 420 92, 600 24";
const STRAIGHT = "M0 24 C 40 24, 80 24, 120 24 C 160 24, 200 24, 240 24 C 280 24, 320 24, 360 24 C 400 24, 440 24, 480 24 C 520 24, 560 24, 600 24";

/** Complexity in, clarity out: a tangled line that straightens itself. */
function Untangle() {
  const reduce = useReducedMotion();
  return (
    <svg viewBox="-20 -30 640 110" className="my-1 h-8 w-[min(70%,520px)] sm:my-2 sm:h-12" aria-hidden="true">
      <defs>
        <linearGradient id="untangle" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="600" y2="0">
          <stop offset="0" stopColor="#3d38f5" />
          <stop offset="1" stopColor="#9a96ff" />
        </linearGradient>
      </defs>
      <motion.path
        fill="none"
        stroke="url(#untangle)"
        strokeWidth={4}
        strokeLinecap="round"
        initial={reduce ? { d: STRAIGHT, pathLength: 1 } : { d: TANGLED, pathLength: 0 }}
        animate={reduce ? { d: STRAIGHT, pathLength: 1 } : { d: [TANGLED, TANGLED, STRAIGHT], pathLength: [0, 1, 1] }}
        transition={reduce ? { duration: 0 } : { duration: 2.6, times: [0, 0.4, 1], ease: [0.2, 0, 0, 1], delay: 0.6 }}
      />
    </svg>
  );
}

const heroLogos = [
  { name: "Deloitte Digital", src: logoDeloitte, h: 22 },
  { name: "Prodapt", src: logoProdapt, h: 26 },
  { name: "InSoft.com", src: logoInsoft, h: 30 },
  { name: "YOCO Labs", src: logoYoco, h: 26 },
  { name: "ACTE Technologies", src: logoActe, h: 22 },
  { name: "Netaxis IT Solutions", src: logoNetaxis, h: 36 },
];

export function Hero() {
  return (
    <>
      <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden py-24 sm:py-28">
        <VantaWaves />
        <div className="absolute inset-0 bg-[#121212]/50" />
        <ParticlesBackground />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <motion.h1 aria-label="Complex in. Effortless out." initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="flex flex-col items-center">
            <div className="h-[4.25rem] w-full sm:h-[clamp(6rem,13vw,11.5rem)]"><TechText text="Complex in." fontFamily="Be Vietnam Pro" fontWeight={900} fontSize={200} color="#fdfdfd" accentColor="#9a96ff" lineStyle="dashed" reveal="letter" labels={false} draggable={false} guides={false} sweep={false} /></div>
            <Untangle />
            <div className="h-[4.25rem] w-full sm:h-[clamp(6rem,13vw,11.5rem)]"><TechText text="Effortless out." fontFamily="Be Vietnam Pro" fontWeight={900} fontSize={200} color="#9a96ff" accentColor="#fdfdfd" lineStyle="dashed" reveal="letter" labels={false} draggable={false} guides={false} sweep={false} /></div>
          </motion.h1>
          <motion.p className="mx-auto mt-6 max-w-xl !text-base leading-snug text-[#b8b8b8] sm:mt-8 sm:!text-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            I&apos;m <span className="font-bold text-[#fdfdfd]">Mariam</span>, product design lead for enterprises and conglomerates in the age of AI.
          </motion.p>
          <motion.div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-9" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }}>
            <a href="#contact" className="rounded-full bg-[#3d38f5] px-7 py-3.5 text-sm font-bold text-[#fdfdfd] transition-[background-color,scale] duration-150 hover:bg-[#2d28d5] active:scale-[0.96] sm:text-base">Discuss a project</a>
            <a href="#recent-projects" className="rounded-full border border-[#fdfdfd]/30 px-7 py-3.5 text-sm font-bold text-[#fdfdfd] transition-[background-color,scale] duration-150 hover:bg-[#fdfdfd]/10 active:scale-[0.96] sm:text-base">See recent projects</a>
          </motion.div>
          <motion.ul aria-label="Companies I have designed with" className="mx-auto mt-12 grid max-w-4xl grid-cols-3 place-items-center gap-x-6 gap-y-7 sm:mt-16 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-14" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 0.6 }}>
            {heroLogos.map((l) => (
              <li key={l.name}><img src={l.src} alt={l.name} className="w-auto max-w-[96px] object-contain opacity-55 sm:max-w-none transition-opacity duration-150 hover:opacity-90" style={{ height: l.h }} draggable={false} /></li>
            ))}
          </motion.ul>
        </div>
      </section>

      <section id="recent-projects" className="relative overflow-hidden bg-[#121212] py-12 sm:py-16 md:py-20 border-t-2 border-[#fdfdfd]/15">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div className="mb-7 sm:mb-9 text-center" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><p className="text-[#9a96ff] text-xs font-bold tracking-[0.2em] uppercase mb-2">Independent ventures</p><h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-none tracking-tight text-[#fdfdfd]">Recent projects</h2></motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {projects.map((p, i) => <motion.div key={p.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} className={`group relative rounded-xl p-px bg-gradient-to-br from-[#9a96ff]/60 via-[#fdfdfd]/10 to-[#3d38f5]/50 shadow-[0_24px_60px_-30px_rgba(61,56,245,0.8)] transition-transform duration-300 hover:-translate-y-1 ${i === 2 ? "md:col-span-2 lg:col-span-1" : ""}`}>
              <a href={p.href} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} — ${p.domain}`} className="relative isolate block h-full min-h-[230px] overflow-hidden rounded-[calc(0.75rem-1px)] bg-[#121212] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9a96ff] md:min-h-[270px]">
                {/* Project image at 20% so the type stays readable */}
                <img src={p.bg} alt="" aria-hidden="true" loading="lazy" onError={(e) => { e.currentTarget.style.display = "none"; }} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20 grayscale transition-[opacity,scale] duration-700 ease-out group-hover:scale-105 group-hover:opacity-30" />
                <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-[#121212] via-[#121212]/70 to-[#3d38f5]/25" />
                <span aria-hidden="true" className="absolute -bottom-6 -right-2 -z-10 text-[8rem] md:text-[10rem] leading-none font-black text-transparent [-webkit-text-stroke:1.5px_rgba(253,253,253,0.12)]">{p.index}</span>
                <div className="relative flex h-full min-h-[230px] flex-col gap-3 p-5 md:min-h-[270px] md:gap-4 md:p-6">
                  <div className="flex items-center justify-between gap-2"><span className="inline-flex whitespace-nowrap items-center gap-1.5 rounded-full border border-[#fdfdfd]/20 bg-[#121212]/50 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold text-[#fdfdfd] sm:text-xs"><span className="h-1.5 w-1.5 rounded-full bg-[#9a96ff]" />{p.tag}</span><span className="h-9 w-9 shrink-0 rounded-full border border-[#fdfdfd]/40 text-[#fdfdfd] flex items-center justify-center transition-[background-color,color,rotate] duration-300 group-hover:bg-[#fdfdfd] group-hover:text-[#121212] group-hover:rotate-45"><ArrowUpRight className="w-4 h-4" /></span></div>
                  <div className="mt-auto"><h3 className="font-black text-[#fdfdfd] leading-[0.95] tracking-[-0.03em] text-[clamp(1.75rem,3.2vw,2.75rem)]">{p.name}</h3><p className="mt-3 text-base leading-snug text-[#fdfdfd]/80 max-w-[34ch]">{p.copy}</p><div className="flex flex-wrap gap-2 pt-4">{p.chips.map((c) => <span key={c} className="rounded-full border border-[#fdfdfd]/20 bg-[#121212]/40 px-3 py-1 text-xs font-semibold text-[#fdfdfd]/85">{c}</span>)}</div></div>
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
