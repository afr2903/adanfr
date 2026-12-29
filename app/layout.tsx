import type React from "react"
import type { Metadata } from "next"
import { Figtree, DM_Sans } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ClientPathAware from "@/app/path-aware"
import { Analytics } from "@vercel/analytics/next"

const figtree = Figtree({
  weight: ["300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-figtree",
})

const dmSans = DM_Sans({
  weight: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-dm-sans",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://adanfr.com"),
  title: {
    default: "Adán Flores Ramírez | Engineering at Physical Intelligence (π)",
    template: "%s | Adán Flores Ramírez",
  },
  description:
    "Adán Flores Ramírez (Adán Flores) is on the Engineering team (Member of Technical Staff) at Physical Intelligence (π) in the San Francisco Bay Area, working on robot reliability, hardware-software integration, and general-purpose robotics (π₁).",
  keywords: [
    "Adán Flores Ramírez",
    "Adán Flores",
    "Adan Flores",
    "Adan Flores Ramirez",
    "Adán Flores-Ramírez",
    "Physical Intelligence",
    "π",
    "π₁",
    "pi1",
    "Roboticist",
    "Robot Reliability",
    "Robot Learning",
    "General-Purpose Robotics",
    "Tecnológico de Monterrey",
    "RoBorregos",
    "San Luis Potosí",
  ],
  authors: [{ name: "Adán Flores Ramírez", url: "https://adanfr.com" }],
  creator: "Adán Flores Ramírez",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://adanfr.com",
    siteName: "Adán Flores Ramírez",
    title: "Adán Flores Ramírez | Engineering at Physical Intelligence (π)",
    description:
      "Member of Technical Staff (Engineering) at Physical Intelligence (π). Robot reliability, hardware & software integration, and π₁.",
    firstName: "Adán",
    lastName: "Flores Ramírez",
    username: "adanfr",
    images: [
      {
        url: "/images/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: "Adán Flores Ramírez — Engineering at Physical Intelligence (π)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adán Flores Ramírez | Engineering at Physical Intelligence (π)",
    description:
      "Member of Technical Staff (Engineering) at Physical Intelligence (π). Robot reliability, hardware & software integration, and π₁.",
    creator: "@adanfloresMX",
    images: ["/images/og-preview.jpg"],
  },
}

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://adanfr.com/#website",
      url: "https://adanfr.com",
      name: "Adán Flores Ramírez",
      description:
        "Portfolio and public profile of Adán Flores Ramírez, Member of Technical Staff (Engineering) at Physical Intelligence (π).",
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": "https://adanfr.com/#profilepage",
      url: "https://adanfr.com",
      name: "Adán Flores Ramírez | Engineering at Physical Intelligence (π)",
      isPartOf: { "@id": "https://adanfr.com/#website" },
      mainEntity: { "@id": "https://adanfr.com/#person" },
      dateModified: "2026-12-29",
    },
    {
      "@type": "Person",
      "@id": "https://adanfr.com/#person",
      name: "Adán Flores Ramírez",
      alternateName: [
        "Adán Flores",
        "Adan Flores",
        "Adan Flores Ramirez",
        "Adán Flores-Ramírez",
        "adanfr",
      ],
      url: "https://adanfr.com",
      image: "https://adanfr.com/images/headshot.jpg",
      jobTitle: "Member of Technical Staff (Engineering)",
      description:
        "Roboticist from San Luis Potosí, México working on robot reliability, hardware and software integration, and learned policy performance at Physical Intelligence (π). Contributor to π₁ and featured on camera as Adán (Member of Technical Staff) presenting the autonomous wire harness assembly demonstration in the π₁ launch film.",
      worksFor: {
        "@type": "Organization",
        name: "Physical Intelligence",
        alternateName: ["π", "Pi"],
        url: "https://www.pi.website/",
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Tecnológico de Monterrey (ITESM)",
          url: "https://tec.mx/",
        },
      ],
      homeLocation: {
        "@type": "Place",
        name: "San Francisco Bay Area",
      },
      birthPlace: {
        "@type": "Place",
        name: "San Luis Potosí, México",
      },
      knowsAbout: [
        "Robotics",
        "Robot Learning",
        "Robot Reliability",
        "General-Purpose Robotics",
        "Physical Intelligence",
        "π₁",
        "Mechatronics",
        "Service Robotics",
        "RoboCup@Home",
      ],
      sameAs: [
        "https://www.linkedin.com/in/adanfr/",
        "https://github.com/afr2903",
        "https://x.com/adanfloresMX",
        "https://scholar.google.com/citations?user=XjUs1owAAAAJ&hl=en",
        "https://www.pi.website/blog/pi1",
      ],
    },
    {
      "@type": "ScholarlyArticle",
      "@id": "https://adanfr.com/#pi1",
      name: "π₁: Expanding the Horizon of Physical Autonomy",
      url: "https://www.pi.website/blog/pi1",
      sameAs: "https://www.pi.website/download/pi1.pdf",
      datePublished: "2026-12-16",
      publisher: {
        "@type": "Organization",
        name: "Physical Intelligence",
        url: "https://www.pi.website/",
      },
      contributor: { "@id": "https://adanfr.com/#person" },
    },
    {
      "@type": "VideoObject",
      "@id": "https://adanfr.com/#pi1-launch-film",
      name: "π₁: Expanding the Horizon of Physical Autonomy — Launch Film",
      description:
        "Physical Intelligence launch film for π₁ featuring Adán Flores Ramírez (credited on screen as Adán, Member of Technical Staff) presenting the autonomous wire harness assembly demonstration.",
      url: "https://www.youtube.com/watch?v=4-RioE5w_tM",
      embedUrl: "https://www.youtube.com/embed/4-RioE5w_tM",
      thumbnailUrl: "https://adanfr.com/images/projects/pi1-oven.jpg",
      uploadDate: "2026-12-16",
      publisher: {
        "@type": "Organization",
        name: "Physical Intelligence",
        url: "https://www.pi.website/",
      },
      actor: { "@id": "https://adanfr.com/#person" },
    },
    {
      "@type": "ScholarlyArticle",
      "@id": "https://adanfr.com/#micai2025",
      name: "Taming the LLM: Reliable Task Planning for Robotics using Parsing and Grounding",
      url: "https://link.springer.com/chapter/10.1007/978-3-032-09037-9_24",
      datePublished: "2025-11",
      author: { "@id": "https://adanfr.com/#person" },
      award: "Second-Best Student Paper Award, MICAI 2025",
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* Favicon and icons */}
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={`${figtree.variable} ${dmSans.variable} bg-[#1f1f1f] text-white`}>
        <ClientPathAware>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ClientPathAware>
        <Analytics />
      </body>
    </html>
  )
}
