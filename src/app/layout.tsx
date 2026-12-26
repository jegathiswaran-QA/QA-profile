import type { Metadata, Viewport } from "next";
import { BASE_PATH, PROFILE, SITE_URL } from "@/data/portfolio";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: `${PROFILE.name} | QA Engineer Portfolio`,
  description:
    "Official portfolio of Jegathiswaran (Jegathiswaran U), QA Engineer in Coimbatore with 3+ years of experience across Android, iOS, Web, Flutter, and AI-assisted test automation.",
  authors: [{ name: PROFILE.name }],
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: `${BASE_PATH}/icon.svg`,
  },
  openGraph: {
    type: "website",
    siteName: `${PROFILE.name} — ${PROFILE.role}`,
    title: `${PROFILE.name} | QA Engineer Portfolio`,
    description:
      "Official portfolio of Jegathiswaran (Jegathiswaran U), QA Engineer with 3+ years of experience across Android, iOS, Web, Flutter, and AI-assisted automation.",
    url: SITE_URL,
    images: [
      {
        url: `${SITE_URL}profile.jpg`,
        alt: `${PROFILE.name} – ${PROFILE.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} | QA Engineer Portfolio`,
    description:
      "Official portfolio of Jegathiswaran (Jegathiswaran U), QA Engineer across Android, iOS, Web, Flutter, and AI-assisted automation.",
    images: [`${SITE_URL}profile.jpg`],
  },
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: SITE_URL,
  mainEntity: {
    "@type": "Person",
    name: PROFILE.name,
    alternateName: PROFILE.shortName,
    jobTitle: PROFILE.role,
    description:
      "QA Engineer with 3+ years of experience across Android, iOS, Web, and Flutter applications, using AI-assisted automation and custom QA tools.",
    worksFor: {
      "@type": "Organization",
      name: "Webnox Technologies Pvt Ltd",
    },
    url: SITE_URL,
    image: `${SITE_URL}profile.jpg`,
    email: `mailto:${PROFILE.email}`,
    telephone: "+91-73589-21423",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "KG College of Arts and Science, Coimbatore",
    },
    sameAs: [PROFILE.linkedin, PROFILE.github],
    knowsAbout: [
      "Software Quality Assurance",
      "Manual Testing",
      "Android Testing",
      "iOS Testing",
      "Web Testing",
      "Flutter Testing",
      "AI-Assisted Test Automation",
    ],
    award:
      "Certificate of Appreciation — Good Attention to Detail in QA (Webnox Technologies Pvt Ltd)",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&family=Space+Grotesk:wght@600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
      </head>
      <body className="light">
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.theme==="dark")document.body.classList.remove("light");}catch(e){}`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
