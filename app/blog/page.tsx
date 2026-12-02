import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title:
    { absolute: "Travel Blog | Trip Planning Tips & Vacation Guides | BackpackYourTrip" },
  description:
    "Travel and vacation planning tips — custom itinerary craft, trip budgets, destination guides and how to holiday independently with a plan that fits you.",
  keywords:
    "vacation planner, trip planner, travel planner, holiday planner, custom itinerary, personalised travel planning, trip planning service, vacation itinerary, travel itinerary planner, backpack your trip, BackpackYourTrip, travel blog, trip planning tips, vacation guides, itinerary advice, independent travel tips",
  authors: [
    {
      name: "BackpackYourTrip",
    },
  ],
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  alternates: {
    canonical: "https://backpackyourtrip.com/blog",
  },
  openGraph: {
    type: "website",
    siteName: "BackpackYourTrip",
    locale: "en_IN",
    url: "https://backpackyourtrip.com/blog",
    title:
      "Travel Blog | Trip Planning Tips & Vacation Guides | BackpackYourTrip",
    description:
      "Travel and vacation planning tips — custom itinerary craft, trip budgets, destination guides and how to holiday independently with a plan that fits you.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80",
        alt: "Open travel journal and map on a wooden table",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Travel Blog | Trip Planning Tips & Vacation Guides | BackpackYourTrip",
    description:
      "Travel and vacation planning tips — custom itinerary craft, trip budgets, destination guides and how to holiday independently with a plan that fits you.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80",
        alt: "Open travel journal and map on a wooden table",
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
        <section className="section" id="blog" aria-labelledby="blog-title">
          {" "}
          <div className="container">
            {" "}
            <header className="section-head center reveal">
              {" "}
              <p className="eyebrow">Notes from the studio</p>{" "}
              <h1 id="blog-title">Travel Planning, Written Clearly</h1>{" "}
              <p className="section-lead">
                {" "}
                Practical ideas on itineraries, budgets and destinations —
                written for independent travellers who want a plan that fits
                them.{" "}
              </p>{" "}
            </header>{" "}
            <article className="blog-featured reveal">
              {" "}
              <a className="blog-featured-media" href="/blog-tour-packages">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1400&q=80"
                  }
                  alt="Open travel journal, map and camera on a wooden table"
                  width={1400}
                  height={900}
                  fetchPriority="high"
                />{" "}
              </a>{" "}
              <div className="blog-featured-copy">
                {" "}
                <p className="blog-meta">
                  {" "}
                  <time dateTime="2026-10-18">18 Oct 2026</time>{" "}
                  <span aria-hidden="true">·</span> <span>Planning</span>{" "}
                  <span aria-hidden="true">·</span> <span>6 min read</span>{" "}
                </p>{" "}
                <h2>
                  {" "}
                  <a href="/blog-tour-packages">
                    You Don't Need a Tour Package to Travel Well
                  </a>{" "}
                </h2>{" "}
                <p>
                  {" "}
                  Freedom and structure are not opposites. Here's how
                  independent travellers get a clear plan — without buying a
                  rigid package.{" "}
                </p>{" "}
                <a className="text-link" href="/blog-tour-packages">
                  Read article
                </a>{" "}
              </div>{" "}
            </article>{" "}
            <div className="blog-list" role="list">
              {" "}
              <article className="blog-item reveal" role="listitem">
                {" "}
                <a
                  className="blog-item-media"
                  href="/blog-how-we-plan"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  {" "}
                  <img
                    src={
                      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80"
                    }
                    alt=""
                    width={800}
                    height={600}
                    loading="lazy"
                  />{" "}
                </a>{" "}
                <div className="blog-item-copy">
                  {" "}
                  <p className="blog-meta">
                    {" "}
                    <time dateTime="2026-09-28">28 Sep 2026</time>{" "}
                    <span aria-hidden="true">·</span>{" "}
                    <span>Behind the scenes</span>{" "}
                  </p>{" "}
                  <h2>
                    <a href="/blog-how-we-plan">
                      How We Build a Personalised Itinerary
                    </a>
                  </h2>{" "}
                  <p>
                    From your brief to a day-by-day plan: the research, route
                    logic and stay choices that shape every trip we design.
                  </p>{" "}
                </div>{" "}
              </article>{" "}
              <article className="blog-item reveal" role="listitem">
                {" "}
                <a
                  className="blog-item-media"
                  href="/blog-japan-first-timer"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  {" "}
                  <img
                    src={
                      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80"
                    }
                    alt=""
                    width={800}
                    height={600}
                    loading="lazy"
                  />{" "}
                </a>{" "}
                <div className="blog-item-copy">
                  {" "}
                  <p className="blog-meta">
                    {" "}
                    <time dateTime="2026-09-12">12 Sep 2026</time>{" "}
                    <span aria-hidden="true">·</span> <span>Japan</span>{" "}
                  </p>{" "}
                  <h2>
                    <a href="/blog-japan-first-timer">
                      First Time in Japan: Plan Smarter, Not Harder
                    </a>
                  </h2>{" "}
                  <p>
                    Tokyo, Kyoto and beyond without the burnout — pacing, rail
                    passes and the choices that matter most on a first visit.
                  </p>{" "}
                </div>{" "}
              </article>{" "}
              <article className="blog-item reveal" role="listitem">
                {" "}
                <a
                  className="blog-item-media"
                  href="/blog-budget-conversation"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  {" "}
                  <img
                    src={
                      "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=800&q=80"
                    }
                    alt=""
                    width={800}
                    height={600}
                    loading="lazy"
                  />{" "}
                </a>{" "}
                <div className="blog-item-copy">
                  {" "}
                  <p className="blog-meta">
                    {" "}
                    <time dateTime="2026-08-30">30 Aug 2026</time>{" "}
                    <span aria-hidden="true">·</span> <span>Budget</span>{" "}
                  </p>{" "}
                  <h2>
                    <a href="/blog-budget-conversation">
                      The Budget Conversation Most Travel Sites Skip
                    </a>
                  </h2>{" "}
                  <p>
                    A useful budget is not a single number. It's a set of
                    trade-offs — and naming them early makes every booking
                    decision easier.
                  </p>{" "}
                </div>{" "}
              </article>{" "}
              <article className="blog-item reveal" role="listitem">
                {" "}
                <a
                  className="blog-item-media"
                  href="/blog-sri-lanka-slow"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  {" "}
                  <img
                    src={
                      "https://images.unsplash.com/photo-1566296314736-6eaac1ca0cb9?auto=format&fit=crop&w=800&q=80"
                    }
                    alt=""
                    width={800}
                    height={600}
                    loading="lazy"
                  />{" "}
                </a>{" "}
                <div className="blog-item-copy">
                  {" "}
                  <p className="blog-meta">
                    {" "}
                    <time dateTime="2026-08-14">14 Aug 2026</time>{" "}
                    <span aria-hidden="true">·</span>{" "}
                    <span>Sri Lanka</span>{" "}
                  </p>{" "}
                  <h2>
                    <a href="/blog-sri-lanka-slow">
                      Slow Travel in Sri Lanka: Days That Breathe
                    </a>
                  </h2>{" "}
                  <p>
                    How to design a Sri Lanka trip with room to linger — coast,
                    hills and culture without cramming the map.
                  </p>{" "}
                </div>{" "}
              </article>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section
          className="section section-forest"
          aria-labelledby="blog-cta-title"
        >
          {" "}
          <div className="container blog-cta reveal">
            {" "}
            <p className="eyebrow light">Ready when you are</p>{" "}
            <h2 id="blog-cta-title">Want a plan built around your trip?</h2>{" "}
            <p>
              Tell us where you're headed, how you like to travel and what
              matters most. We'll shape the itinerary.
            </p>{" "}
            <a className="btn btn-primary" href="/contact">
              Plan My Trip
            </a>{" "}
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
