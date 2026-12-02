// GitHub Pages only serves real files. Give every route its own index.html
// (with its own title, description and canonical URL) so direct visits and
// search engines get a 200 instead of a 404.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const base = readFileSync("dist/index.html", "utf8");
const site = JSON.parse(readFileSync(".figma/make/site.json", "utf8"));
const photos = JSON.parse(readFileSync("src/app/pages/portfolio-photos.json", "utf8"));
const routes = {
  photos: ["Photos of Mariam Parvez – UI/UX Designer, Chennai", "Official photos of Mariam Parvez, UI/UX designer and product design lead in Chennai, India."],
  art: ["Art Gallery - Mariam Parvez | Original Paintings & Artwork", "Explore Mariam Parvez's original paintings, watercolor, mandala and sketches."],
  csr: ["CSR Policy – Mariam Parvez", "Corporate social responsibility at Mariam Parvez: design education, accessibility and community work."],
  terms: ["Terms & Conditions – Mariam Parvez", "Terms and conditions for using mariamparvez.in."],
  privacy: ["Privacy Policy – Mariam Parvez", "How mariamparvez.in collects and uses your information."],
  disclaimer: ["Disclaimer – Mariam Parvez", "Disclaimer for content on mariamparvez.in."],
  copyright: ["Copyright – Mariam Parvez", "Copyright and intellectual property information for mariamparvez.in."],
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const profileMarkup = /<script type="application\/ld\+json">[\s\S]*?<\/script>/;
const [portrait] = photos;
const image = ({ src, alt }) => `<img src="${esc(src)}" alt="${esc(alt)}" width="360" style="max-width:100%;height:auto">`;

function withContent(html, title, description, body) {
  const root = '<div id="root"></div>';
  if (!html.includes(root)) throw new Error("Missing portfolio mount point in built HTML");
  return html.replace(root, () => `<div id="root"><main style="max-width:72rem;margin:auto;padding:2rem">
    <h1>${esc(title)}</h1>
    <p>${esc(description)}</p>
    ${body}
  </main></div>`);
}

function managedMetadata(html) {
  // Let Helmet replace the initial values when the visitor switches pages.
  return html.replace(
    /<(?:link rel="canonical"|meta (?:name="(?:description|robots|twitter:(?:card|image))"|property="og:(?:type|url|title|description|image|image:alt|site_name)"))[^>]*>/g,
    (tag) => tag.replace(/^<(link|meta) /, '<$1 data-rh="true" '),
  );
}

// React replaces the initial HTML when it mounts.
writeFileSync("dist/index.html", managedMetadata(withContent(base, site.title, site.description,
  `${image(portrait)}<p><a href="/photos">View photos of Mariam Parvez</a></p>`)));

for (const [slug, [title, desc]] of Object.entries(routes)) {
  const url = `https://mariamparvez.in/${slug}`;
  let html = base
    .replace(profileMarkup, "")
    .replace(/<title>[^<]*<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*"/, `$1${esc(desc)}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${esc(title)}"`)
    .replace(/(<meta property="og:description" content=")[^"]*"/, `$1${esc(desc)}"`);
  if (slug === "photos") {
    const gallery = photos.map((photo) =>
      `<figure><a href="${esc(photo.src)}">${image(photo)}</a><figcaption>${esc(photo.caption)}</figcaption></figure>`
    ).join("\n    ");
    html = withContent(html, "Photos of Mariam Parvez", desc, `<p><a href="/">Visit the portfolio</a></p>${gallery}`)
      .replace(/\s*<meta property="og:image:(width|height|alt)"[^>]*>/g, "")
      .replace(/(<meta property="og:image" content=")[^"]*"/, `$1https://mariamparvez.in${portrait.src}"`)
      .replace(/(<meta name="twitter:image" content=")[^"]*"/, `$1https://mariamparvez.in${portrait.src}"`);
  }
  mkdirSync(`dist/${slug}`, { recursive: true });
  writeFileSync(`dist/${slug}/index.html`, managedMetadata(html));
}
// Unknown paths still load the app instead of a blank GitHub 404.
writeFileSync("dist/404.html", base
  .replace(profileMarkup, "")
  .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex">'));
console.log("prerendered", Object.keys(routes).length, "routes");
