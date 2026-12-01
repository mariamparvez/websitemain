// GitHub Pages only serves real files. Give every route its own index.html
// (with its own title, description and canonical URL) so direct visits and
// search engines get a 200 instead of a 404.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const base = readFileSync("dist/index.html", "utf8");
const routes = {
  photos: ["Photos of Mariam Parvez – UI/UX Designer, Chennai", "Official photos of Mariam Parvez, UI/UX designer and product design lead in Chennai, India."],
  csr: ["CSR Policy – Mariam Parvez", "Corporate social responsibility at Mariam Parvez: design education, accessibility and community work."],
  terms: ["Terms & Conditions – Mariam Parvez", "Terms and conditions for using mariamparvez.in."],
  privacy: ["Privacy Policy – Mariam Parvez", "How mariamparvez.in collects and uses your information."],
  disclaimer: ["Disclaimer – Mariam Parvez", "Disclaimer for content on mariamparvez.in."],
  copyright: ["Copyright – Mariam Parvez", "Copyright and intellectual property information for mariamparvez.in."],
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

for (const [slug, [title, desc]] of Object.entries(routes)) {
  const url = `https://mariamparvez.in/${slug}`;
  let html = base
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(desc)}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(title)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(desc)}"`);
  mkdirSync(`dist/${slug}`, { recursive: true });
  writeFileSync(`dist/${slug}/index.html`, html);
}
// Unknown paths still load the app instead of a blank GitHub 404.
writeFileSync("dist/404.html", base);
console.log("prerendered", Object.keys(routes).length, "routes");
