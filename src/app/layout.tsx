import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/layout/SiteChrome";
import JsonLd from "@/components/seo/JsonLd";
import {
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  SITE_LOGO,
  SITE_NAME,
  SITE_URL,
  canonicalUrl,
} from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DevSparks | Web, App & Software Development Company",
    template: "%s | DevSparks",
  },
  description:
    "DevSparks is a web, mobile app, and custom software development studio in India serving global clients with React, Next.js, MERN, Node.js, Laravel, and AI solutions.",
  keywords: [
    "Website Development Company",
    "Web Development Services",
    "Custom Website Development",
    "Software Development Company",
    "Web Application Development",
    "Mobile App Development Services",
    "React.js Development",
    "Next.js Development",
    "MERN Stack Development",
    "Laravel Development",
    "Website Development Company India",
    "Custom Software Development India",
    "React and Next.js Development Agency",
    "Freelance Web Developer",
  ],
  authors: [{ name: "DevSparks", url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: canonicalUrl("/"),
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
    title: "DevSparks | Web, App & Software Development Company",
    description:
      "We turn ambitious ideas into fast websites, mobile apps, and custom software using React, Next.js, Node.js, MERN, and AI.",
    url: canonicalUrl("/"),
    siteName: SITE_NAME,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: SITE_LOGO,
        width: 1024,
        height: 1024,
        alt: "DevSparks — Web, App & Software Development Company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DevSparks | Web, App & Software Development Company",
    description:
      "Custom website development, mobile apps, and full-stack software solutions for startups and businesses in India and worldwide.",
    images: [SITE_LOGO],
  },
};

export const viewport: Viewport = {
  themeColor: "#080b16",
  width: "device-width",
  initialScale: 1,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: SITE_LOGO,
  email: CONTACT_EMAIL,
  sameAs: [INSTAGRAM_URL],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: "en",
};

const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: SITE_NAME,
  url: SITE_URL,
  image: SITE_LOGO,
  email: CONTACT_EMAIL,
  description:
    "Web development, mobile app development, AI automation, and custom software development agency serving India and international clients.",
  areaServed: ["India", "Worldwide"],
  sameAs: [INSTAGRAM_URL],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID?.trim();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${dmSans.variable} scroll-smooth`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.getItem('devsparks-theme') === 'light') {
                  document.documentElement.classList.add('light');
                }
              } catch (_) {}
            `,
          }}
        />
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        <JsonLd data={professionalServiceSchema} />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)] antialiased selection:bg-[#53f5dc] selection:text-[#080b16] transition-colors duration-300">
        {gaId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaId}');`}
            </Script>
          </>
        )}
        <div className="topline-glow w-full shrink-0" />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
