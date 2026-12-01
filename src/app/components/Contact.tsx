import { motion } from "motion/react";
import { BUTTON, BUTTON_ICON } from "./button";
import { Mail, MapPin, Send } from "lucide-react";
import { ParticlesBackground } from "./ParticlesBackground";
import stagePhoto from "../../imports/hero/mariam-stage.webp";

export function Contact() {
  const field = "w-full rounded-lg border-2 border-[#fdfdfd]/15 bg-[#121212] px-4 py-2.5 text-[#fdfdfd] transition-colors focus:border-[#3d38f5] focus:outline-none";
  return (
    <section id="contact" className="relative overflow-hidden border-t-2 border-[#fdfdfd]/15 bg-[#1b1b1b] py-8 md:py-10">
      <ParticlesBackground />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="mb-5 text-center md:mb-8">
          <h2 className="mb-2 text-3xl font-bold text-[#fdfdfd] md:text-4xl lg:text-5xl">
            Let&apos;s <span className="text-[#3d38f5]">Connect</span>
          </h2>
          <p className="mx-auto max-w-2xl text-base text-[#b8b8b8]">Have a project in mind? Let&apos;s work together to bring your ideas to life.</p>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-stretch lg:gap-14">
          {/* Form, with contact details at the top */}
          <motion.form
            action="https://formsubmit.co/designwithmariam@gmail.com"
            method="POST"
            className="grid gap-2.5 rounded-xl border-2 border-[#fdfdfd]/15 bg-[#121212] p-4 sm:grid-cols-2 sm:gap-3 md:p-6"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <input type="text" name="_honey" style={{ display: "none" }} />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_next" value={window.location.href} />
            <input type="hidden" name="_subject" value="New Contact Form Submission from Portfolio!" />

            <ul className="mb-1 grid grid-cols-1 gap-2 border-b border-[#fdfdfd]/10 pb-3 sm:col-span-2 sm:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] sm:gap-3 sm:pb-4">
              <li className="flex min-w-0 items-center gap-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#3d38f5]"><Mail className="h-4 w-4 text-[#fdfdfd]" /></span>
                <span className="min-w-0">
                  <span className="block text-xs text-[#b8b8b8]">Email</span>
                  <a href="mailto:designwithmariam@gmail.com" className="block whitespace-nowrap text-[15px] font-semibold text-[#fdfdfd] underline decoration-[#3d38f5] underline-offset-4">designwithmariam@gmail.com</a>
                </span>
              </li>
              <li className="flex min-w-0 items-center gap-2.5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#3d38f5]"><MapPin className="h-4 w-4 text-[#fdfdfd]" /></span>
                <span className="min-w-0">
                  <span className="block text-xs text-[#b8b8b8]">Location</span>
                  <span className="block whitespace-nowrap text-[15px] font-semibold text-[#fdfdfd]">Tamil Nadu, India</span>
                </span>
              </li>
            </ul>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-[#fdfdfd]">Name</span>
              <input type="text" name="name" className={field} placeholder="Your name" autoComplete="name" required />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-[#fdfdfd]">Email</span>
              <input type="email" name="email" className={field} placeholder="your@email.com" autoComplete="email" required />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1.5 block text-sm font-medium text-[#fdfdfd]">Message</span>
              <textarea name="message" rows={3} className={`${field} h-[72px] resize-none sm:h-auto`} placeholder="Tell me about your project..." required />
            </label>
            <div className="flex justify-end sm:col-span-2">
              <button type="submit" className={BUTTON}>
                Send Message <Send className={BUTTON_ICON} />
              </button>
            </div>
          </motion.form>

          {/* Photo in an offset frame (same square motif as the hero) */}
          <motion.figure
            className="relative mr-4 hidden w-full max-w-[400px] justify-self-end lg:block"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span aria-hidden className="absolute inset-0 translate-x-4 translate-y-4 bg-[#3d38f5]" />
            <span aria-hidden className="absolute -left-4 -top-4 h-14 w-14 border-2 border-[#fdfdfd]/60" />
            <img src={stagePhoto} alt="Mariam Parvez speaking at an event" loading="lazy" className="absolute inset-0 h-full w-full border-2 border-[#fdfdfd] object-cover object-[50%_20%]" />
            <span aria-hidden className="absolute -bottom-8 -right-4 h-4 w-4 bg-[#fdfdfd]" />
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
