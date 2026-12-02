import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title:
    { absolute: "Travel Planning Services | Custom Itineraries & Trip Plans | BackpackYourTrip" },
  description:
    "Vacation and trip planning services: personalised itinerary design, destination & route planning, stay recommendations, attractions, transport guidance, budget tips and travel prep.",
  keywords:
    "vacation planner, trip planner, travel planner, holiday planner, custom itinerary, personalised travel planning, trip planning service, vacation itinerary, travel itinerary planner, backpack your trip, BackpackYourTrip, itinerary design, destination planning, stay recommendations, budget travel tips, route planning",
  authors: [
    {
      name: "BackpackYourTrip",
    },
  ],
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  alternates: {
    canonical: "https://backpackyourtrip.com/services",
  },
  openGraph: {
    type: "website",
    siteName: "BackpackYourTrip",
    locale: "en_IN",
    url: "https://backpackyourtrip.com/services",
    title:
      "Travel Planning Services | Custom Itineraries & Trip Plans | BackpackYourTrip",
    description:
      "Vacation and trip planning services: personalised itinerary design, destination & route planning, stay recommendations, attractions, transport guidance, budget tips and travel prep.",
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
      "Travel Planning Services | Custom Itineraries & Trip Plans | BackpackYourTrip",
    description:
      "Vacation and trip planning services: personalised itinerary design, destination & route planning, stay recommendations, attractions, transport guidance, budget tips and travel prep.",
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
            <a href="/services" className="is-active" aria-current="page">
              Our Services
            </a>{" "}
            <a href="/destinations">Destinations</a>{" "}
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
          id="services"
          aria-labelledby="services-title"
        >
          {" "}
          <div className="container">
            {" "}
            <header className="section-head center reveal">
              {" "}
              <p className="eyebrow">
                {" "}
                Our services{" "}
                <svg
                  className="doodle doodle-inline"
                  viewBox="0 0 48 36"
                  aria-hidden="true"
                  fill="none"
                >
                  {" "}
                  <rect
                    x="4"
                    y="6"
                    width={28}
                    height={24}
                    rx="3"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  ></rect>{" "}
                  <path
                    d="M10 14h16M10 20h12M10 26h8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  ></path>{" "}
                  <path d="M36 10l6 4-6 4v-8z" fill="currentColor"></path>{" "}
                </svg>{" "}
              </p>{" "}
              <h1 id="services-title">
                Everything You Need to{" "}
                <span className="hl">Plan Your Trip</span>
              </h1>{" "}
              <svg
                className="doodle doodle-under-head"
                viewBox="0 0 120 36"
                aria-hidden="true"
                fill="none"
              >
                {" "}
                <path
                  className="scribble-path"
                  d="M8 22c16-12 28-16 40-8 10 7 18 12 32 6 14-6 24-12 40-10"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                ></path>{" "}
              </svg>{" "}
              <p className="section-lead">
                {" "}
                From the first destination shortlist to a polished day-wise
                itinerary — research, recommendations and practical guidance in
                one plan.{" "}
              </p>{" "}
            </header>{" "}
            <ul className="service-grid">
              {" "}
              <li className="service-card reveal">
                {" "}
                <div className="service-card-top">
                  {" "}
                  <span className="service-icon" aria-hidden="true">
                    {" "}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    >
                      <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"></path>
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    01
                  </span>{" "}
                </div>{" "}
                <h3>Personalised Itinerary Design</h3>{" "}
                <p>
                  A day-wise plan shaped around your pace, interests and travel
                  style.
                </p>{" "}
              </li>{" "}
              <li className="service-card reveal">
                {" "}
                <div className="service-card-top">
                  {" "}
                  <span className="service-icon" aria-hidden="true">
                    {" "}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    >
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M12 3c2.5 3 4 6 4 9s-1.5 6-4 9c-2.5-3-4-6-4-9s1.5-6 4-9z"></path>
                      <path d="M3 12h18"></path>
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    02
                  </span>{" "}
                </div>{" "}
                <h3>{"Destination & Route Planning"}</h3>{" "}
                <p>
                  Sensible routes, city combinations and travel flow that feel
                  natural — not rushed.
                </p>{" "}
              </li>{" "}
              <li className="service-card reveal">
                {" "}
                <div className="service-card-top">
                  {" "}
                  <span className="service-icon" aria-hidden="true">
                    {" "}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    >
                      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"></path>
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    03
                  </span>{" "}
                </div>{" "}
                <h3>{"Stay & Location Recommendations"}</h3>{" "}
                <p>
                  Neighbourhoods and stay areas that match your vibe, budget and
                  daily plans.
                </p>{" "}
              </li>{" "}
              <li className="service-card reveal">
                {" "}
                <div className="service-card-top">
                  {" "}
                  <span className="service-icon" aria-hidden="true">
                    {" "}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    >
                      <path d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11z"></path>
                      <circle cx="12" cy="10" r="2.5"></circle>
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    04
                  </span>{" "}
                </div>{" "}
                <h3>{"Attractions & Experiences"}</h3>{" "}
                <p>
                  Curated sights, food stops and experiences worth your time —
                  and skips that aren't.
                </p>{" "}
              </li>{" "}
              <li className="service-card reveal">
                {" "}
                <div className="service-card-top">
                  {" "}
                  <span className="service-icon" aria-hidden="true">
                    {" "}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    >
                      <rect x="3" y="5" width={18} height={14} rx="2"></rect>
                      <path d="M3 10h18M8 15h2"></path>
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    05
                  </span>{" "}
                </div>{" "}
                <h3>{"Transport & Connectivity Guidance"}</h3>{" "}
                <p>
                  How to move between places — trains, buses, transfers and
                  local options explained clearly.
                </p>{" "}
              </li>{" "}
              <li className="service-card reveal">
                {" "}
                <div className="service-card-top">
                  {" "}
                  <span className="service-icon" aria-hidden="true">
                    {" "}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    >
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M12 7v10M9.5 9.5c.5-1 1.5-1.5 2.5-1.5s2 .7 2 2-1 1.7-2.5 2.2-2.5 1.2-2.5 2.5c0 1.2 1 2 2.5 2s2-.5 2.5-1.5"></path>
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    06
                  </span>{" "}
                </div>{" "}
                <h3>{"Budget & Money-Saving Tips"}</h3>{" "}
                <p>
                  Practical ways to stretch your budget — including
                  forex-friendly tips — without compromising the trip you want.
                </p>{" "}
              </li>{" "}
              <li className="service-card reveal">
                {" "}
                <div className="service-card-top">
                  {" "}
                  <span className="service-icon" aria-hidden="true">
                    {" "}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    >
                      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"></path>
                      <path d="M14 3v5h5M9 13h6M9 17h4"></path>
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    07
                  </span>{" "}
                </div>{" "}
                <h3>{"Visa & Travel Preparation Guidance"}</h3>{" "}
                <p>
                  Preparation pointers so you know what to check before you go —
                  including apps to download and what to pack.
                </p>{" "}
              </li>{" "}
              <li className="service-card reveal">
                {" "}
                <div className="service-card-top">
                  {" "}
                  <span className="service-icon" aria-hidden="true">
                    {" "}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    >
                      <rect x="6" y="2" width={12} height={20} rx="2"></rect>
                      <path d="M10 18h4"></path>
                      <circle cx="12" cy="9" r="2.5"></circle>
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    08
                  </span>{" "}
                </div>{" "}
                <h3>Apps to Download</h3>{" "}
                <p>
                  We'll tell you which apps matter for your destination — maps,
                  transit, translation, bookings and local essentials.
                </p>{" "}
              </li>{" "}
              <li className="service-card reveal">
                {" "}
                <div className="service-card-top">
                  {" "}
                  <span className="service-icon" aria-hidden="true">
                    {" "}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    >
                      <path d="M6 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"></path>
                      <rect x="3" y="8" width={18} height={12} rx="2"></rect>
                      <path d="M9 13h6"></path>
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    09
                  </span>{" "}
                </div>{" "}
                <h3>What to Pack</h3>{" "}
                <p>
                  A practical packing list shaped by climate, season and your
                  itinerary — so you leave ready, not overloaded.
                </p>{" "}
              </li>{" "}
              <li className="service-card reveal">
                {" "}
                <div className="service-card-top">
                  {" "}
                  <span className="service-icon" aria-hidden="true">
                    {" "}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    >
                      <rect x="5" y="2" width={14} height={20} rx="2"></rect>
                      <path d="M9 6h6M12 17v.01"></path>
                      <path d="M8 10h8M8 13h5"></path>
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    10
                  </span>{" "}
                </div>{" "}
                <h3>{"eSIM, SIM & Roaming Tips"}</h3>{" "}
                <p>
                  Clear guidance on eSIM vs local SIM vs roaming — what usually
                  works best for your destination and trip length.
                </p>{" "}
              </li>{" "}
              <li className="service-card reveal">
                {" "}
                <div className="service-card-top">
                  {" "}
                  <span className="service-icon" aria-hidden="true">
                    {" "}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                    >
                      <circle cx="12" cy="12" r="9"></circle>
                      <path d="M12 7v10M9.5 9.5c.5-1 1.5-1.5 2.5-1.5s2 .7 2 2-1 1.7-2.5 2.2-2.5 1.2-2.5 2.5c0 1.2 1 2 2.5 2s2-.5 2.5-1.5"></path>
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    11
                  </span>{" "}
                </div>{" "}
                <h3>Forex Hacks</h3>{" "}
                <p>
                  Practical currency tips — when to exchange, card vs cash
                  habits, and simple ways to avoid weak rates and junk fees.
                </p>{" "}
              </li>{" "}
            </ul>{" "}
            <aside
              className="prep-callout reveal"
              aria-labelledby="prep-callout-title"
            >
              {" "}
              <p className="eyebrow">Before you travel</p>{" "}
              <h2 id="prep-callout-title">We Don't Stop at the Itinerary</h2>{" "}
              <p>
                {" "}
                Along with your day-wise plan, we'll tell you{" "}
                <strong>what apps to download</strong>,{" "}
                <strong>what to pack</strong>, tips for{" "}
                <strong>eSIM / SIM / roaming data</strong>, and{" "}
                <strong>forex hacks</strong> — so connectivity and money aren't
                left to last-minute guesswork.{" "}
              </p>{" "}
            </aside>{" "}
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
