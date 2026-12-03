import type { Metadata } from "next";
import { AboutScrollStory } from "@/components/AboutScrollStory";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: { absolute: "About Us | Travel & Vacation Planning Studio | BackpackYourTrip" },
  description:
    "Meet BackpackYourTrip — a travel and vacation planning studio for independent travellers. Personalised itineraries, trip research and holiday planning support. You book and travel.",
  keywords:
    "vacation planner, trip planner, travel planner, holiday planner, custom itinerary, personalised travel planning, trip planning service, vacation itinerary, travel itinerary planner, backpack your trip, BackpackYourTrip, about travel planner, travel planning studio, holiday planning service",
  authors: [
    {
      name: "BackpackYourTrip",
    },
  ],
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  alternates: {
    canonical: "https://backpackyourtrip.com/about",
  },
  openGraph: {
    type: "website",
    siteName: "BackpackYourTrip",
    locale: "en_IN",
    url: "https://backpackyourtrip.com/about",
    title: "About Us | Travel & Vacation Planning Studio | BackpackYourTrip",
    description:
      "Meet BackpackYourTrip — a travel and vacation planning studio for independent travellers. Personalised itineraries, trip research and holiday planning support. You book and travel.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
        alt: "Scenic mountain road winding through a dramatic landscape",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Travel & Vacation Planning Studio | BackpackYourTrip",
    description:
      "Meet BackpackYourTrip — a travel and vacation planning studio for independent travellers. Personalised itineraries, trip research and holiday planning support. You book and travel.",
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
        <AboutScrollStory />
        <section className="section" id="about" aria-labelledby="about-title">
          {" "}
          <div className="container about-grid">
            {" "}
            <figure className="about-media reveal">
              {" "}
              <img
                src={
                  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80"
                }
                alt="Mountain lake reflecting peaks under soft morning light"
                width={1200}
                height={1400}
                loading="lazy"
              />{" "}
            </figure>{" "}
            <div className="about-copy reveal">
              {" "}
              <p className="eyebrow">About us</p>{" "}
              <h1 id="about-title">
                We Believe Every Great Journey Deserves a Great Plan.
              </h1>{" "}
              <p>
                {" "}
                <span className="brand-name">
                  <span className="brand-part-a">Backpack</span>
                  <span className="brand-part-b">YourTrip</span>
                </span>{" "}
                exists for independent travellers who want the freedom of
                planning their own trip — without spending countless hours
                researching every option, comparing every route and
                second-guessing every decision.{" "}
              </p>{" "}
              <p>
                {" "}
                We are not a tour operator. We are a travel-planning studio. Our
                work is research, structure and personalised itinerary design —
                so you can book with clarity and travel with excitement.{" "}
              </p>{" "}
              <p className="about-tagline">
                You Dream. We Plan. You Travel.
              </p>{" "}
              <a className="btn btn-primary" href="/contact">
                Plan My Trip
              </a>{" "}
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
