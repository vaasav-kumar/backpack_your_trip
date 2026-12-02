import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title:
    { absolute: "Who It's For | Couples, Families & Solo Trip Planning | BackpackYourTrip" },
  description:
    "Vacation and trip planning for couples, honeymooners, friends, families, solo travellers and first-time international travellers who want a personalised holiday itinerary.",
  keywords:
    "vacation planner, trip planner, travel planner, holiday planner, custom itinerary, personalised travel planning, trip planning service, vacation itinerary, travel itinerary planner, backpack your trip, BackpackYourTrip, honeymoon planner, family vacation planner, solo travel planner, couples trip itinerary, first international trip",
  authors: [
    {
      name: "BackpackYourTrip",
    },
  ],
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  alternates: {
    canonical: "https://backpackyourtrip.com/who",
  },
  openGraph: {
    type: "website",
    siteName: "BackpackYourTrip",
    locale: "en_IN",
    url: "https://backpackyourtrip.com/who",
    title:
      "Who It's For | Couples, Families & Solo Trip Planning | BackpackYourTrip",
    description:
      "Vacation and trip planning for couples, honeymooners, friends, families, solo travellers and first-time international travellers who want a personalised holiday itinerary.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
        alt: "Scenic mountain road winding through a dramatic landscape",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Who It's For | Couples, Families & Solo Trip Planning | BackpackYourTrip",
    description:
      "Vacation and trip planning for couples, honeymooners, friends, families, solo travellers and first-time international travellers who want a personalised holiday itinerary.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
        alt: "Scenic mountain road winding through a dramatic landscape",
      },
    ],
  },
};

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>{" "}
      <header className="site-header" data-nav>
        {" "}
        <div className="nav-shell">
          {" "}
          <a className="logo" href="/" aria-label="BackpackYourTrip home">
            {" "}
            <img
              className="logo-mark"
              src="/assets/logo.png"
              alt=""
              width={40}
              height={40}
              decoding="async"
            />{" "}
            <span className="brand-name">
              <span className="brand-part-a">Backpack</span>
              <span className="brand-part-b">YourTrip</span>
            </span>{" "}
          </a>{" "}
          <button
            className="nav-toggle"
            type="button"
            aria-expanded="false"
            aria-controls="primary-nav"
            data-nav-toggle
          >
            {" "}
            <span className="sr-only">Menu</span>{" "}
            <span className="nav-toggle-bars" aria-hidden="true"></span>{" "}
          </button>{" "}
          <nav className="nav-links" id="primary-nav" aria-label="Primary">
            {" "}
            <a href="/">Home</a> <a href="/how-it-works">How It Works</a>{" "}
            <a href="/services">Our Services</a>{" "}
            <a href="/destinations">Destinations</a>{" "}
            <a href="/pricing">Pricing</a>{" "}
            <a href="/about" className="is-active" aria-current="page">
              About Us
            </a>{" "}
            <a href="/blog">Blog</a> <a href="/contact">Contact</a>{" "}
            <a href="/contact" className="btn btn-primary btn-sm nav-cta">
              Plan My Trip
            </a>{" "}
          </nav>{" "}
        </div>{" "}
      </header>{" "}
      <main id="main">
        {" "}
        <section className="section" id="who" aria-labelledby="who-title">
          {" "}
          <div className="container">
            {" "}
            <header className="section-head center reveal">
              {" "}
              <p className="eyebrow">Who it's for</p>{" "}
              <h1 id="who-title">Built for Independent Travellers</h1>{" "}
              <p className="section-lead">
                Whether you're two people or ten — if you want a trip that feels
                personal, we plan with you in mind.
              </p>{" "}
            </header>{" "}
            <div className="audience-grid">
              {" "}
              <article className="audience-tile reveal">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=75"
                  }
                  alt=""
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <div className="audience-label">
                  <h3>{"Couples & Honeymooners"}</h3>
                </div>{" "}
              </article>{" "}
              <article className="audience-tile reveal">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=75"
                  }
                  alt=""
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <div className="audience-label">
                  <h3>{"Friends & Group Travellers"}</h3>
                </div>{" "}
              </article>{" "}
              <article className="audience-tile reveal">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=75"
                  }
                  alt=""
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <div className="audience-label">
                  <h3>Families</h3>
                </div>{" "}
              </article>{" "}
              <article className="audience-tile reveal">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=75"
                  }
                  alt=""
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <div className="audience-label">
                  <h3>Solo Travellers</h3>
                </div>{" "}
              </article>{" "}
              <article className="audience-tile reveal">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=75"
                  }
                  alt=""
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <div className="audience-label">
                  <h3>First-Time International Travellers</h3>
                </div>{" "}
              </article>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
      </main>{" "}
      <SiteFooter />{" "}
      <a
        className="whatsapp-float"
        data-whatsapp-float
        href="https://wa.me/918610546126"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        {" "}
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          {" "}
          <path d="M20.5 3.5A11 11 0 0 0 3.1 17.1L2 22l5-1.1A11 11 0 1 0 20.5 3.5zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-3 .7.7-2.9-.2-.3a9 9 0 1 1 7.4 4z"></path>{" "}
          <path d="M17.1 14.4c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.7.9-.3.2-.5.1a7.4 7.4 0 0 1-2.2-1.3 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.5l.4-.4.2-.4c.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3s-.8.8-.8 1.9.8 2.2.9 2.3c.1.2 1.6 2.5 3.9 3.5 2.3 1 2.3.7 2.7.7.4 0 1.3-.5 1.5-1s.2-.9.1-1-.2-.2-.4-.3z"></path>{" "}
        </svg>{" "}
      </a>
    </>
  );
}
