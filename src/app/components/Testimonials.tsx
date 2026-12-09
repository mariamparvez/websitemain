import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { VantaTrunk } from "./VantaTrunk";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

// Import testimonial images
import rajeevImg from "figma:asset/c36a1a4faf91b7365b04df6f3a9bed203a782d09.png";
import bhoopathiImg from "figma:asset/3e0732befcb3a9a58cfb483d474aac3938c36983.png";
import ireneImg from "../../imports/Irene-1.jpg";
import joshuaImg from "figma:asset/a85c44b66329e34735f33144351eb2acc86109d7.png";
import koteeshwarImg from "figma:asset/e44b0a4bddd410f54e633051ffd90fd6c14be3ec.png";
import manojImg from "figma:asset/1015908ea8bd5c3f8e0662f071bc71125795d7a4.png";
import vinodhiniImg from "figma:asset/39ddbabb326872f9801f978e2f526b5f19bb07c4.png";
import dishaImg from "figma:asset/2b228cb42e36ad059f7e5eaafdeb74145d228281.png";

const testimonials = [
  {
    name: "Rajeev Rajendran",
    role: "InSoft Project Manager",
    image: dishaImg,
    text: "Mariam was a huge asset to our team at Insoft.com from September 2022 to July 2024 as a Senior UI/UX Designer. Her work on the AAPC project and two Belgium projects, ATA IT and Micoon App, always impressed our clients. Along with delivering creative, detail-oriented designs, Mariam shared her expertise through knowledge transfer sessions for new employees and guided both designers and developers, helping the team thrive. Mariam would be a fantastic addition to any team, and I'd definitely recommend her."
  },
  {
    name: "Bhoopathi Anna",
    role: "2AdPro Team Leader",
    image: bhoopathiImg,
    text: "No matter where you put a star it will always get its way out to shine. You are just like that. I am so grateful that I had a great individual like you. You were always so unique with your ideas and your thoughts. Thank you for giving your best to this office. All the luck and warmth for your future!"
  },
  {
    name: "Irene Sonia",
    role: "CSE @ InSoft",
    image: ireneImg,
    text: "I've really enjoyed working with you because you've helped lift morale and boosted our company profits by project. Your efforts have helped us reach our goals faster every quarter. You've been a great asset to the team. I'm really happy with how detail-oriented you were in this task. Your attention to detail makes it clear that you can continue to take on new challenges and grow with the company."
  },
  {
    name: "Joshua Samuel",
    role: "Jr PM @ InSoft",
    image: joshuaImg,
    text: "Mariam has a knack to come up with good design that would please the client in every aspect. Her designs are always customer centric. I like how she always sticks to the design process which always yields good results. She also excels in motion graphics and is well versed in it. Her background in understanding Front end development brings flavour to the designs as she also has a developer perspective in the mix."
  },
  {
    name: "Koteeshwar M G",
    role: "PM/Analyst @ InSoft",
    image: koteeshwarImg,
    text: "It was pleasure of working with Mariam Parvez, a talented UI/UX Designer and Developer with an impressive of skill set and experiences. Her passion for design and dedication are top notch. I hope and have confidence in her career growth."
  },
  {
    name: "Shyam Sundar",
    role: "Student @ ACTE",
    text: "Dear Mrs. Mariam Parvez, I would like to extend a warm thank you for organizing an amazing training session. Not only the session was very informative but the training material that was provided was also very interesting."
  },
  {
    name: "Manoj Kumar",
    role: "Student @ ACTE",
    image: manojImg,
    text: "I highly recommend Mariam as a UI & UX tutor. Her teaching style is clear and structured, making complex concepts easy to understand for beginners and advanced learners alike. With a focus on hands-on learning, Mariam empowers students to design intuitively and think critically about user experience."
  },
  {
    name: "Hamilton",
    role: "Parent of an ACTE student",
    text: "Mariam teaches drawing and photoshop for my 11 year old daughter. Her classes are very lively and engaging. She has an excellent grasp on the topics she teaches and her techniques are sound and precise. I strongly recommend to learn arts, photoshop and animation courses from her and she will help you take a leap very quickly."
  },
  {
    name: "Vinodhini",
    role: "Student @ ACTE",
    image: vinodhiniImg,
    text: "Mariam's teaching in UI/UX courses is excellent; she has a great way of breaking down complex ideas so that everyone can understand them. Her practical approach and real-life examples help students gain the skills they need to succeed in the field."
  },
  {
    name: "Disha Kapur",
    role: "Student @ ACTE",
    image: rajeevImg,
    text: "Mariyam ma'am teaches me every single detail required to learn in UXUI design.. I have hardly seen a teacher putting so much effort on her student. I'm glad that I got a chance to learn from her.."
  },
  {
    name: "Murnmayee",
    role: "UI/UX student",
    text: "I have learnt a lot form Mariam. She taught me basics of UI/UX and Figma form basics to advance. Best thing about her? She takes classes at students convince."
  }
];

const COUNT = testimonials.length;
const STEP = 360 / COUNT;

export function Testimonials() {
  const [index, setIndex] = useState(0); // unbounded so the ring always turns the short way
  const [paused, setPaused] = useState(false);
  const [cardW, setCardW] = useState(360);

  useEffect(() => {
    const fit = () => setCardW(window.innerWidth < 640 ? Math.min(280, window.innerWidth * 0.7) : window.innerWidth < 1024 ? 320 : 360);
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => i + 1), 5000);
    return () => window.clearInterval(id);
  }, [paused]);

  // Radius that keeps neighbouring cards just touching on the ring
  const radius = Math.round((cardW + 24) / (2 * Math.tan(Math.PI / COUNT)));
  const active = ((index % COUNT) + COUNT) % COUNT;

  return (
    <section id="testimonials" className="relative flex h-[70svh] min-h-[520px] flex-col overflow-hidden border-t-2 border-[#fdfdfd]/15 bg-[#121212]">
      <VantaTrunk />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-6 text-center sm:px-6 md:pt-8 lg:px-8">
        <h2 className="mb-2 text-3xl font-black tracking-tight text-[#fdfdfd] md:text-5xl">Testimonials</h2>
        <p className="mx-auto max-w-2xl text-lg text-[#b8b8b8]">What people say about working with me</p>
      </div>

      <div
        className="relative z-10 flex-1 [perspective:1800px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-roledescription="carousel"
        aria-label="Testimonials"
      >
        <motion.div
          className="absolute left-1/2 top-1/2 [transform-style:preserve-3d]"
          style={{ width: cardW, height: "min(300px, 42svh)", marginLeft: -cardW / 2, translateY: "-50%", z: -radius }}
          animate={{ rotateY: -index * STEP }}
          transition={{ type: "spring", duration: 0.9, bounce: 0 }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.05}
          onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 40) setIndex((i) => i + (info.offset.x < 0 ? 1 : -1)); }}
        >
          {testimonials.map((t, i) => {
            const diff = Math.abs(((i - active + COUNT + COUNT / 2) % COUNT) - COUNT / 2);
            return (
              <article
                key={t.name}
                aria-hidden={i !== active}
                onClick={() => setIndex((cur) => cur + (((i - active + COUNT + COUNT / 2) % COUNT) - COUNT / 2 | 0))}
                className="absolute inset-0 flex cursor-pointer flex-col border border-[#fdfdfd]/15 bg-[#181818] p-5 transition-opacity duration-500 [backface-visibility:hidden]"
                style={{ transform: `rotateY(${i * STEP}deg) translateZ(${radius}px)`, opacity: diff < 0.5 ? 1 : diff < 1.5 ? 0.55 : diff < 2.5 ? 0.15 : 0 }}
              >
                <Quote className="absolute right-4 top-4 h-8 w-8 text-[#3d38f5]/25" strokeWidth={1.2} />
                <div className="flex items-center gap-3">
                  {t.image ? (
                    <img src={t.image} alt={t.name} className="h-10 w-10 border-2 border-[#3d38f5] object-cover" draggable={false} />
                  ) : (
                    <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center border-2 border-[#3d38f5] text-sm font-bold text-[#fdfdfd]">
                      {t.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  )}
                  <div className="text-left">
                    <h4 className="font-bold text-[#fdfdfd]">{t.name}</h4>
                    <div className="mt-0.5 text-xs text-[#b8b8b8]">{t.role}</div>
                  </div>
                </div>
                <div className="mt-4 overflow-y-auto pr-1 text-left text-[14px] leading-6 text-[#d6d6d6] scrollbar-hide">{t.text}</div>
              </article>
            );
          })}
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-center gap-3 px-4 pb-6 sm:px-6 md:pb-8 lg:px-8">
        <button onClick={() => setIndex((i) => i - 1)} aria-label="Previous testimonial" className="grid h-10 w-10 place-items-center border border-[#fdfdfd]/25 text-[#fdfdfd] transition-colors hover:bg-[#fdfdfd]/10"><ChevronLeft className="h-4 w-4" /></button>
        <span className="min-w-14 text-center text-sm tabular-nums text-[#b8b8b8]">{active + 1} / {COUNT}</span>
        <button onClick={() => setIndex((i) => i + 1)} aria-label="Next testimonial" className="grid h-10 w-10 place-items-center border border-[#fdfdfd]/25 text-[#fdfdfd] transition-colors hover:bg-[#fdfdfd]/10"><ChevronRight className="h-4 w-4" /></button>
      </div>
    </section>
  );
}
