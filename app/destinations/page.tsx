import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: { absolute: "Travel Destinations | Trip & Vacation Inspiration | BackpackYourTrip" },
  description:
    "Explore trip and vacation destinations — Japan, South Korea, Sri Lanka, Bali, Thailand, Vietnam, Europe, Oman, India and more. Inspiration for your next personalised itinerary.",
  keywords:
    "vacation planner, trip planner, travel planner, holiday planner, custom itinerary, personalised travel planning, trip planning service, vacation itinerary, travel itinerary planner, backpack your trip, BackpackYourTrip, travel destinations, Japan trip planner, Bali vacation, Thailand itinerary, Sri Lanka travel, Europe trip planning",
  authors: [
    {
      name: "BackpackYourTrip",
    },
  ],
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  alternates: {
    canonical: "https://backpackyourtrip.com/destinations",
  },
  openGraph: {
    type: "website",
    siteName: "BackpackYourTrip",
    locale: "en_IN",
    url: "https://backpackyourtrip.com/destinations",
    title:
      "Travel Destinations | Trip & Vacation Inspiration | BackpackYourTrip",
    description:
      "Explore trip and vacation destinations — Japan, South Korea, Sri Lanka, Bali, Thailand, Vietnam, Europe, Oman, India and more. Inspiration for your next personalised itinerary.",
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
      "Travel Destinations | Trip & Vacation Inspiration | BackpackYourTrip",
    description:
      "Explore trip and vacation destinations — Japan, South Korea, Sri Lanka, Bali, Thailand, Vietnam, Europe, Oman, India and more. Inspiration for your next personalised itinerary.",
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
            <a href="/destinations" className="is-active" aria-current="page">
              Destinations
            </a>{" "}
            <a href="/pricing">Pricing</a> <a href="/about">About Us</a>{" "}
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
          className="section section-sand"
          id="destinations"
          aria-labelledby="dest-title"
        >
          {" "}
          <div className="container">
            {" "}
            <header className="section-head center reveal">
              {" "}
              <p className="eyebrow">Inspiration</p>{" "}
              <h1 id="dest-title">Where Would You Like to Go Next?</h1>{" "}
              <p className="section-lead">
                {" "}
                An inspiration gallery — not a package catalogue. Tell us where
                you're dreaming of, and we'll help shape the plan.{" "}
              </p>{" "}
            </header>{" "}
            <div className="dest-gallery">
              {" "}
              <a className="dest-card dest-large reveal" href="/contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=1200&q=80"
                  }
                  alt="Traditional architecture in South Korea"
                  width={1200}
                  height={900}
                  loading="lazy"
                />{" "}
                <span>South Korea</span>{" "}
              </a>{" "}
              <a className="dest-card reveal" href="/contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80"
                  }
                  alt="Temple and cherry blossoms in Japan"
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <span>Japan</span>{" "}
              </a>{" "}
              <a className="dest-card reveal" href="/contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1565008576549-57569a493712?auto=format&fit=crop&w=900&q=80"
                  }
                  alt="Mountain lake and peaks in Kazakhstan"
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <span>Kazakhstan</span>{" "}
              </a>{" "}
              <a className="dest-card reveal" href="/contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1541432901042-2d96eabb7ad9?auto=format&fit=crop&w=900&q=80"
                  }
                  alt="Ornate tiled madrasa in Uzbekistan"
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <span>Uzbekistan</span>{" "}
              </a>{" "}
              <a className="dest-card reveal" href="/contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1566296314736-6eaac1ca0cb9?auto=format&fit=crop&w=900&q=80"
                  }
                  alt="Coastal cliffs and ocean in Sri Lanka"
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <span>Sri Lanka</span>{" "}
              </a>{" "}
              <a className="dest-card reveal" href="/contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80"
                  }
                  alt="Temple gates and tropical greenery in Bali"
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <span>Bali</span>{" "}
              </a>{" "}
              <a className="dest-card reveal" href="/contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=900&q=80"
                  }
                  alt="Thai temple with golden spires"
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <span>Thailand</span>{" "}
              </a>{" "}
              <a className="dest-card reveal" href="/contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80"
                  }
                  alt="Limestone karsts and emerald water in Vietnam"
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <span>Vietnam</span>{" "}
              </a>{" "}
              <a className="dest-card reveal" href="/contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1451337512446-95d2ac16f6d9?auto=format&fit=crop&w=900&q=80"
                  }
                  alt="Warm desert landscape with rolling dunes"
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <span>Oman</span>{" "}
              </a>{" "}
              <a className="dest-card dest-wide reveal" href="/contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1400&q=80"
                  }
                  alt="European old town streets and rooftops"
                  width={1400}
                  height={900}
                  loading="lazy"
                />{" "}
                <span>Europe</span>{" "}
              </a>{" "}
              <a className="dest-card dest-large reveal" href="/contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1200&q=80"
                  }
                  alt="Historic monument against a clear sky in India"
                  width={1200}
                  height={900}
                  loading="lazy"
                />{" "}
                <span>India</span>{" "}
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
