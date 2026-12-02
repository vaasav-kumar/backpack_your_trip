import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title:
    { absolute: "Sri Lanka Slow Travel Vacation Planner | Trip Itinerary Tips | BackpackYourTrip" },
  description:
    "Plan a slower Sri Lanka vacation — coast, hills and culture without cramming the map. Trip itinerary tips for a holiday with room to linger.",
  keywords:
    "vacation planner, trip planner, travel planner, holiday planner, custom itinerary, personalised travel planning, trip planning service, vacation itinerary, travel itinerary planner, backpack your trip, BackpackYourTrip, Sri Lanka trip planner, Sri Lanka vacation itinerary, slow travel Sri Lanka, Sri Lanka holiday plan",
  authors: [
    {
      name: "BackpackYourTrip",
    },
  ],
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  alternates: {
    canonical: "https://backpackyourtrip.com/blog-sri-lanka-slow",
  },
  openGraph: {
    type: "article",
    siteName: "BackpackYourTrip",
    locale: "en_IN",
    url: "https://backpackyourtrip.com/blog-sri-lanka-slow",
    title:
      "Sri Lanka Slow Travel Vacation Planner | Trip Itinerary Tips | BackpackYourTrip",
    description:
      "Plan a slower Sri Lanka vacation — coast, hills and culture without cramming the map. Trip itinerary tips for a holiday with room to linger.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1566296314736-6eaac1ca0cb9?auto=format&fit=crop&w=1200&q=80",
        alt: "Sri Lanka landscape for slow travel vacation planning",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Sri Lanka Slow Travel Vacation Planner | Trip Itinerary Tips | BackpackYourTrip",
    description:
      "Plan a slower Sri Lanka vacation — coast, hills and culture without cramming the map. Trip itinerary tips for a holiday with room to linger.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1566296314736-6eaac1ca0cb9?auto=format&fit=crop&w=1200&q=80",
        alt: "Sri Lanka landscape for slow travel vacation planning",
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
            <a href="/pricing">Pricing</a> <a href="/about">About Us</a>{" "}
            <a href="/blog" className="is-active" aria-current="page">
              Blog
            </a>{" "}
            <a href="/contact">Contact</a>{" "}
            <a href="/contact" className="btn btn-primary btn-sm nav-cta">
              Plan My Trip
            </a>{" "}
          </nav>{" "}
        </div>{" "}
      </header>{" "}
      <main id="main">
        {" "}
        <article className="blog-post">
          {" "}
          <header className="blog-post-hero">
            {" "}
            <div className="container blog-post-hero-inner reveal">
              {" "}
              <p className="blog-breadcrumb">
                <a href="/blog">Blog</a> <span aria-hidden="true">/</span> Sri
                Lanka
              </p>{" "}
              <h1>Slow Travel in Sri Lanka: Days That Breathe</h1>{" "}
              <p className="blog-meta">
                {" "}
                <time dateTime="2026-08-14">14 Aug 2026</time>{" "}
                <span aria-hidden="true">·</span> <span>7 min read</span>{" "}
              </p>{" "}
            </div>{" "}
            <figure className="blog-post-cover reveal">
              {" "}
              <img
                src={
                  "https://images.unsplash.com/photo-1566296314736-6eaac1ca0cb9?auto=format&fit=crop&w=1600&q=80"
                }
                alt="Coastal cliffs and ocean in Sri Lanka"
                width={1600}
                height={900}
                fetchPriority="high"
              />{" "}
            </figure>{" "}
          </header>{" "}
          <div className="container blog-post-body reveal">
            {" "}
            <p className="blog-lede">
              {" "}
              Sri Lanka is compact on a map and expansive on the ground.
              Distances look short; roads and rhythm are not. Slow travel here
              is not laziness — it is accurate planning.{" "}
            </p>{" "}
            <h2>Choose a story, not the whole island</h2>{" "}
            <p>
              {" "}
              Coast and culture. Hills and tea. Wildlife and heritage. Trying to
              stitch every highlight into one short trip creates days that are
              mostly spent transferring. Pick the story that matches your dates,
              then let neighbouring places support it instead of competing with
              it.{" "}
            </p>{" "}
            <h2>Build in linger nights</h2>{" "}
            <p>
              {" "}
              Two nights in a place often feel like one full day. Three nights
              start to feel like arrival. For beaches, hill towns and quieter
              cultural stops, that extra night is where the trip softens —
              morning walks, unhurried meals, a second visit to somewhere you
              liked without the clock.{" "}
            </p>{" "}
            <h2>Respect transfer days</h2>{" "}
            <p>
              {" "}
              A scenic train or coastal drive can be a highlight if you treat it
              as the day's main event. It becomes misery when you also schedule
              a fortress, a wildlife park and sunset elsewhere. Put the journey
              on the itinerary honestly, with light edges around it.{" "}
            </p>{" "}
            <h2>Leave blank space on purpose</h2>{" "}
            <p>
              {" "}
              Weather shifts. Surf changes. A conversation with a host opens a
              side trip you could not have Googled. Blank space is not
              incomplete planning — it is how a thoughtful plan stays human once
              you are there.{" "}
            </p>{" "}
            <p>
              {" "}
              If you want a Sri Lanka route that values pace as much as places,
              tell us how many days you have and what you hope to feel. We'll
              design days that breathe.{" "}
            </p>{" "}
            <p className="blog-post-cta">
              {" "}
              <a className="btn btn-primary" href="/contact">
                Plan Sri Lanka slowly
              </a>{" "}
              <a className="text-link" href="/blog">
                Back to all articles
              </a>{" "}
            </p>{" "}
          </div>{" "}
        </article>{" "}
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
