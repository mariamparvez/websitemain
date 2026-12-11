import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: string;
  isArtPage?: boolean;
}

export function SEO({
  title = "Mariam Parvez | Frontend Developer",
  description = "Mariam Parvez is a frontend developer in Chennai, India, with 8+ years of experience building fast, accessible web apps for SaaS, CPaaS, fintech, healthcare and e-commerce products.",
  keywords = "Mariam Parvez, Mariam Parvez UI UX designer, Mariam Parvez Chennai, UI UX designer, UI/UX designer Chennai, UX designer India, product designer, product design lead, graphic designer, web designer, SaaS product designer, CPaaS UX designer, fintech UX designer, healthcare UX designer, e-commerce UX designer, enterprise UX, design systems, Muxion, Desnio Sense, DesnioSense",
  canonicalUrl = "https://mariamparvez.in/",
  ogImage = "https://mariamparvez.in/og-image.png",
  ogType = "website",
  isArtPage = false,
}: SEOProps) {
  const fullTitle = title.includes("Mariam Parvez") ? title : `${title} | Mariam Parvez`;
  
  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content="Mariam Parvez" />
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Language and Location */}
      <meta name="language" content="English" />
      <meta name="geo.region" content="IN-TN" />
      <meta name="geo.placename" content="Chennai" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content="Mariam Parvez — I design and build complex apps that feel easy to use." />
      <meta property="og:site_name" content="Mariam Parvez Portfolio" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:locale:alternate" content="en_IN" />
      <meta property="og:locale:alternate" content="en_PK" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:creator" content="@themariamparvez" />
      <meta name="twitter:site" content="@themariamparvez" />
      
      {/* Additional SEO */}
      <meta name="format-detection" content="telephone=no" />
      <meta name="theme-color" content={isArtPage ? "#3d38f5" : "#121212"} />
      
      {/* Structured Data - Person Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          "@id": "https://mariamparvez.in/#person",
          name: "Mariam Parvez",
          alternateName: ["Mariam", "The M Impact", "themimpact"],
          url: "https://mariamparvez.in",
          image: "https://mariamparvez.in/images/mariam-parvez-ui-ux-designer-chennai.jpg",
          jobTitle: [
            "Frontend Developer",
            "Lead Frontend Developer"
          ],
          description: "Frontend developer in Chennai who builds complex SaaS, CPaaS, fintech, healthcare and e-commerce apps that feel easy to use.",
          knowsAbout: [
            "UI Design",
            "UX Design",
            "User Interface",
            "User Experience",
            "SaaS Product Design",
            "CPaaS",
            "Enterprise UX",
            "Healthcare UX",
            "E-commerce UX",
            "Product Design",
            "Design Systems",
            "Wireframing",
            "Prototyping",
            "Adobe Creative Suite",
            "Figma",
            "HTML",
            "CSS",
            "JavaScript",
            "Fintech UX",
            "Graphic Design",
            "Web Design",
            "Frontend Development"
          ],
          sameAs: [
            "https://www.instagram.com/themimpact/",
            "https://www.brush.bio/themimpact/",
            "https://www.behance.net/themariamparvez",
            "https://dribbble.com/themariamparvez",
            "https://x.com/themariamparvez",
            "https://www.linkedin.com/in/themariamparvez/",
            "https://www.pinterest.co.uk/themariamparvez/",
            "https://medium.com/@themariamparvez",
            "https://github.com/mariamparvez",
            "https://www.desniosense.com/about.html",
            "https://www.muxion.in/about"
          ],
          worksFor: [
            {
              "@type": "Organization",
              "@id": "https://www.muxion.in/#muxion",
              name: "MUXION",
              url: "https://www.muxion.in/"
            },
            {
              "@type": "Organization",
              name: "The M Impact"
            },
            {
              "@type": "Organization",
              "@id": "https://www.desniosense.com/#organization",
              name: "Desnio Sense",
              alternateName: "DesnioSense",
              url: "https://www.desniosense.com/",
              founder: { "@id": "https://mariamparvez.in/#person" }
            }
          ],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Chennai",
            addressRegion: "Tamil Nadu",
            addressCountry: "IN"
          }
        })}
      </script>
      
      {/* Structured Data - Professional Service */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Mariam Parvez Design Services",
          alternateName: "The M Impact",
          image: "https://mariamparvez.in/og-image.png",
          url: "https://mariamparvez.in",
          email: "designwithmariam@gmail.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Chennai",
            addressRegion: "Tamil Nadu",
            addressCountry: "IN"
          },
          priceRange: "$$",
          areaServed: [
            {
              "@type": "Country",
              name: "India"
            },
            {
              "@type": "Place",
              name: "Worldwide"
            }
          ],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Design Services",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "UI/UX Design",
                  description: "Professional User Interface and User Experience design services for web and mobile applications"
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Web Design",
                  description: "Custom website design and development services"
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Graphic Design",
                  description: "Professional graphic design for branding, marketing materials, and digital assets"
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "SaaS Product Design",
                  description: "UX for SaaS platforms: onboarding, dashboards, roles and billing."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "CPaaS Systems UX",
                  description: "Messaging, voice and enterprise platforms made easy to run."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Fintech UX Design",
                  description: "Payments, banking and money tools that feel clear and safe."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Healthcare UX Design",
                  description: "Patient and clinician tools where accuracy and trust come first."
                }
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "E-commerce UX Design",
                  description: "Storefronts and checkouts designed for conversion."
                }
              }
            ]
          }
        })}
      </script>
      
      {/* Structured Data - WebSite */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Mariam Parvez Portfolio",
          alternateName: "The M Impact",
          url: "https://mariamparvez.in",
          description: "Official website of Mariam Parvez, frontend developer in Chennai, India.",
          author: {
            "@type": "Person",
            name: "Mariam Parvez"
          },
          inLanguage: "en-US"
        })}
      </script>

      {/* Structured Data - BreadcrumbList */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://mariamparvez.in"
            },
            ...(isArtPage ? [{
              "@type": "ListItem",
              position: 2,
              name: "Art Gallery",
              item: "https://mariamparvez.in/art"
            }] : [])
          ]
        })}
      </script>
    </Helmet>
  );
}
