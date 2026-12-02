import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title:
    { absolute: "How We Build a Personalised Trip Itinerary | Vacation Planner | BackpackYourTrip" },
  description:
    "Inside our vacation planner process: from your brief to a day-by-day trip itinerary — research, route logic and stay choices that shape every holiday plan.",
  keywords:
    "vacation planner, trip planner, travel planner, holiday planner, custom itinerary, personalised travel planning, trip planning service, vacation itinerary, travel itinerary planner, backpack your trip, BackpackYourTrip, how to plan a trip, personalised itinerary process, vacation planning method, day by day travel plan",
  authors: [
    {
      name: "BackpackYourTrip",
    },
  ],
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  alternates: {
    canonical: "https://backpackyourtrip.com/blog-how-we-plan",
  },
  openGraph: {
    type: "article",
    siteName: "BackpackYourTrip",
    locale: "en_IN",
    url: "https://backpackyourtrip.com/blog-how-we-plan",
    title:
      "How We Build a Personalised Trip Itinerary | Vacation Planner | BackpackYourTrip",
    description:
      "Inside our vacation planner process: from your brief to a day-by-day trip itinerary — research, route logic and stay choices that shape every holiday plan.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
        alt: "Scenic travel landscape for itinerary planning inspiration",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "How We Build a Personalised Trip Itinerary | Vacation Planner | BackpackYourTrip",
    description:
      "Inside our vacation planner process: from your brief to a day-by-day trip itinerary — research, route logic and stay choices that shape every holiday plan.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
        alt: "Scenic travel landscape for itinerary planning inspiration",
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
                <a href="/blog">Blog</a> <span aria-hidden="true">/</span>{" "}
                Behind the scenes
              </p>{" "}
              <h1>How We Build a Personalised Itinerary</h1>{" "}
              <p className="blog-meta">
                {" "}
                <time dateTime="2026-09-28">28 Sep 2026</time>{" "}
                <span aria-hidden="true">·</span> <span>7 min read</span>{" "}
              </p>{" "}
            </div>{" "}
            <figure className="blog-post-cover reveal">
              {" "}
              <img
                src={
                  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80"
                }
                alt="Mountain lake reflecting peaks under soft morning light"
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
              Every itinerary starts the same way: not with a destination list,
              but with how you want the trip to feel.{" "}
            </p>{" "}
            <p>
              {" "}
              Some travellers want dense city days and late dinners. Others want
              one strong experience before noon and open afternoons. Couples
              planning a honeymoon prioritise differently from friends splitting
              costs across hostels and trains. Until we understand pace, people
              and priorities, a map of "must-sees" is just noise.{" "}
            </p>{" "}
            <h2>1. The brief</h2>{" "}
            <p>
              {" "}
              We gather destination ideas, dates or season flexibility, travel
              style, rough budget, and the non-negotiables — temples, food,
              hiking, rest days, accessibility needs. Vague is fine at this
              stage. Patterns emerge quickly once the constraints are on the
              table.{" "}
            </p>{" "}
            <h2>2. Route logic before attractions</h2>{" "}
            <p>
              {" "}
              Attractions are easy to list. Geography is harder. We sketch bases
              first: where you sleep, how many times you move luggage, which
              transit days earn their cost. A beautiful place that forces three
              hotel changes in five nights rarely feels beautiful on the
              ground.{" "}
            </p>{" "}
            <h2>3. Days with intention</h2>{" "}
            <p>
              {" "}
              Each day gets a focus, not a checklist. Morning energy for the
              things that need it. Buffer for weather, queues and meals.
              Optional extras parked where they belong — available if you want
              them, not stacked as obligations.{" "}
            </p>{" "}
            <h2>4. Stays and spend that match the plan</h2>{" "}
            <p>
              {" "}
              Neighbourhood recommendations beat generic star ratings. Budget
              bands sit beside real trade-offs: spend more on the base that
              saves transit hours, or keep lodging simple and invest in
              experiences. You book; we make the choices legible.{" "}
            </p>{" "}
            <p>
              {" "}
              The finished itinerary is yours to follow, adapt and book. We do
              not sell packages or reserve tickets. We give you the research and
              structure so the trip feels designed — not improvised under
              pressure.{" "}
            </p>{" "}
            <p className="blog-post-cta">
              {" "}
              <a className="btn btn-primary" href="/contact">
                Start with your brief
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
