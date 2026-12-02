import { useInView } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./Services.css";

const services = [
  { title: "Design Systems", desktop: [50, 9], mobile: [50, 7], tilt: -7 },
  { title: "SaaS Products", desktop: [71, 15], mobile: [75, 18], tilt: 7 },
  { title: "Frontend Development", desktop: [82, 33], mobile: [75, 28], tilt: -6 },
  { title: "Healthcare", desktop: [86, 53], mobile: [76, 38], tilt: 7 },
  { title: "Videos", desktop: [79, 76], mobile: [76, 72], tilt: -8 },
  { title: "E-commerce", desktop: [63, 89], mobile: [74, 82], tilt: 5 },
  { title: "Reels", desktop: [40, 90], mobile: [50, 94], tilt: -6 },
  { title: "Fintech", desktop: [22, 78], mobile: [25, 82], tilt: 7 },
  { title: "CPaaS Systems", desktop: [14, 54], mobile: [25, 72], tilt: -6 },
  { title: "Backend Development", desktop: [18, 33], mobile: [25, 28], tilt: 6 },
  { title: "Websites", desktop: [30, 15], mobile: [25, 18], tilt: -7 },
];

let hasPlayed = false;

export function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const visible = useInView(sectionRef, { once: true, amount: 0.35 });
  const [state, setState] = useState(hasPlayed ? "complete" : "waiting");

  useEffect(() => {
    if (!visible) return;
    if (hasPlayed) {
      setState((current) => current === "waiting" ? "complete" : current);
      return;
    }
    const orbit = sectionRef.current;
    const heading = headingRef.current;
    if (!orbit || !heading) return;
    const orbitBounds = orbit.getBoundingClientRect();
    const titleBounds = heading.getBoundingClientRect();
    orbit.style.setProperty("--title-x", `${titleBounds.left - orbitBounds.left + titleBounds.width / 2}px`);
    orbit.style.setProperty("--title-y", `${titleBounds.top - orbitBounds.top + titleBounds.height / 2}px`);
    hasPlayed = true;
    setState("playing");
  }, [visible]);

  return (
    <section id="services" aria-labelledby="services-heading" className="services-section overflow-hidden border-t-2 border-[#fdfdfd]/15 bg-[#121212] px-4 sm:px-6 lg:px-8">
      <div ref={sectionRef} className="services-orbit relative mx-auto max-w-6xl">
        <div className="services-orbit__intro absolute z-10 text-center">
          <h2 ref={headingRef} id="services-heading" className="mb-2 text-3xl font-bold text-[#fdfdfd] sm:text-4xl lg:text-5xl">
            What I design
          </h2>
          <p className="mb-3 text-sm leading-snug text-[#b8b8b8] sm:text-base">
            Whatever the industry, I make complicated work easy to use.
          </p>
          <a href="#contact" className="font-semibold text-white underline underline-offset-4">Discuss a project</a>
        </div>
        <ul role="list" aria-label="Design and development services" className="absolute inset-0 m-0 list-none p-0" data-motion={state}>
          {services.map(({ title, desktop, mobile, tilt }, index) => (
            <li
              key={title}
              data-keep-round
              className="services-orbit__pill absolute flex items-center justify-center rounded-full border border-[#8582ff] bg-[#3d38f5] px-3 py-2 text-center font-semibold leading-tight text-white sm:px-5 sm:py-3"
              style={{
                "--pill-x": `${desktop[0]}%`,
                "--pill-y": `${desktop[1]}%`,
                "--pill-mobile-x": `${mobile[0]}%`,
                "--pill-mobile-y": `${mobile[1]}%`,
                "--pill-tilt": `${tilt}deg`,
                "--pill-delay": `${index * 34}ms`,
              } as CSSProperties}
            >
              {title}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
