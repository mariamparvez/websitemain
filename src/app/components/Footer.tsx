import { motion } from "motion/react";
import { Dribbble, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/themariamparvez/", icon: <Linkedin /> },
  { label: "Behance", href: "https://www.behance.net/themariamparvez", icon: <span className="text-[10px] font-black leading-none">Bē</span> },
  { label: "Dribbble", href: "https://dribbble.com/themariamparvez", icon: <Dribbble /> },
  { label: "Instagram", href: "https://www.instagram.com/themimpact/", icon: <Instagram /> },
  { label: "Medium", href: "https://medium.com/@themariamparvez", icon: <span className="text-[10px] font-black leading-none">M</span> },
];

const legal = [
  ["Terms & Conditions", "/terms"],
  ["Privacy Policy", "/privacy"],
  ["Disclaimer", "/disclaimer"],
  ["Copyright", "/copyright"],
  ["CSR Policy", "/csr"],
] as const;

const photos = [
  { src: "/images/mariam-parvez-ui-ux-designer-chennai.jpg", alt: "Mariam Parvez, UI/UX designer in Chennai" },
  { src: "/images/mariam-parvez-speaking-at-design-event.jpg", alt: "Mariam Parvez speaking at a design event" },
  { src: "/images/mariam-parvez-product-design-lead.jpg", alt: "Mariam Parvez, product design lead" },
  { src: "/images/mariam-parvez-designer-with-paintbrushes.jpg", alt: "Mariam Parvez, designer, with paintbrushes" },
  { src: "/images/mariam-parvez-portrait.jpg", alt: "Portrait of Mariam Parvez" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-[#fdfdfd]/15 bg-[#1b1b1b] py-8">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="text-center">
          <ul aria-label="Photos of Mariam Parvez" className="mx-auto mb-5 flex w-fit gap-1">
            {photos.map((p) => (
              <li key={p.src}>
                <img src={p.src} alt={p.alt} width={56} height={56} loading="lazy" className="h-12 w-12 object-cover sm:h-14 sm:w-14" />
              </li>
            ))}
          </ul>
          <h3 className="mb-2 text-2xl font-bold text-[#fdfdfd] md:text-3xl">Mariam Parvez</h3>
          <p className="mx-auto max-w-3xl text-sm font-medium text-[#b8b8b8]">UI/UX Design Lead for SaaS, CPaaS, Fintech, Healthcare & E-commerce products</p>
          <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#b8b8b8]">
            <span>© {currentYear} Mariam Parvez</span>
          </div>

          <nav aria-label="Social links" className="mt-5 flex justify-center gap-2">
            {socials.map((social) => (
  <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} title={social.label} className="grid h-7 w-7 place-items-center  border border-[#fdfdfd]/20 text-[#fdfdfd] transition-colors duration-150 hover:border-[#3d38f5] hover:bg-[#3d38f5]">
                <span className="[&>svg]:h-3.5 [&>svg]:w-3.5">{social.icon}</span>
              </a>
            ))}
          </nav>

          <nav aria-label="Legal links" className="mx-auto mt-4 flex max-w-xl flex-wrap justify-center gap-x-3 gap-y-2 text-[8px] font-medium leading-none text-[#8f8f8f] sm:text-[9px]">
            {legal.map(([label, to]) => <Link key={to} to={to} className="transition-colors hover:text-[#fdfdfd]">{label}</Link>)}
          </nav>
        </motion.div>
      </div>
    </footer>
  );
}
