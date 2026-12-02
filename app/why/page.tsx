import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title:
    { absolute: "Why Choose Our Vacation Planner | Personalised Trip Planning | BackpackYourTrip" },
  description:
    "Why BackpackYourTrip for vacation and trip planning: flexible travel, independent bookings, smarter research and budget-conscious holiday itineraries — not rigid tour packages.",
  keywords:
    "vacation planner, trip planner, travel planner, holiday planner, custom itinerary, personalised travel planning, trip planning service, vacation itinerary, travel itinerary planner, backpack your trip, BackpackYourTrip, why personalised travel, independent trip planning, flexible vacation planner, budget conscious travel",
  authors: [
    {
      name: "BackpackYourTrip",
    },
  ],
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  alternates: {
    canonical: "https://backpackyourtrip.com/why",
  },
  openGraph: {
    type: "website",
    siteName: "BackpackYourTrip",
    locale: "en_IN",
    url: "https://backpackyourtrip.com/why",
    title:
      "Why Choose Our Vacation Planner | Personalised Trip Planning | BackpackYourTrip",
    description:
      "Why BackpackYourTrip for vacation and trip planning: flexible travel, independent bookings, smarter research and budget-conscious holiday itineraries — not rigid tour packages.",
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
      "Why Choose Our Vacation Planner | Personalised Trip Planning | BackpackYourTrip",
    description:
      "Why BackpackYourTrip for vacation and trip planning: flexible travel, independent bookings, smarter research and budget-conscious holiday itineraries — not rigid tour packages.",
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
        <section
          className="section section-forest why"
          id="why"
          aria-labelledby="why-title"
        >
          {" "}
          <div className="container why-grid">
            {" "}
            <div className="why-copy reveal">
              {" "}
              <p className="eyebrow light">
                Why{" "}
                <span className="brand-name">
                  <span className="brand-part-a">Backpack</span>
                  <span className="brand-part-b">YourTrip</span>
                </span>
              </p>{" "}
              <h1 id="why-title">
                Not Another Travel Package. A Plan That Feels Like Yours.
              </h1>{" "}
              <p>
                {" "}
                Traditional packages ask you to fit into someone else's
                itinerary. We reverse that. Your preferences lead — and the plan
                follows.{" "}
              </p>{" "}
              <ul className="why-list">
                {" "}
                <li>
                  {" "}
                  <strong>Made Around You</strong>{" "}
                  <span>
                    Built from your interests, pace and travel style — not a
                    fixed group circuit.
                  </span>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <strong>Flexible Travel</strong>{" "}
                  <span>
                    Room to adjust, wander and make the trip your own once
                    you're on the road.
                  </span>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <strong>Independent Bookings</strong>{" "}
                  <span>
                    You book what you want, when you want. Full control stays
                    with you.
                  </span>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <strong>Smarter Research</strong>{" "}
                  <span>
                    We dig through options so you don't lose evenings to endless
                    tabs and conflicting blogs.
                  </span>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <strong>Budget-Conscious</strong>{" "}
                  <span>
                    Recommendations that respect your spend while protecting the
                    experiences that matter.
                  </span>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <strong>Personalised Guidance</strong>{" "}
                  <span>
                    Clear structure and practical tips so booking and travelling
                    feel manageable.
                  </span>{" "}
                </li>{" "}
              </ul>{" "}
            </div>{" "}
            <figure className="why-media reveal">
              {" "}
              <img
                src={
                  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80"
                }
                alt="Calm lake surrounded by mountains at golden hour"
                width={1200}
                height={1500}
                loading="lazy"
              />{" "}
            </figure>{" "}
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
