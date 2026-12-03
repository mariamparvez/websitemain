import {
  motion,
  MotionConfig,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { getYearsOfExperience } from "../utils/experience";
import deloitteLogo from "../../imports/company-logos/deloitte.webp";
import yocoLogo from "../../imports/company-logos/yoco.webp";
import insoftLogo from "../../imports/company-logos/insoft.webp";
import prodaptLogo from "../../imports/company-logos/prodapt.webp";
import acteLogo from "../../imports/company-logos/acte.webp";
import catalystLogo from "../../imports/company-logos/catalyst.webp";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

type Role = { title: string; dates: string };

type Chapter = {
  company: string;
  note?: string;
  range: string;
  rangeOnOneLine?: boolean;
  year: number;
  month: number; // 0-indexed start month
  months: number; // length of the role in months (for the month strip)
  duration: string;
  roles: Role[];
  /** One-line summary of the work, from the resume. */
  highlight?: string;
  /** Optional photo for the round frame. */
  image?: string;
  /** Company logo, shown on a white disc in the round frame. */
  logo?: string;
  clientLogos?: { name: string; image: string; background?: string }[];
  /** Background colour for logo artwork that comes on its own coloured panel. */
  logoFill?: string;
  cta?: { label: string; href: string };
  /** Still working here. */
  current?: boolean;
};

function monthsSince(year: number, month: number, now: Date = new Date()) {
  return Math.max(1, (now.getFullYear() - year) * 12 + (now.getMonth() - month) + 1);
}

function formatDuration(months: number) {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts = [];
  if (y) parts.push(`${y} year${y > 1 ? "s" : ""}`);
  if (m) parts.push(`${m} month${m > 1 ? "s" : ""}`);
  return parts.join(" ");
}

const chapters: Chapter[] = [
  {
    company: "Deloitte Digital",
    highlight: "Branding and campaign assets for international clients including Macy’s and News Corp. Picked from 400 applicants for the internship.",
    logo: deloitteLogo,
    note: "formerly 2adpro",
    range: "Sep 2018 – Sep 2020",
    year: 2018,
    month: 8,
    months: 24,
    duration: "2 years",
    roles: [
      { title: "Graphic Designer Intern", dates: "Sep 2018 – Mar 2019" },
      { title: "Graphic Designer", dates: "Mar 2019 – Sep 2020" },
    ],
  },
  {
    company: "YOCO Labs",
    highlight: "Built responsive web experiences with HTML, CSS and JavaScript. Designed CCTV software interfaces for usability, workflow efficiency and adoption.",
    logo: yocoLogo,
    note: "Private Limited",
    range: "Sep 2020 – Sep 2022",
    year: 2020,
    month: 8,
    months: 24,
    duration: "2 years",
    roles: [
      { title: "Web Designer", dates: "Sep 2020 – Nov 2021" },
      { title: "UI/UX Designer & Developer", dates: "Nov 2021 – Sep 2022" },
    ],
  },
  {
    company: "InSoft.com",
    highlight: "Led responsive redesigns for US and Belgium clients and mentored junior designers.",
    logo: insoftLogo,
    range: "Sep 2022 – Jul 2024",
    year: 2022,
    month: 8,
    months: 22,
    duration: "1 year 10 months",
    roles: [{ title: "Senior UI/UX Designer & Developer", dates: "Sep 2022 – Jul 2024" }],
  },
  {
    company: "Freelance",
    note: "ACTE Technologies and Catalyst Media FZE",
    highlight: "Mentored designers and developers through UI/UX and frontend programmes with AI-assisted workflows. Designed and built a website for a Sharjah-based agency serving international clients.",
    clientLogos: [
      { name: "ACTE Technologies", image: acteLogo },
      { name: "Catalyst Media FZE", image: catalystLogo, background: "#3d38f5" },
    ],
    range: "Jul 2024 – Mar 2025",
    rangeOnOneLine: true,
    year: 2024,
    month: 6,
    months: 8,
    duration: "8 months",
    roles: [
      { title: "UI/UX Designer Coach & Trainer", dates: "Jul 2024 – Jan 2025" },
      { title: "Primary Web & Graphic Designer", dates: "Jan 2025 – Mar 2025" },
    ],
  },
  {
    company: "Prodapt",
    highlight: "Leading enterprise UX for BT SRIMS: complex, stakeholder-driven product workflows.",
    logo: prodaptLogo,
    range: "Mar 2025 – Present",
    current: true,
    year: 2025,
    month: 2,
    months: monthsSince(2025, 2),
    duration: formatDuration(monthsSince(2025, 2)),
    roles: [{ title: "Lead UI/UX Designer, Developer & Product Designer", dates: "Mar 2025 – Present" }],
  },
];

const endYear = (c: Chapter) => {
  const years = c.range.match(/\d{4}/g) ?? [String(c.year)];
  return Number(years[years.length - 1]);
};
const yearSpan = (c: Chapter, short = false) => {
  if (c.current) return short ? `${c.year}–now` : `${c.year}–Present`;
  const end = endYear(c);
  if (end === c.year) return String(c.year);
  return `${c.year}–${short ? String(end).slice(2) : end}`;
};

const fullRange = (c: Chapter) => {
  const [from, to] = c.range.split("–").map((x) => x.trim());
  const expand = (v: string) => {
    const m = v.match(/^(\w{3}) (\d{4})$/);
    if (!m) return v;
    const i = MONTHS.findIndex((name) => name.startsWith(m[1]));
    return i >= 0 ? `${MONTHS[i]} ${m[2]}` : v;
  };
  return (
    <>
      {expand(from)} –
      {c.rangeOnOneLine ? " " : <br />}
      {expand(to)}
    </>
  );
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

const INK = "#121212";
const BLUE = "#3D38F5"; // site primary
const PAPER = "#e9e9e9"; // soft off-white, low glare on the dark page
const PAPER_DEEP = "#dfdfdf";
const BAND_TEXT = "#121212";
const BLUE_SOFT = BLUE; // large primary type, softened for comfort

/* ------------------------------------------------------------------ */
/* Contents of the round frame                                        */
/* ------------------------------------------------------------------ */

function Scene({ chapter }: { chapter: Chapter }) {
  if (chapter.clientLogos) {
    return (
      <div className="grid h-full w-full grid-rows-2 bg-white">
        {chapter.clientLogos.map(({ name, image, background }) => (
          <div key={name} className="grid min-h-0 place-items-center border-b border-[#e5e5e5] last:border-b-0" style={{ background }}>
            <img src={image} alt={`${name} logo`} className="max-h-[76%] w-[72%] object-contain" draggable={false} />
          </div>
        ))}
      </div>
    );
  }
  if (chapter.logo) {
    return chapter.logoFill ? (
      <div className="grid h-full w-full place-items-center" style={{ background: chapter.logoFill }}>
        <img src={chapter.logo} alt={`${chapter.company} logo`} className="w-[84%] object-contain" draggable={false} />
      </div>
    ) : (
      <div className="grid h-full w-full place-items-center bg-white">
        <img
          src={chapter.logo}
          alt={`${chapter.company} logo`}
          className="max-h-[52%] w-[70%] object-contain"
          draggable={false}
        />
      </div>
    );
  }
  if (chapter.image) {
    return <img src={chapter.image} alt="" className="h-full w-full object-cover" draggable={false} />;
  }
  return <div className="h-full w-full bg-white" />;
}

/* ------------------------------------------------------------------ */
/* One calendar page                                                   */
/* ------------------------------------------------------------------ */

function PageFront({ chapter, index, total, portrait }: { chapter: Chapter; index: number; total: number; portrait: boolean }) {
  const art = (
    <div className="relative mx-auto aspect-square w-full" style={{ background: "#fdfdfd", padding: 8, boxShadow: "0 14px 30px -12px rgba(18,18,18,.28), 0 0 0 1px #e5e5e5" }}>
      <div className="h-full w-full" style={{ padding: 6, border: "3px dotted #d1d1d1" }}>
        <div className="h-full w-full overflow-hidden" style={{ WebkitMaskImage: "-webkit-radial-gradient(white, black)" }}>
          <Scene chapter={chapter} />
        </div>
      </div>
    </div>
  );

  const caption = (
    <div className="text-center" style={{ color: BAND_TEXT }}>
      <div className="text-[30px] font-black leading-tight">{chapter.company}</div>
      {chapter.note && <div className="mt-1 text-[17px] text-[#5e5e5e]">{chapter.note}</div>}
  <div className="mt-3 inline-block  px-4 py-1.5 text-[17px] font-semibold" style={{ color: "#fdfdfd", background: BLUE }}>{chapter.range}</div>
    </div>
  );

  const details = (
    <div className="flex min-w-0 flex-col">
      <div className={`font-black leading-[1.15] tracking-[-0.01em] ${chapter.rangeOnOneLine ? "whitespace-nowrap text-[30px]" : "text-[34px]"}`} style={{ color: INK }}>
        {fullRange(chapter)}
      </div>
      <div className="mt-8 space-y-6">
        {chapter.roles.map((r) => (
          <div key={r.title} className="border-l-[4px] pl-4" style={{ borderColor: BLUE }}>
            <div className="text-[27px] font-extrabold leading-tight" style={{ color: INK }}>{r.title}</div>
            {chapter.roles.length > 1 && <div className="mt-1 text-[18px] font-medium text-[#5e5e5e]">{r.dates}</div>}
          </div>
        ))}
      </div>
      {chapter.highlight && (
        <div className="mt-6 max-w-[46ch] text-[18px] leading-[1.5] text-[#4c4c4c]">{chapter.highlight}</div>
      )}
    </div>
  );

  if (portrait) {
    return (
  <div className="absolute inset-0 flex flex-col overflow-hidden " style={{ background: PAPER }}>
        <div className="relative flex flex-col items-center gap-4 px-8 pb-7 pt-10" style={{ background: PAPER_DEEP }}>
          <span className={`absolute left-5 top-8 whitespace-nowrap font-black leading-none text-[#3D38F5]/15 ${chapter.current ? "text-[44px]" : "text-[64px]"}`} style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>{yearSpan(chapter)}</span>
          <div className="w-[250px]">{art}</div>
          {caption}
        </div>
        <div className="flex flex-1 flex-col px-9 py-8">{details}</div>
      </div>
    );
  }

  return (
  <div className="absolute inset-0 flex overflow-hidden " style={{ background: PAPER }}>
      {/* Vertical year, like the printed desk calendar */}
      <div className="flex w-[120px] shrink-0 items-center justify-center">
        <span
          className={`select-none whitespace-nowrap font-black leading-none text-[#3D38F5]/15 ${chapter.current ? "text-[60px]" : "text-[76px]"}`}
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          {yearSpan(chapter)}
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center py-12 pl-2 pr-10">{details}</div>
      {/* Blue band with the photo and caption */}
      <div
        className="relative flex w-[340px] shrink-0 flex-col items-center justify-center gap-5 px-8"
        style={{
          background: PAPER_DEEP,
          clipPath: "polygon(16% 0, 100% 0, 100% 100%, 0 100%)",
          paddingLeft: 64,
        }}
      >
        <div className="w-[220px]">{art}</div>
        {caption}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* The desk calendar                                                   */
/* ------------------------------------------------------------------ */

const LANDSCAPE = { w: 900, h: 560 };
const PORTRAIT = { w: 540, h: 900 };
const flip = { type: "spring", duration: 0.9, bounce: 0 } as const;

function DeskCalendar({ active, portrait }: { active: number; portrait: boolean }) {
  const reduce = useReducedMotion();
  const size = portrait ? PORTRAIT : LANDSCAPE;
  const ringCount = portrait ? 12 : 17;

  return (
    <div
      className="relative"
      style={{
        width: size.w,
        height: size.h,
        transformStyle: "preserve-3d",
        transform: portrait ? "rotateX(6deg) rotateY(10deg)" : "rotateX(7deg) rotateY(18deg)",
      }}
    >
      {/* Back leg of the tent stand */}
      <div
        aria-hidden
  className="absolute inset-x-0 bottom-0 "
        style={{
          height: size.h,
          background: "linear-gradient(180deg,#c6c6c6,#a4a4a4)",
          transformOrigin: "50% 100%",
          transform: `translateZ(-${Math.round(size.h * 2 * Math.sin((14 * Math.PI) / 180))}px) rotateX(-14deg)`,
        }}
      />
      {/* Base */}
      <div
        aria-hidden
  className="absolute inset-x-[-10px] "
        style={{
          bottom: -2,
          height: Math.round(size.h * 0.4),
          background: "linear-gradient(180deg,#d8d8d8,#bbbbbb)",
          transformOrigin: "50% 100%",
          transform: "rotateX(90deg)",
          boxShadow: "0 0 80px 20px rgba(0,0,0,.55)",
        }}
      />
      {/* Front board, tilted back, holding the pages */}
      <div
        className="absolute inset-0"
        style={{ transformStyle: "preserve-3d", transformOrigin: "50% 100%", transform: "rotateX(14deg)" }}
      >
        <div
          aria-hidden
  className="absolute inset-0 "
          style={{ background: "#d1d1d1", transform: "translateZ(-3px)", boxShadow: "0 40px 70px -20px rgba(0,0,0,.8)" }}
        />
        {/* Page edges for thickness */}
        <div aria-hidden className="absolute inset-x-[3px] -bottom-[5px] h-[6px] bg-[#bfbfbf]" style={{ transform: "translateZ(-1px)" }} />

        {chapters.map((chapter, i) => {
          const flipped = i < active;
          const depth = chapters.length - i;
          return (
            <motion.div
              key={chapter.company}
              aria-hidden={i !== active}
              className="absolute inset-0"
              style={{ transformStyle: "preserve-3d", transformOrigin: "50% 0%", zIndex: depth }}
              initial={false}
              animate={
                reduce
                  ? { opacity: flipped ? 0 : 1, rotateX: 0, z: depth * 0.4 }
                  : { rotateX: flipped ? 338 : 0, z: depth * 0.4 }
              }
              transition={reduce ? { duration: 0.2 } : flip}
            >
              <div className="absolute inset-0" style={{ backfaceVisibility: "hidden" }}>
                <PageFront chapter={chapter} index={i} total={chapters.length} portrait={portrait} />
              </div>
              <div
                aria-hidden
  className="absolute inset-0 "
                style={{ background: "#dadada", transform: "rotateX(180deg)", backfaceVisibility: "hidden" }}
              />
            </motion.div>
          );
        })}

        {/* Spiral binding */}
        <div aria-hidden className="absolute inset-x-[40px] -top-[22px] flex justify-between" style={{ transform: "translateZ(30px)" }}>
          {Array.from({ length: ringCount }).map((_, i) => (
            <span
              key={i}
              data-keep-round
              className="block h-[44px] w-[16px] rounded-full border-[4px] border-[#acacac]"
              style={{ borderLeftColor: "#d6d6d6", borderBottomColor: "#888888", boxShadow: "1px 2px 2px rgba(0,0,0,.35)" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

const STEP_VH = 15;

export function ExperienceTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [portrait, setPortrait] = useState(false);
  const [scale, setScale] = useState(0.6);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(chapters.length - 1, Math.max(0, Math.floor(p * chapters.length * 0.999)));
    setActive((prev) => (prev === next ? prev : next));
  });

  // Fit the fixed-size calendar to the available stage.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const fit = () => {
      const { width, height } = stage.getBoundingClientRect();
      const isPortrait = width < 640;
      const size = isPortrait ? PORTRAIT : LANDSCAPE;
      setPortrait(isPortrait);
      setScale(Math.min((width * 0.9) / size.w, (height * 0.86) / (size.h + 60)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  const goTo = useCallback((i: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    const target = top + ((i + 0.5) / chapters.length) * travel;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  }, []);

  const [years, setYears] = useState(() => getYearsOfExperience());
  useEffect(() => setYears(getYearsOfExperience()), []);

  const current = chapters[active];

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        id="experience"
        aria-label="Experience"
        className="relative border-t border-white/10 bg-[#121212]"
        style={{ height: `calc(100vh + ${(chapters.length - 1) * STEP_VH}vh)` }}
      >
        <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
          {/* Soft desk-lamp light behind the calendar */}
          <div
            aria-hidden
  className="pointer-events-none absolute left-1/2 top-[55%] h-[70vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2  opacity-60 blur-3xl"
            style={{ background: "radial-gradient(closest-side, rgba(61,56,245,.35), transparent)" }}
          />

          <header className="relative z-10 shrink-0 px-4 pt-10 text-center sm:pt-14">
            <h2 className="text-3xl font-black tracking-tight text-[#fdfdfd] sm:text-5xl">My Experience Journey</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[#b8b8b8] sm:text-base">
              {years}+ years of design, one page at a time. Keep scrolling to turn the pages.
            </p>
          </header>

          <div ref={stageRef} className="relative min-h-0 flex-1" style={{ perspective: 2200 }}>
            <div className="absolute left-1/2 top-1/2" style={{ transform: `translate(-50%, -46%) scale(${scale})`, transformStyle: "preserve-3d" }}>
              <DeskCalendar active={active} portrait={portrait} />
            </div>
          </div>

          {/* Screen-reader summary of the visible page */}
          <p className="sr-only" aria-live="polite">
            {current.company}, {current.range}. {current.roles.map((r) => r.title).join(", ")}.
          </p>

          {/* Year rail */}
          <nav aria-label="Experience by year" className="relative z-10 shrink-0 px-4 pb-6 sm:pb-8">
            <ol className="mx-auto flex items-center justify-center gap-1">
              {chapters.map((c, i) => {
                const isActive = i === active;
                const isPast = i < active;
                return (
                  <li key={c.company}>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={isActive ? "step" : undefined}
                      aria-label={`${c.company}, ${c.range}`}
  className="grid h-11 min-w-[22px] place-items-center  px-1 outline-none focus-visible:ring-2 focus-visible:ring-[#3d38f5]"
                    >
                      {isActive ? (
                        <motion.span
                          key="label"
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="whitespace-nowrap px-1 text-xs font-bold text-[#fdfdfd] sm:text-sm"
                        >
                          {yearSpan(c, true)}
                        </motion.span>
                      ) : (
  <span className={`block h-2 w-2  transition-colors duration-200 ${isPast ? "bg-[#3d38f5]" : "bg-[#fdfdfd]/30"}`} />
                      )}
                    </button>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </section>
    </MotionConfig>
  );
}
