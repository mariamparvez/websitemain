import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { SEO } from "../components/SEO";

import photos from "./portfolio-photos.json";

export function PhotosPage() {
  return (
    <div className="min-h-screen bg-[#121212] text-[#fdfdfd]">
      <SEO
        title="Photos of Mariam Parvez – UI/UX Designer, Chennai"
        description="Official photos of Mariam Parvez, UI/UX designer and product design lead in Chennai, India."
        keywords="Mariam Parvez, Mariam Parvez photos, Mariam Parvez UI/UX designer, Mariam Parvez Chennai"
        canonicalUrl="https://mariamparvez.in/photos"
        ogImage="https://mariamparvez.in/images/mariam-parvez-ui-ux-designer-chennai.jpg"
      />
      <Navigation />
      <main className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold md:text-5xl">Photos of Mariam Parvez</h1>
        <p className="mt-3 max-w-2xl text-[#b8b8b8]">
          Mariam Parvez is a UI/UX designer and product design lead in Chennai, India, who designs and builds complex apps that feel easy to use.{" "}
          <a href="/" className="font-semibold text-[#fdfdfd] underline decoration-[#3d38f5] underline-offset-4">Visit mariamparvez.in</a>
        </p>
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((p) => (
            <li key={p.src}>
              <figure>
                <a href={p.src}>
                  <img src={p.src} alt={p.alt} loading="lazy" className="aspect-square w-full border border-[#fdfdfd]/15 object-cover" />
                </a>
                <figcaption className="mt-2 text-sm text-[#b8b8b8]">{p.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
}
