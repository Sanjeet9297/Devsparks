import type { Metadata } from "next";

export const SITE_URL = "https://devsparks.in";
export const SITE_NAME = "DevSparks";
export const SITE_LOGO = `${SITE_URL}/images/devsparks.jpg`;
export const CONTACT_EMAIL = "hello@devsparks.in";
export const INSTAGRAM_URL = "https://www.instagram.com/devsparks.in/";

export function canonicalUrl(path = "/"): string {
  if (path === "/" || path === "") return `${SITE_URL}/`;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean.endsWith("/") ? `${SITE_URL}${clean}` : `${SITE_URL}${clean}/`;
}

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
}: PageMetaOptions): Metadata {
  const url = canonicalUrl(path);

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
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
      type: "website",
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: "en_IN",
      images: [
        {
          url: SITE_LOGO,
          width: 1024,
          height: 1024,
          alt: "DevSparks — Web, App & Software Development Studio",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [SITE_LOGO],
    },
  };
}
