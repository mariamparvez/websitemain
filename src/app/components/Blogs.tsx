import { motion } from "motion/react";
import { BUTTON, BUTTON_ICON } from "./button";
import { ArrowRight } from "lucide-react";
import blogHeroImg from "../../imports/1-3.jpg";

import blog2Img from "figma:asset/8295654486b1ab4e4e84e9b32063d37890ee3303.png";
import blog3Img from "figma:asset/5310a1d936833a9c8391005bd7219b7b7b79a6d7.png";

const posts = [
  {
    tag: "Colour theory",
    title: "Why Color is Important in Graphic Design and Fashion Design",
    excerpt: "How colour shapes emotions and decisions, and how the right palette brings meaning to your work.",
    image: blogHeroImg,
    alt: "Colour in design",
    href: "https://themariamparvez.medium.com/why-color-is-important-in-graphic-design-and-fashion-design-03096dfe57f9",
  },
  {
    tag: "Rebranding",
    title: "The Ice Cream Project",
    excerpt: "A gist of my Behance case study on an ice cream brand makeover.",
    image: blog2Img,
    alt: "Ice Cream Project",
    href: "https://themariamparvez.medium.com/most-wanted-the-ice-cream-project-adb3c1431972",
  },
  {
    tag: "UX Design",
    title: "Simplicity is the Soul of Efficiency",
    excerpt: "Exploring the power of minimalism in user experience design.",
    image: blog3Img,
    alt: "Simplicity in UX",
    href: "https://medium.com/@themariamparvez",
  },
];

export function Blogs() {
  return (
    <section id="blogs" className="relative overflow-hidden border-t-2 border-[#fdfdfd]/15 bg-[#121212] py-8 md:py-10">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-5 text-center md:mb-8">
          <h2 className="mb-2 text-3xl font-bold text-[#fdfdfd] md:mb-3 md:text-4xl">Blogs &amp; Articles</h2>
          <p className="mx-auto max-w-2xl text-base text-[#b8b8b8]">Thoughts on design, creativity, and the process</p>
        </motion.div>

        <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 scrollbar-hide sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {posts.map((post, i) => {
            const featured = i === 0;
            return (
            <motion.a
              key={post.title}
              href={post.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`group relative flex w-[82%] shrink-0 snap-start flex-col overflow-hidden rounded-lg border transition-colors duration-200 hover:border-[#3d38f5] md:w-auto ${
                featured ? "border-[#fdfdfd]/15 bg-[#121212] md:col-span-2 md:h-[260px] md:border-transparent md:bg-white" : "border-[#fdfdfd]/15 bg-[#121212] md:flex-row"
              }`}
            >
              {featured ? (
                <>
                  {/* Phone: image on top. Tablet/desktop: image pinned left on white, text over the white area */}
                  <div className="h-36 shrink-0 overflow-hidden md:absolute md:inset-y-0 md:-left-24 md:aspect-[1080/607] md:h-full md:w-auto lg:left-0">
                    <img src={post.image} alt={post.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="relative flex flex-1 flex-col justify-center p-4 md:ml-auto md:w-[46%] md:flex-none md:py-8 md:pl-0 md:pr-8 lg:pr-10">
                    <h3 className="mb-2 text-lg font-bold leading-snug text-[#fdfdfd] md:text-2xl md:text-[#121212] lg:text-3xl">{post.title}</h3>
                    <p className="mb-3 line-clamp-2 text-[#b8b8b8] md:text-[#4c4c4c]">{post.excerpt}</p>
                    <span className="inline-flex items-center text-sm font-semibold text-[#fdfdfd] md:text-[#121212]">
                      Continue reading
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="h-36 shrink-0 overflow-hidden md:h-auto md:min-h-32 md:w-[38%] md:self-stretch">
                    <img src={post.image} alt={post.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col justify-center p-4 md:px-5 md:py-3">
                    <h3 className="mb-1.5 text-lg font-bold leading-snug text-[#fdfdfd] md:text-xl">{post.title}</h3>
                    <p className="mb-2 line-clamp-2 flex-1 text-[#b8b8b8] md:flex-none">{post.excerpt}</p>
                    <span className="inline-flex items-center text-sm font-semibold text-[#fdfdfd]">
                      Continue reading
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </>
              )}
            </motion.a>
            );
          })}
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="mt-6 text-center md:mt-10">
          <a href="https://medium.com/@themariamparvez" target="_blank" rel="noopener noreferrer" className={BUTTON}>
            View All Articles <ArrowRight className={BUTTON_ICON} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
