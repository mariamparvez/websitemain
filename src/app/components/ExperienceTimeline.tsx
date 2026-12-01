import {
  motion,
  MotionConfig,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import {
  Code2,
  GraduationCap,
  Layers,
  Megaphone,
  Monitor,
  PenTool,
  Rocket,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { getYearsOfExperience } from "../utils/experience";
import deloitteLogo from "../../imports/company-logos/deloitte.webp";
import netaxisLogo from "../../imports/company-logos/netaxis.webp";
import yocoLogo from "../../imports/company-logos/yoco.webp";
import insoftLogo from "../../imports/company-logos/insoft.webp";
import prodaptLogo from "../../imports/company-logos/prodapt.webp";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

type Role = { title: string; dates: string };

type Chapter = {
  company: string;
  note?: string;
  range: string;
  year: number;
  month: number; // 0-indexed start month
  months: number; // length of the role in months (for the month strip)
  duration: string;
  roles: Role[];
  icon: LucideIcon;
  /** Optional real photo for the round frame. Falls back to an illustrated scene. */
  image?: string;
  /** Company logo, shown on a white disc in the round frame. */
  logo?: string;
  scene: { sky: [string, string]; sun: string; hills: [string, string, string] };
  cta?: { label: string; href: string };
};

const PRIMARY_SCENE: Chapter["scene"] = {
  sky: ["#E6E5FE", "#9A96FF"],
  sun: "#FFFFFF",
  hills: ["#6B63F7", "#3D38F5", "#2D28D5"],
};

const chapters: Chapter[] = [
  {
    company: "Deloitte Digital",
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
    icon: PenTool,
    scene: PRIMARY_SCENE,
  },
  {
    company: "Netaxis IT Solutions",
    logo: netaxisLogo,
    range: "Sep 2020 – Nov 2021",
    year: 2020,
    month: 8,
    months: 14,
    duration: "1 year 2 months",
    roles: [{ title: "Web Designer", dates: "Sep 2020 – Nov 2021" }],
    icon: Monitor,
    scene: PRIMARY_SCENE,
  },
  {
    company: "YOCO Labs",
    logo: yocoLogo,
    note: "Private Limited",
    range: "Nov 2021 – Sep 2022",
    year: 2021,
    month: 10,
    months: 10,
    duration: "10 months",
    roles: [{ title: "UI/UX Designer & Developer", dates: "Nov 2021 – Sep 2022" }],
    icon: Layers,
    scene: PRIMARY_SCENE,
  },
  {
    company: "InSoft.com",
    logo: insoftLogo,
    range: "Sep 2022 – Jul 2024",
    year: 2022,
    month: 8,
    months: 22,
    duration: "1 year 10 months",
    roles: [{ title: "Senior UI/UX Designer & Developer", dates: "Sep 2022 – Jul 2024" }],
    icon: Code2,
    scene: PRIMARY_SCENE,
  },
  {
    company: "ACTE Technologies",
    range: "Jul 2024 – Jan 2025",
    year: 2024,
    month: 6,
    months: 6,
    duration: "6 months",
    roles: [{ title: "UI/UX Designer Coach & Trainer", dates: "Jul 2024 – Jan 2025" }],
    icon: GraduationCap,
    scene: PRIMARY_SCENE,
  },
  {
    company: "Catalyst Media FZE",
    range: "Jan 2025 – Mar 2025",
    year: 2025,
    month: 0,
    months: 2,
    duration: "2 months",
    roles: [{ title: "Primary Web & Graphic Designer", dates: "Jan 2025 – Mar 2025" }],
    icon: Megaphone,
    scene: PRIMARY_SCENE,
  },
  {
    company: "Prodapt",
    logo: prodaptLogo,
    range: "Mar 2025 – Jun 2026",
    year: 2025,
    month: 2,
    months: 15,
    duration: "1 year 3 months",
    roles: [{ title: "Lead UI/UX Designer, Developer & Product Designer", dates: "Mar 2025 – Jun 2026" }],
    icon: Rocket,
    scene: PRIMARY_SCENE,
  },
  {
    company: "Your team?",
    range: "From 2026",
    year: 2026,
    month: 6,
    months: 6,
    duration: "Open to lead design roles",
    roles: [
      { title: "Design Lead · Product Designer · Product Owner", dates: "Full-time, starting now" },
    ],
    icon: Sparkles,
    scene: PRIMARY_SCENE,
    cta: { label: "Start a conversation", href: "#contact" },
  },
];

const endYear = (c: Chapter) => {
  const years = c.range.match(/\d{4}/g) ?? [String(c.year)];
  return Number(years[years.length - 1]);
};
const yearSpan = (c: Chapter, short = false) => {
  const end = endYear(c);
  if (end === c.year) return String(c.year);
  return `${c.year}–${short ? String(end).slice(2) : end}`;
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTH_INITIALS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

const INK = "#121212";
const BLUE = "#3D38F5"; // site primary
const PAPER = "#E9E9ED"; // soft off-white, low glare on the dark page
const PAPER_DEEP = "#DEDEE4";
const BAND_TEXT = "#121212";
const BLUE_SOFT = "rgba(61,56,245,.82)"; // large primary type, softened for comfort

/* ------------------------------------------------------------------ */
/* Illustrated scene for the round frame                               */
/* ------------------------------------------------------------------ */

function Scene({ chapter, id }: { chapter: Chapter; id: string }) {
  const { sky, sun, hills } = chapter.scene;
  const Icon = chapter.icon;
  if (chapter.logo) {
    return (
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
  return (
    <div className="relative h-full w-full">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <linearGradient id={`sky-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={sky[0]} />
            <stop offset="1" stopColor={sky[1]} />
          </linearGradient>
          <linearGradient id={`water-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={sky[1]} stopOpacity="0.9" />
            <stop offset="1" stopColor={hills[2]} />
          </linearGradient>
        </defs>
        <rect width="200" height="200" fill={`url(#sky-${id})`} />
        <circle cx="128" cy="88" r="22" fill={sun} opacity="0.95" />
        <path d="M0 120 L30 92 L52 108 L84 70 L118 112 L146 86 L176 110 L200 96 L200 200 L0 200Z" fill={hills[0]} opacity="0.85" />
        <path d="M0 132 L40 108 L70 124 L102 100 L140 128 L170 112 L200 126 L200 200 L0 200Z" fill={hills[1]} />
        <rect y="138" width="200" height="62" fill={`url(#water-${id})`} />
        <path d="M0 138 L200 138" stroke={sun} strokeOpacity="0.35" strokeWidth="1" />
        <path d="M112 150 H146 M120 158 H140 M126 166 H136" stroke={sun} strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
        {/* A lone tree on the shore, a nod to the classic desk-calendar photo */}
        <path d="M58 140 L58 96" stroke={hills[2]} strokeWidth="4" strokeLinecap="round" />
        <path d="M58 70 L44 92 L52 92 L40 110 L76 110 L64 92 L72 92Z" fill={hills[2]} />
        <path d="M58 140 C70 142 84 146 96 152" stroke={hills[2]} strokeWidth="5" strokeLinecap="round" fill="none" />
      </svg>
      <span
        className="absolute left-1/2 top-[18%] grid h-[22%] w-[22%] -translate-x-1/2 place-items-center rounded-full bg-white/90 shadow-md"
        style={{ color: BLUE }}
      >
        <Icon className="h-[55%] w-[55%]" strokeWidth={2.2} aria-hidden />
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* One calendar page                                                   */
/* ------------------------------------------------------------------ */

function MonthStrip({ chapter }: { chapter: Chapter }) {
  const lastInYear = Math.min(11, chapter.month + chapter.months - 1);
  return (
    <div className="flex gap-[5px]" aria-hidden>
      {MONTH_INITIALS.map((m, i) => {
        const isStart = i === chapter.month;
        const inRange = i > chapter.month && i <= lastInYear;
        return (
          <span
            key={i}
            className="grid h-[33px] w-[33px] place-items-center rounded-[7px] text-[15px] font-bold"
            style={{
              background: isStart ? BLUE : inRange ? "#D9D8F7" : "transparent",
              color: isStart ? "#fff" : inRange ? BLUE : "#999999",
              boxShadow: isStart || inRange ? "none" : "inset 0 0 0 1px #C8C8CF",
            }}
          >
            {m}
          </span>
        );
      })}
    </div>
  );
}

function PageFront({ chapter, index, total, portrait }: { chapter: Chapter; index: number; total: number; portrait: boolean }) {
  const number = String(index + 1).padStart(2, "0");
  const art = (
    <div className="relative mx-auto aspect-square w-full" style={{ background: "#FFFFFF", borderRadius: "50%", padding: 8, boxShadow: "0 14px 30px -12px rgba(18,18,18,.28), 0 0 0 1px #E4E4E9" }}>
      <div className="h-full w-full" style={{ borderRadius: "50%", padding: 6, border: "3px dotted #CFCFD6" }}>
        <div className="h-full w-full overflow-hidden" style={{ borderRadius: "50%", WebkitMaskImage: "-webkit-radial-gradient(white, black)" }}>
          <Scene chapter={chapter} id={`p${index}`} />
        </div>
      </div>
    </div>
  );

  const caption = (
    <div className="text-center" style={{ color: BAND_TEXT }}>
      <div className="text-[30px] font-black leading-tight">{chapter.company}</div>
      {chapter.note && <div className="mt-1 text-[17px] text-[#666666]">{chapter.note}</div>}
      <div className="mt-3 inline-block rounded-full px-4 py-1.5 text-[17px] font-semibold text-white" style={{ background: BLUE }}>{chapter.range}</div>
    </div>
  );

  const details = (
    <div className="flex min-w-0 flex-col">
      <div className="flex items-end gap-3">
        <div className="text-[46px] font-black leading-none" style={{ color: BLUE_SOFT }}>{MONTHS[chapter.month]}</div>
        <span className="mb-[4px] rounded-[8px] px-2.5 py-[3px] text-[28px] font-black leading-none text-white" style={{ background: BLUE }}>
          {number}
        </span>
      </div>
      <div className="mt-4"><MonthStrip chapter={chapter} /></div>
      <div className="mt-8 space-y-5">
        {chapter.roles.map((r) => (
          <div key={r.title} className="border-l-[4px] pl-4" style={{ borderColor: BLUE }}>
            <div className="text-[27px] font-extrabold leading-tight" style={{ color: INK }}>{r.title}</div>
            <div className="mt-1 text-[18px] font-medium text-[#5c5c66]">{r.dates}</div>
          </div>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-between gap-3">
        <div className="text-[20px] font-bold" style={{ color: INK }}>{chapter.duration}</div>
        {chapter.cta ? (
          <a
            href={chapter.cta.href}
            tabIndex={-1}
            className="pointer-events-auto rounded-full px-4 py-2 text-[18px] font-bold text-white"
            style={{ background: BLUE }}
          >
            {chapter.cta.label}
          </a>
        ) : (
          <div className="text-[16px] text-[#999999]">{number} of {String(total).padStart(2, "0")}</div>
        )}
      </div>
    </div>
  );

  if (portrait) {
    return (
      <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[10px]" style={{ background: PAPER }}>
        <div className="relative flex flex-col items-center gap-4 px-8 pb-7 pt-10" style={{ background: PAPER_DEEP }}>
          <span className="absolute left-5 top-8 text-[64px] font-black leading-none text-[#3D38F5]/15" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>{yearSpan(chapter)}</span>
          <div className="w-[250px]">{art}</div>
          {caption}
        </div>
        <div className="flex flex-1 flex-col px-9 py-8">{details}</div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 flex overflow-hidden rounded-[10px]" style={{ background: PAPER }}>
      {/* Vertical year, like the printed desk calendar */}
      <div className="flex w-[132px] shrink-0 items-center justify-center">
        <span
          className="select-none text-[84px] font-black leading-none tracking-tight"
          style={{ color: BLUE_SOFT, writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          {yearSpan(chapter)}
        </span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center py-12 pr-8">{details}</div>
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
const PORTRAIT = { w: 540, h: 860 };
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
        className="absolute inset-x-0 bottom-0 rounded-[12px]"
        style={{
          height: size.h,
          background: "linear-gradient(180deg,#c4c4cb,#a2a2aa)",
          transformOrigin: "50% 100%",
          transform: `translateZ(-${Math.round(size.h * 2 * Math.sin((14 * Math.PI) / 180))}px) rotateX(-14deg)`,
        }}
      />
      {/* Base */}
      <div
        aria-hidden
        className="absolute inset-x-[-10px] rounded-[8px]"
        style={{
          bottom: -2,
          height: Math.round(size.h * 0.4),
          background: "linear-gradient(180deg,#d6d6dc,#b9b9c0)",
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
          className="absolute inset-0 rounded-[12px]"
          style={{ background: "#cfcfd5", transform: "translateZ(-3px)", boxShadow: "0 40px 70px -20px rgba(0,0,0,.8)" }}
        />
        {/* Page edges for thickness */}
        <div aria-hidden className="absolute inset-x-[3px] -bottom-[5px] h-[6px] rounded-b-[10px] bg-[#bdbdc4]" style={{ transform: "translateZ(-1px)" }} />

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
                className="absolute inset-0 rounded-[10px]"
                style={{ background: "#d8d8de", transform: "rotateX(180deg)", backfaceVisibility: "hidden" }}
              />
            </motion.div>
          );
        })}

        {/* Spiral binding */}
        <div aria-hidden className="absolute inset-x-[40px] -top-[22px] flex justify-between" style={{ transform: "translateZ(30px)" }}>
          {Array.from({ length: ringCount }).map((_, i) => (
            <span
              key={i}
              className="block h-[44px] w-[16px] rounded-full border-[4px] border-[#a9a9b1]"
              style={{ borderLeftColor: "#d4d4da", borderBottomColor: "#85858d", boxShadow: "1px 2px 2px rgba(0,0,0,.35)" }}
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

const STEP_VH = 55;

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
            className="pointer-events-none absolute left-1/2 top-[55%] h-[70vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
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
            <ol className="mx-auto flex max-w-3xl items-center justify-between gap-1">
              {chapters.map((c, i) => {
                const isActive = i === active;
                const isPast = i < active;
                return (
                  <li key={c.company} className="flex flex-1 items-center">
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={isActive ? "step" : undefined}
                      aria-label={`${c.company}, ${c.range}`}
                      className="group flex w-full flex-col items-center gap-1.5 rounded-md py-1 outline-none focus-visible:ring-2 focus-visible:ring-[#9a96ff]"
                    >
                      <span
                        className="h-[3px] w-full rounded-full transition-colors duration-300"
                        style={{ background: isActive ? "#9a96ff" : isPast ? "rgba(143,176,255,.45)" : "rgba(255,255,255,.14)" }}
                      />
                      <span
                        className={`text-[10px] font-bold transition-colors duration-150 sm:text-xs ${
                          isActive ? "text-[#fdfdfd]" : "text-[#fdfdfd]/40 group-hover:text-[#fdfdfd]/70"
                        }`}
                      >
                        {i === chapters.length - 1 ? "Next" : yearSpan(c, true)}
                      </span>
                      <span className="hidden max-w-full truncate text-[10px] text-[#fdfdfd]/40 sm:block">
                        {i === chapters.length - 1 ? "Your team" : c.company.split(" ")[0]}
                      </span>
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
