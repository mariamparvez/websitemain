import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import artBg from "../../imports/art-bg.jpg";

// Paint-drip edge: opaque on top, drippy bottom, clear below. Sliding it down "pours" the layer in.
const POUR_MASK = "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%270%200%20100%20200%27%20preserveAspectRatio%3D%27none%27%3E%3Cpath%20d%3D%27M0%200H100V98L99.8%2098C99.6%20111.0%2099.6%20119.6%2097.9%20119.6C96.1%20119.6%2096.1%20111.0%2095.9%2098L95.5%2098C95.3%20106.9%2095.4%20112.8%2094.1%20112.8C92.7%20112.8%2092.8%20106.9%2092.6%2098L92.2%2098C92.0%20102.1%2092.1%20104.9%2090.8%20104.9C89.5%20104.9%2089.6%20102.1%2089.4%2098L89.0%2098C88.8%20102.9%2088.7%20106.2%2086.8%20106.2C84.9%20106.2%2084.8%20102.9%2084.6%2098Q82.1%20101.5%2079.8%2098Q77.8%20104.8%2075.9%2098L75.7%2098C75.5%20115.7%2075.3%20127.4%2073.2%20127.4C71.1%20127.4%2070.9%20115.7%2070.7%2098Q69.0%20102.2%2067.4%2098L67.2%2098C67.0%20106.0%2067.0%20111.4%2065.6%20111.4C64.1%20111.4%2064.2%20106.0%2064.0%2098L63.6%2098C63.4%20110.0%2063.2%20118.0%2060.7%20118.0C58.1%20118.0%2057.9%20110.0%2057.7%2098L57.3%2098C57.1%20109.5%2057.0%20117.1%2054.7%20117.1C52.5%20117.1%2052.4%20109.5%2052.2%2098L51.8%2098C51.6%20104.6%2051.6%20108.9%2050.3%20108.9C49.0%20108.9%2049.1%20104.6%2048.9%2098L48.5%2098C48.3%20106.1%2048.1%20111.5%2045.9%20111.5C43.6%20111.5%2043.4%20106.1%2043.2%2098L42.8%2098C42.6%20105.9%2042.5%20111.2%2040.3%20111.2C38.2%20111.2%2038.1%20105.9%2037.9%2098Q34.6%20102.0%2031.5%2098L31.3%2098C31.1%20114.2%2030.9%20125.0%2028.8%20125.0C26.7%20125.0%2026.6%20114.2%2026.4%2098L26.0%2098C25.8%20115.7%2025.6%20127.5%2023.2%20127.5C20.8%20127.5%2020.7%20115.7%2020.5%2098L20.1%2098C19.9%20112.5%2019.9%20122.2%2018.5%20122.2C17.1%20122.2%2017.2%20112.5%2017.0%2098L16.6%2098C16.4%20102.2%2016.4%20104.9%2015.0%20104.9C13.5%20104.9%2013.6%20102.2%2013.4%2098Q10.3%20103.3%207.5%2098L7.3%2098C7.1%20111.6%206.9%20120.7%204.3%20120.7C1.7%20120.7%201.4%20111.6%201.2%2098Q0.5%20102.8%200.0%2098V0Z%27%20fill%3D%27white%27/%3E%3C/svg%3E\")";

export function ArtCallout() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Parallax effect
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
    layoutEffect: false
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  // Pour: paint runs down as the section scrolls up to the middle of the screen
  const pour = useScroll({ target: sectionRef, offset: ["start end", "center center"] }).scrollYProgress;
  const paintPos = useTransform(pour, [0, 0.85], ["0% 100%", "0% 0%"]);
  const imagePos = useTransform(pour, [0.15, 1], ["0% 100%", "0% 0%"]);
  const maskBase = { maskImage: POUR_MASK, WebkitMaskImage: POUR_MASK, maskSize: "100% 220%", WebkitMaskSize: "100% 220%", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat" } as const;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#121212] py-16 md:py-24"
      style={{ position: 'relative' }}
    >
      {/* Blue paint runs first, the painting pours in right behind it */}
      <motion.div aria-hidden className="absolute inset-0 bg-[#3d38f5]" style={{ ...maskBase, maskPosition: paintPos, WebkitMaskPosition: paintPos }} />
      <motion.div aria-hidden className="absolute inset-0" style={{ ...maskBase, maskPosition: imagePos, WebkitMaskPosition: imagePos }}>
      <motion.div
        className="absolute inset-x-0 -top-[35%] bottom-0"
        style={{
          y,
          backgroundImage: `url(${artBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />
      <div className="absolute inset-0 bg-[#121212]/75" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start">
          {/* Content - LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex-1 text-left"
          >
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 text-[#fdfdfd] leading-tight">
              I also paint, sculpt and sketch!
            </h2>

            <p className="text-[#fdfdfd]/90 text-base md:text-lg leading-relaxed max-w-2xl">
              Check out my Art Pieces on my art gallery. I create{" "}
              <span className="font-semibold text-[#fdfdfd]">Acrylic Painting</span>,{" "}
              <span className="font-semibold text-[#fdfdfd]">Watercolor Painting</span>,{" "}
              <span className="font-semibold text-[#fdfdfd]">Russian Sculpture Art</span>,{" "}
              <span className="font-semibold text-[#fdfdfd]">Sketching</span>, and{" "}
              <span className="font-semibold text-[#fdfdfd]">Mandala Art</span>
            </p>
            <motion.a
              href="https://instagram.com/themimpact"
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="group mt-5 inline-flex items-center gap-2 text-[#fdfdfd] font-semibold hover:text-[#3d38f5] transition-colors"
            >
              <span>Ready for Art?</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
