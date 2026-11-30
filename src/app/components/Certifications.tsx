import { motion, MotionConfig, AnimatePresence, type PanInfo } from "motion/react";
import { Award, ChevronLeft, ChevronRight, Infinity as InfinityIcon, Maximize2 } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { CertificateModal } from "./CertificateModal";
import { ParticlesBackground } from "./ParticlesBackground";

import adobePdf from "../../imports/adobe-premiere-pro-1.pdf";
import coachingPdf from "../../imports/coaching-and-developing-employees-1.pdf";
import codeAsylumsPdf from "../../imports/code-asylums-1.pdf";
import webDevPdf from "../../imports/complete-web-dev-1.pdf";
import pmSkillsPdf from "../../imports/essential-new-skills-for-project-management-1.pdf";
import futureLearnPdf from "../../imports/future-learn-1.pdf";
import pmAssessmentPdf from "../../imports/project-management-assessment-1.pdf";
import videoProductionPdf from "../../imports/video-production-1.pdf";

import adobeImg from "../../imports/cert-previews/adobe-premiere-pro.webp";
import coachingImg from "../../imports/cert-previews/coaching-and-developing-employees.webp";
import codeAsylumsImg from "../../imports/cert-previews/code-asylums.webp";
import webDevImg from "../../imports/cert-previews/complete-web-dev.webp";
import pmSkillsImg from "../../imports/cert-previews/essential-new-skills-for-project-management.webp";
import futureLearnImg from "../../imports/cert-previews/future-learn.webp";
import pmAssessmentImg from "../../imports/cert-previews/project-management-assessment.webp";
import videoProductionImg from "../../imports/cert-previews/video-production.webp";

type Certificate = {
  title: string;
  subtitle: string;
  issued: string;
  image: string;
  pdfLink: string;
};

const certifications: Certificate[] = [
  {
    title: "Adobe Premiere Pro CC Masterclass",
    subtitle: "Video Editing in Premiere · Udemy",
    issued: "Aug 2023 · 25.5 hours",
    image: adobeImg,
    pdfLink: adobePdf,
  },
  {
    title: "Coaching and Developing Employees",
    subtitle: "People Development · LinkedIn Learning (PMI® REP)",
    issued: "Oct 2024 · 1 PDU",
    image: coachingImg,
    pdfLink: coachingPdf,
  },
  {
    title: "CodeAsylums Coding Bootcamp",
    subtitle: "DSA, Operating Systems & Full Stack · Grade A+",
    issued: "Apr – Jun 2021 · 3 months",
    image: codeAsylumsImg,
    pdfLink: codeAsylumsPdf,
  },
  {
    title: "The Complete Web Developer",
    subtitle: "Zero to Mastery · Udemy",
    issued: "Jun 2021 · 37 hours",
    image: webDevImg,
    pdfLink: webDevPdf,
  },
  {
    title: "Essential New Skills in Project Management",
    subtitle: "Learning Path · LinkedIn Learning",
    issued: "Dec 2024 · 6 hours",
    image: pmSkillsImg,
    pdfLink: pmSkillsPdf,
  },
  {
    title: "Digital Skills: User Experience",
    subtitle: "Accenture · FutureLearn",
    issued: "May 2021 · 3 weeks",
    image: futureLearnImg,
    pdfLink: futureLearnPdf,
  },
  {
    title: "Project Management Assessment",
    subtitle: "Certificate of Completion · LearnTube",
    issued: "Oct 2024",
    image: pmAssessmentImg,
    pdfLink: pmAssessmentPdf,
  },
  {
    title: "Video Production Bootcamp",
    subtitle: "Videography & Cinematography · Udemy",
    issued: "Mar 2023 · 9 hours",
    image: videoProductionImg,
    pdfLink: videoProductionPdf,
  },
];

const VISIBLE_DEPTH = 4;
const THROW_DISTANCE = 90;
const THROW_VELOCITY = 450;
const settle = { type: "spring", duration: 0.45, bounce: 0 } as const;

const pad = (n: number) => String(n + 1).padStart(2, "0");

export function Certifications() {
  // order[0] is the certificate on top of the stack
  const [order, setOrder] = useState(() => certifications.map((_, i) => i));
  const [flying, setFlying] = useState<{ index: number; dir: 1 | -1 } | null>(null);
  const [selected, setSelectedCert] = useState<Certificate | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const setSelected = (cert: Certificate) => { setSelectedCert(cert); setModalOpen(true); };
  const dragged = useRef(false);

  const active = order[0];

  const bringToFront = useCallback((index: number) => {
    setOrder((prev) => {
      const at = prev.indexOf(index);
      return [...prev.slice(at), ...prev.slice(0, at)];
    });
  }, []);

  const next = useCallback(() => setOrder((prev) => [...prev.slice(1), prev[0]]), []);
  const prev = useCallback(() => setOrder((p) => [p[p.length - 1], ...p.slice(0, -1)]), []);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const { offset, velocity } = info;
    if (Math.abs(offset.x) > THROW_DISTANCE || Math.abs(velocity.x) > THROW_VELOCITY) {
      setFlying({ index: active, dir: offset.x >= 0 ? 1 : -1 });
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSelected(certifications[active]); }
  };

  const current = certifications[active];

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="certifications"
        aria-label="Certifications"
        className="relative h-[65vh] h-[65svh] min-h-[420px] overflow-hidden bg-[#121212] border-t-2 border-[#fdfdfd]/15"
      >
        <ParticlesBackground />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col px-4 py-5 sm:px-6 md:py-8 lg:px-8">
          {/* Header */}
          <div className="flex shrink-0 items-end justify-between gap-4">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border-2 border-[#3d38f5]/20 px-3 py-1">
                <Award className="h-3.5 w-3.5 text-[#9a96ff]" aria-hidden />
                <span className="text-xs font-bold text-[#9a96ff]">Credentials</span>
              </div>
              <h2 className="text-2xl font-black text-[#fdfdfd] md:text-4xl">My Certifications</h2>
            </div>
            <p className="hidden pb-1 text-xs text-[#b8b8b8] md:block">
              Drag the top certificate to flick through the stack
            </p>
          </div>

          {/* Body: stack on top (mobile) / left (desktop), details below / right */}
          <div className="mt-4 flex min-h-0 flex-1 flex-col gap-4 md:mt-6 md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-center md:gap-10">
            {/* Stack */}
            <div className="relative min-h-0 flex-1 md:h-full [container-type:size]">
              <div
                role="region"
                aria-roledescription="carousel"
                aria-label={`Certificate ${pad(active)} of ${certifications.length}: ${current.title}. Use left and right arrow keys to browse, Enter to open.`}
                tabIndex={0}
                onKeyDown={onKeyDown}
                className="absolute left-1/2 top-1/2 aspect-[4/3] w-[min(86cqw,105cqh)] -translate-x-[46%] -translate-y-[46%] rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[#9a96ff] focus-visible:ring-offset-4 focus-visible:ring-offset-[#121212]"
              >
                {order
                  .slice(0, VISIBLE_DEPTH)
                  .reverse()
                  .map((index) => {
                    const depth = order.indexOf(index);
                    const cert = certifications[index];
                    const isTop = depth === 0;
                    const isFlying = flying?.index === index;

                    return (
                      <motion.button
                        key={index}
                        type="button"
                        tabIndex={-1}
                        aria-hidden={!isTop}
                        drag={isTop && !flying}
                        dragSnapToOrigin={!isFlying}
                        dragElastic={0.6}
                        onDragStart={() => { dragged.current = true; }}
                        onDragEnd={handleDragEnd}
                        onTap={() => {
                          if (dragged.current) { dragged.current = false; return; }
                          if (isTop) setSelected(cert);
                        }}
                        initial={false}
                        animate={
                          isFlying
                            ? { x: flying.dir * 520, y: -30, rotate: flying.dir * 14, opacity: 0, scale: 1 }
                            : {
                                x: depth * -14,
                                y: depth * -12,
                                rotate: depth * -1.5,
                                scale: 1 - depth * 0.035,
                                opacity: depth >= VISIBLE_DEPTH - 1 ? 0 : 1,
                              }
                        }
                        transition={isFlying ? { duration: 0.28, ease: "easeOut" } : settle}
                        onAnimationComplete={() => {
                          if (isFlying) {
                            setFlying(null);
                            dragged.current = false;
                            next();
                          }
                        }}
                        whileDrag={{ scale: 1.02, cursor: "grabbing" }}
                        style={{ zIndex: VISIBLE_DEPTH - depth, touchAction: "pan-y" }}
                        className={`group absolute inset-0 overflow-hidden rounded-xl border border-[#fdfdfd]/20 bg-[#f6f7f9] shadow-[0_30px_60px_-25px_rgba(0,0,0,.85),0_0_0_1px_rgba(0,0,0,.2)] ${
                          isTop ? "cursor-grab" : "pointer-events-none"
                        }`}
                      >
                        <img
                          src={cert.image}
                          alt={isTop ? `${cert.title} certificate` : ""}
                          draggable={false}
                          loading="lazy"
                          className="h-full w-full select-none object-contain"
                        />
                        {/* Darken cards behind the top one */}
                        <span
                          aria-hidden
                          className="pointer-events-none absolute inset-0 bg-[#121212] transition-opacity duration-300"
                          style={{ opacity: isTop ? 0 : 0.35 + depth * 0.12 }}
                        />
                        {isTop && (
                          <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#121212]/80 px-2.5 py-1 text-[11px] font-bold text-[#fdfdfd] opacity-90 backdrop-blur-sm">
                            <Maximize2 className="h-3 w-3" aria-hidden />
                            Tap to view
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
              </div>
            </div>

            {/* Details */}
            <div className="flex shrink-0 flex-col md:h-full md:min-h-0 md:justify-center">
              {/* Mobile: active certificate only */}
              <div className="md:hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                  >
                    <p className="mb-1 flex items-center justify-between font-mono text-[11px] text-[#9a96ff]">
                      <span>{pad(active)} / {pad(certifications.length - 1)}</span>
                      <span className="font-sans text-[#8f8f8f]">Swipe the card to browse</span>
                    </p>
                    <h3 className="text-lg font-black leading-tight text-[#fdfdfd]">{current.title}</h3>
                    <p className="mt-1 text-sm text-[#b8b8b8]">{current.subtitle}</p>
                    <p className="mt-2 flex items-center gap-1.5 text-xs text-[#8f8f8f]">
                      {current.issued}
                      <span aria-hidden>·</span>
                      <InfinityIcon className="h-3.5 w-3.5 text-[#9a96ff]" aria-hidden />
                      No expiry
                    </p>
                  </motion.div>
                </AnimatePresence>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex gap-1.5" role="tablist" aria-label="Choose certificate">
                    {certifications.map((c, i) => (
                      <button
                        key={c.title}
                        type="button"
                        role="tab"
                        aria-selected={i === active}
                        aria-label={c.title}
                        onClick={() => bringToFront(i)}
                        className={`h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                          i === active ? "w-5 bg-[#9a96ff]" : "w-1.5 bg-[#fdfdfd]/25"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <NavButton label="Previous certificate" onClick={prev}><ChevronLeft className="h-4 w-4" /></NavButton>
                    <NavButton label="Next certificate" onClick={next}><ChevronRight className="h-4 w-4" /></NavButton>
                  </div>
                </div>
              </div>

              {/* Desktop: numbered list */}
              <ol className="hidden min-h-0 flex-col gap-1 overflow-y-auto pr-1 md:flex">
                {certifications.map((cert, i) => {
                  const isActive = i === active;
                  return (
                    <li key={cert.title}>
                      <button
                        type="button"
                        onClick={() => bringToFront(i)}
                        aria-current={isActive}
                        className="group flex w-full items-start gap-3 rounded-lg px-2 py-1.5 text-left transition-colors duration-150 hover:bg-[#fdfdfd]/[0.04]"
                      >
                        <span
                          className={`mt-0.5 shrink-0 rounded px-1 font-mono text-[11px] font-bold leading-5 transition-colors duration-150 ${
                            isActive ? "bg-[#fdfdfd] text-[#121212]" : "text-[#fdfdfd]/35"
                          }`}
                        >
                          {pad(i)}
                        </span>
                        <span className="min-w-0">
                          <span
                            className={`block text-sm font-bold leading-5 transition-colors duration-150 lg:text-[15px] ${
                              isActive ? "text-[#fdfdfd]" : "text-[#fdfdfd]/45 group-hover:text-[#fdfdfd]/75"
                            }`}
                          >
                            {cert.title}
                          </span>
                          {isActive && (
                            <motion.span
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.2, ease: "easeOut" }}
                              className="block"
                            >
                              <span className="mt-0.5 block text-[13px] text-[#b8b8b8]">{cert.subtitle}</span>
                              <span className="mt-1 flex items-center gap-1.5 text-xs text-[#8f8f8f]">
                                {cert.issued}
                                <span aria-hidden>·</span>
                                <InfinityIcon className="h-3.5 w-3.5 text-[#9a96ff]" aria-hidden />
                                No expiry
                              </span>
                            </motion.span>
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-3 hidden pl-2 text-[11px] text-[#8f8f8f] md:block">
                All credentials are lifetime certificates — none of them expire.
              </p>
            </div>
          </div>
        </div>

        {selected && (
          <CertificateModal
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            pdfUrl={selected.pdfLink}
            title={selected.title}
          />
        )}
      </section>
    </MotionConfig>
  );
}

function NavButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid h-8 w-8 place-items-center rounded-full border border-[#fdfdfd]/20 text-[#fdfdfd] transition-[scale,background-color] duration-150 ease-out hover:bg-[#fdfdfd]/10 active:scale-[0.96]"
    >
      {children}
    </button>
  );
}
