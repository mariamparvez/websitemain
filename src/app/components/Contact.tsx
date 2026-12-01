import { motion } from "motion/react";
import { Mail, MapPin, Send } from "lucide-react";
import { ParticlesBackground } from "./ParticlesBackground";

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

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1.5fr] lg:items-center lg:gap-12">
          {/* Contact details */}
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-5">
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#3d38f5]"><Mail className="h-5 w-5 text-[#fdfdfd]" /></span>
              <span className="min-w-0">
                <span className="block text-xs text-[#b8b8b8]">Email</span>
                <a href="mailto:designwithmariam@gmail.com" className="break-all text-[13px] font-semibold text-[#fdfdfd] underline sm:text-[15px] decoration-[#3d38f5] underline-offset-4">designwithmariam@gmail.com</a>
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#3d38f5]"><MapPin className="h-5 w-5 text-[#fdfdfd]" /></span>
              <span>
                <span className="block text-xs text-[#b8b8b8]">Location</span>
                <span className="text-[15px] font-semibold text-[#fdfdfd]">Tamil Nadu, India</span>
              </span>
            </li>
          </ul>

          {/* Form */}
          <motion.form
            action="https://formsubmit.co/designwithmariam@gmail.com"
            method="POST"
            className="grid gap-3 rounded-xl border-2 border-[#fdfdfd]/15 bg-[#121212] p-4 sm:grid-cols-2 md:p-5"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <input type="text" name="_honey" style={{ display: "none" }} />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_next" value={window.location.href} />
            <input type="hidden" name="_subject" value="New Contact Form Submission from Portfolio!" />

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
              <textarea name="message" rows={3} className={`${field} resize-none`} placeholder="Tell me about your project..." required />
            </label>
            <div className="sm:col-span-2 flex justify-end">
              <button type="submit" className="inline-flex items-center gap-2 rounded bg-[#3d38f5] px-5 py-2.5 text-sm font-bold text-[#fdfdfd] transition-[background-color,scale] duration-150 hover:bg-[#3d38f5]/85 active:scale-[0.96]">
                Send Message <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
