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
    "Sanjeet Kumar",
    "Sanjeet Kumar DevSparks",
  ],
  authors: [
    { name: "Sanjeet Kumar", url: `${SITE_URL}/about/` },
    { name: "DevSparks", url: SITE_URL },
  ],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: canonicalUrl("/"),
  },
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }
    : undefined,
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
  founder: {
    "@type": "Person",
    name: "Sanjeet Kumar",
    jobTitle: "Founder",
    image: `${SITE_URL}/images/Sanjeet_founder.png`,
    url: `${SITE_URL}/founder/`,
  },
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
  founder: {
    "@type": "Person",
    name: "Sanjeet Kumar",
    jobTitle: "Founder",
    image: `${SITE_URL}/images/Sanjeet_founder.png`,
  },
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
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim();
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID?.trim();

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
        {gtmId && (
          <Script id="gtm-init" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
        )}
        {clarityId && (
          <Script id="clarity-init" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${clarityId}");`}
          </Script>
        )}
        <div className="topline-glow w-full shrink-0" />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
