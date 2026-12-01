import { motion, useScroll, useTransform } from "motion/react";
import { Layers, RadioTower, HeartPulse, ShoppingBag, Landmark, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Link } from "react-router";
import parallaxBg from 'figma:asset/089d4811ef31488112e1cf08c729f30084a51a92.png';
import { ParticlesBackground } from "./ParticlesBackground";

const services: { icon: typeof Layers; title: string; description: string; link: string; linkText: string; isRoute?: boolean }[] = [
  {
    icon: Layers,
    title: "SaaS Products",
    description: "Onboarding, dashboards, roles and billing that stay clear as the product grows.",
    link: "#contact",
    linkText: "Discuss a project"
  },
  {
    icon: RadioTower,
    title: "CPaaS & Complex Systems",
    description: "Messaging, voice and enterprise platforms where dense workflows become easy to run.",
    link: "#contact",
    linkText: "Discuss a project"
  },
  {
    icon: Landmark,
    title: "Fintech",
    description: "Payments, banking and money tools where numbers stay clear and every action feels safe.",
    link: "#contact",
    linkText: "Discuss a project"
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    description: "Patient and clinician tools where accuracy, accessibility and trust come first.",
    link: "#contact",
    linkText: "Discuss a project"
  },
  {
    icon: ShoppingBag,
    title: "E-commerce",
    description: "Storefronts and checkouts designed for conversion, from first visit to repeat purchase.",
    link: "#contact",
    linkText: "Discuss a project"
  }
];

export function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Parallax scroll effect
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
    layoutEffect: false
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.5, 0.8, 1], [0.2, 0.6, 0.8, 0.6, 0.2]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 1.2]);

  return (
    <section ref={sectionRef} id="services" className="relative pt-10 pb-10 overflow-hidden bg-[#121212] border-t-2 border-[#fdfdfd]/15" style={{ position: 'relative' }}>
      <ParticlesBackground />
      <div className="relative z-10 max-w-7xl mx-auto mb-0 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 text-[#fdfdfd]">
            What I design
          </h2>
          <p className="text-[#b8b8b8] text-base md:text-lg max-w-2xl mx-auto">
            Whatever the industry, I make complicated work easy to use.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5 pb-0 mb-0">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group relative"
              >
                <div className="relative bg-[#121212] border-2 border-[#fdfdfd]/15 rounded-2xl p-5 h-full overflow-hidden transition-all duration-300 hover:border-[#3d38f5] hover:scale-105 flex flex-col">
                  {/* Large Background Icon */}
                  <div className="absolute -right-6 -bottom-6 opacity-5 pointer-events-none">
                    <Icon className="w-40 h-40 lg:w-48 lg:h-48 text-[#9a96ff]" />
                  </div>

                  {/* Content */}
                  <h3 className="relative text-lg lg:text-xl font-bold mb-2 text-[#fdfdfd]">
                    {service.title}
                  </h3>
                  <p className="relative text-[#d6d6d6] text-sm mb-4 leading-snug flex-grow">
                    {service.description}
                  </p>

                  {/* Link */}
                  {service.isRoute ? (
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="mt-auto flex justify-end"
                    >
                      <Link
                        to={service.link}
                        className="relative inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#3d38f5] text-[#fdfdfd] rounded-full font-bold hover:bg-[#2d28d5] transition-all group/btn text-xs"
                      >
                        {service.linkText}
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </motion.div>
                  ) : (
                    <motion.div
                      className="mt-auto flex justify-end"
                    >
                      <motion.a
                        href={service.link}
                        target={service.link.startsWith("#") ? undefined : "_blank"}
                        rel={service.link.startsWith("#") ? undefined : "noopener noreferrer"}
                        className="relative inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#3d38f5] text-[#fdfdfd] rounded-full font-bold hover:bg-[#2d28d5] transition-all group/btn text-xs"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {service.linkText}
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </motion.a>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}