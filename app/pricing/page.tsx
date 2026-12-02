import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title:
    { absolute: "Trip Planning Pricing | Vacation Planner Fees from ₹5,000 | BackpackYourTrip" },
  description:
    "Affordable vacation and trip planning fees from ₹5,000. Free consultation and first call. Pay for a personalised holiday plan — not a costly tour package.",
  keywords:
    "vacation planner, trip planner, travel planner, holiday planner, custom itinerary, personalised travel planning, trip planning service, vacation itinerary, travel itinerary planner, backpack your trip, BackpackYourTrip, travel planner cost, itinerary planning fees, affordable vacation planner, trip planning price India",
  authors: [
    {
      name: "BackpackYourTrip",
    },
  ],
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  alternates: {
    canonical: "https://backpackyourtrip.com/pricing",
  },
  openGraph: {
    type: "website",
    siteName: "BackpackYourTrip",
    locale: "en_IN",
    url: "https://backpackyourtrip.com/pricing",
    title:
      "Trip Planning Pricing | Vacation Planner Fees from ₹5,000 | BackpackYourTrip",
    description:
      "Affordable vacation and trip planning fees from ₹5,000. Free consultation and first call. Pay for a personalised holiday plan — not a costly tour package.",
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
      "Trip Planning Pricing | Vacation Planner Fees from ₹5,000 | BackpackYourTrip",
    description:
      "Affordable vacation and trip planning fees from ₹5,000. Free consultation and first call. Pay for a personalised holiday plan — not a costly tour package.",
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
            <a href="/pricing" className="is-active" aria-current="page">
              Pricing
            </a>{" "}
            <a href="/about">About Us</a> <a href="/blog">Blog</a>{" "}
            <a href="/contact">Contact</a>{" "}
            <a href="/contact" className="btn btn-primary btn-sm nav-cta">
              Plan My Trip
            </a>{" "}
          </nav>{" "}
        </div>{" "}
      </header>{" "}
      <main id="main">
        {" "}
        <section
          className="section pricing-hero"
          aria-labelledby="pricing-title"
        >
          {" "}
          <div className="container narrow">
            {" "}
            <header className="section-head center reveal">
              {" "}
              <p className="eyebrow">Pricing</p>{" "}
              <h1 id="pricing-title">
                A Clear Fee. Not a Lakhs-Sized Package.
              </h1>{" "}
              <p className="section-lead">
                {" "}
                You pay for research and a personalised plan — then book
                flights, stays and tickets yourself. No hidden markups baked
                into a tour package.{" "}
              </p>{" "}
            </header>{" "}
            <div
              className="price-highlight reveal"
              aria-label="Starting planning fee"
            >
              {" "}
              <p className="price-highlight-label">
                Planning fee starts from
              </p>{" "}
              <p className="price-highlight-amount">₹5,000</p>{" "}
              <p className="price-highlight-note">
                Final fee depends on your trip — quoted after we understand the
                plan.
              </p>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section
          className="section section-sand"
          aria-labelledby="free-call-title"
        >
          {" "}
          <div className="container pricing-free-grid">
            {" "}
            <div className="pricing-free-copy reveal">
              {" "}
              <p className="eyebrow">Start free</p>{" "}
              <h2 id="free-call-title">
                {"Consultation & First Call Are Free"}
              </h2>{" "}
              <p>
                {" "}
                Tell us where you're dreaming of going. We'll hop on a call,
                listen to your ideas, and help you think through destination fit
                — at no charge.{" "}
              </p>{" "}
              <p>
                {" "}
                Once your destination is confirmed and you want us to build the
                full itinerary, our planning fee applies. Think of it as the
                cost of a good breakfast for the trip — not another stress
                point.{" "}
              </p>{" "}
              <a className="btn btn-primary" href="/contact">
                Book a free consultation
              </a>{" "}
            </div>{" "}
            <aside
              className="pricing-reassure reveal"
              aria-label="Fee reassurance"
            >
              {" "}
              <p className="pricing-reassure-kicker">
                After destination is confirmed
              </p>{" "}
              <p className="pricing-reassure-line">
                Charges apply — about the price of a breakfast.
              </p>{" "}
              <p className="pricing-reassure-body">
                {" "}
                No need to worry. You're paying for a usable day-wise plan, not
                a full travel agency markup on every booking.{" "}
              </p>{" "}
            </aside>{" "}
          </div>{" "}
        </section>{" "}
        <section className="section" aria-labelledby="factors-title">
          {" "}
          <div className="container">
            {" "}
            <header className="section-head center reveal">
              {" "}
              <p className="eyebrow">What shapes the fee</p>{" "}
              <h2 id="factors-title">Pricing Depends on Your Trip</h2>{" "}
              <p className="section-lead">
                {" "}
                Every itinerary is custom. These are the main things that
                influence the planning fee — we'll always confirm the number
                before you commit.{" "}
              </p>{" "}
            </header>{" "}
            <ul className="pricing-factors">
              {" "}
              <li className="pricing-factor reveal">
                {" "}
                <h3>Number of people</h3>{" "}
                <p>
                  Solo, couple, family or a larger group — coordination and
                  options change with group size.
                </p>{" "}
              </li>{" "}
              <li className="pricing-factor reveal">
                {" "}
                <h3>Visiting country</h3>{" "}
                <p>
                  Some destinations need deeper route research, visas awareness
                  and local transport planning.
                </p>{" "}
              </li>{" "}
              <li className="pricing-factor reveal">
                {" "}
                <h3>Number of days</h3>{" "}
                <p>
                  A long weekend and a three-week multi-city trip aren't the
                  same research load.
                </p>{" "}
              </li>{" "}
              <li className="pricing-factor reveal">
                {" "}
                <h3>{"Climate & season"}</h3>{" "}
                <p>
                  Peak seasons, weather windows and festival timing affect
                  pacing and backup options.
                </p>{" "}
              </li>{" "}
              <li className="pricing-factor reveal">
                {" "}
                <h3>Travel style</h3>{" "}
                <p>
                  Relaxed vs packed days, food focus, adventure, culture — the
                  plan follows your vibe.
                </p>{" "}
              </li>{" "}
              <li className="pricing-factor reveal">
                {" "}
                <h3>Complexity</h3>{" "}
                <p>
                  Multi-country hops, remote areas or first-time international
                  travel may need more structure.
                </p>{" "}
              </li>{" "}
            </ul>{" "}
          </div>{" "}
        </section>{" "}
        <section
          className="section section-forest"
          aria-labelledby="compare-title"
        >
          {" "}
          <div className="container">
            {" "}
            <header className="section-head center reveal">
              {" "}
              <p className="eyebrow light">Agency vs self-planned</p>{" "}
              <h2 id="compare-title">Agencies Often Charge in Lakhs</h2>{" "}
              <p className="section-lead pricing-lead-light">
                {" "}
                A packaged trip from a travel agency can cost several times what
                you'd spend booking the same trip yourself — sometimes around{" "}
                <strong>4×</strong> the real underlying cost — because
                commissions and markups sit on top of flights, hotels and
                activities.{" "}
              </p>{" "}
            </header>{" "}
            <div className="pricing-compare">
              {" "}
              <article className="pricing-compare-card reveal">
                {" "}
                <p className="pricing-compare-label">
                  Typical agency package
                </p>{" "}
                <h3>Lakhs on the quote</h3>{" "}
                <p>
                  {" "}
                  You pay a big all-in number. Bookings, margins and planning
                  are bundled — less visibility into what each piece actually
                  costs.{" "}
                </p>{" "}
              </article>{" "}
              <article className="pricing-compare-card pricing-compare-card-accent reveal">
                {" "}
                <p className="pricing-compare-label">
                  With BackpackYourTrip
                </p>{" "}
                <h3>Plan fee from ₹5,000 · you book the rest</h3>{" "}
                <p>
                  {" "}
                  We design the itinerary — including apps, packing,
                  eSIM/SIM/roaming tips and forex hacks. You book flights, stays
                  and tickets at real prices. Keep control — and the savings
                  packages usually absorb.{" "}
                </p>{" "}
              </article>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className="section" aria-labelledby="pricing-cta-title">
          {" "}
          <div className="container narrow pricing-close reveal">
            {" "}
            <h2 id="pricing-cta-title">
              Ready to talk through your trip?
            </h2>{" "}
            <p>
              {" "}
              Start with a free consultation. If the destination feels right,
              we'll share a clear planning fee before any paid work begins.{" "}
            </p>{" "}
            <div className="pricing-close-actions">
              {" "}
              <a className="btn btn-primary" href="/contact">
                Plan My Trip
              </a>{" "}
              <a className="btn btn-ghost dark" href="/how-it-works">
                See how it works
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
