import type { Metadata } from "next";
import { SITE } from "@/lib/site";

export const SITE_URL = "https://backpackyourtrip.com";

export const SITE_DESCRIPTION =
  "Personalised vacation planner and trip planning service. Custom travel itineraries, destination research, route planning, stay recommendations and budget guidance. You book. We plan. You travel.";

export const SITE_KEYWORDS =
  "vacation planner, trip planner, travel planner, holiday planner, custom itinerary, personalised travel planning, trip planning service, vacation itinerary, travel itinerary planner, backpack your trip, BackpackYourTrip, dream holiday planner, independent travel planner, custom holiday itinerary, travel planning India";

export const DEFAULT_OG_IMAGE = {
  url: `${SITE_URL}/assets/hwadam-autumn.jpg`,
  alt: "Hwadam Botanic Garden monorail through peak autumn maple foliage",
  width: 1200,
  height: 800,
} as const;

const ROBOTS =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

/** Build an absolute site URL from a clean path (`/about` or `about`). */
export function absoluteUrl(path = "/"): string {
  if (!path || path === "/") return `${SITE_URL}/`;
  const clean = path.replace(/\.html$/i, "").replace(/^\/+/, "");
  return `${SITE_URL}/${clean}`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  type?: "website" | "article";
  image?: { url: string; alt: string };
};

/** Shared page metadata with clean-URL canonicals and social tags. */
export function pageMetadata({
  title,
  description,
  path,
  keywords = SITE_KEYWORDS,
  type = "website",
  image = DEFAULT_OG_IMAGE,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    // Absolute so the root layout title template does not append the brand twice.
    title: { absolute: title },
    description,
    keywords,
    authors: [{ name: SITE.brand }],
    robots: ROBOTS,
    alternates: { canonical: url },
    openGraph: {
      type,
      siteName: SITE.brand,
      locale: "en_IN",
      url,
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: image.url, alt: image.alt }],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        "@id": `${SITE_URL}/#organization`,
        name: SITE.brand,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/assets/logo.png`,
        image: DEFAULT_OG_IMAGE.url,
        description:
          "Personalised vacation planner and trip planning service offering custom travel itineraries, destination research, route planning and budget guidance for independent travellers.",
        email: SITE.email,
        telephone: SITE.phoneTel,
        sameAs: [SITE.instagramUrl],
        areaServed: "Worldwide",
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress: "D1401, Casagrand Firstcity, Cheran nagar, Perumbakkam",
          addressLocality: "Chennai",
          postalCode: "600100",
          addressCountry: "IN",
        },
        knowsAbout: [
          "vacation planner",
          "trip planner",
          "travel itinerary",
          "holiday planning",
          "custom itineraries",
          "independent travel",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE.brand,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-IN",
      },
      {
        "@type": "Service",
        name: "Personalised Vacation & Trip Planning",
        serviceType: "Travel planning / custom itinerary design",
        provider: { "@id": `${SITE_URL}/#organization` },
        description: SITE_DESCRIPTION,
        areaServed: "Worldwide",
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: "5000",
          description: "Travel planning fees from ₹5,000",
          url: absoluteUrl("/pricing"),
        },
      },
    ],
  };
}

export function homePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: `${SITE_URL}/`,
    name: `${SITE.brand} | Vacation Planner & Custom Trip Itineraries`,
    description: SITE_DESCRIPTION,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    primaryImageOfPage: DEFAULT_OG_IMAGE.url,
    keywords: SITE_KEYWORDS,
  };
}

export type FaqItem = { question: string; answer: string };

export function faqPageJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        "@id": `${SITE_URL}/#organization`,
        name: SITE.brand,
        url: `${SITE_URL}/`,
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/faq#webpage`,
        url: absoluteUrl("/faq"),
        name: "Travel Planning FAQ | Trip & Vacation Planner Questions | BackpackYourTrip",
        description:
          "FAQ on vacation planning, custom itineraries, bookings, tour packages vs independent travel, who we plan for, destinations and how to start your trip plan.",
        isPartOf: {
          "@type": "WebSite",
          name: SITE.brand,
          url: `${SITE_URL}/`,
        },
        about: { "@id": `${SITE_URL}/#organization` },
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
