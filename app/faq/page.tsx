import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { faqPageJsonLd, pageMetadata } from "@/lib/seo";

const FAQ_ITEMS = [
  {
    question: "Do you book flights, hotels or attraction tickets?",
    answer:
      "No. BackpackYourTrip provides research, planning and itinerary guidance. You make all bookings independently — flights, stays, transport and tickets remain in your control.",
  },
  {
    question: "Do you sell tour packages?",
    answer:
      "No. We do not sell fixed tour packages or group tours. Every itinerary is personalised around your preferences, interests and budget.",
  },
  {
    question: "What exactly do I receive?",
    answer:
      "A customised day-wise travel itinerary with destination and route planning, stay and area recommendations, attractions and experiences, transport guidance, budget tips, apps to download, packing lists, eSIM/SIM/roaming guidance and forex tips.",
  },
  {
    question: "Do you help with apps and packing?",
    answer:
      "Yes. With your plan we share destination-specific apps worth downloading and a practical packing list based on climate, season and your itinerary.",
  },
  {
    question: "Do you cover data plans and forex?",
    answer:
      "Yes. We share tips on eSIM, local SIM and roaming options for your destination, plus practical forex guidance.",
  },
  {
    question: "Who is this service for?",
    answer:
      "Couples and honeymooners, friends and groups, families, solo travellers, first-time international travellers and budget-conscious independent travellers who want a thoughtful plan without handing over booking control.",
  },
  {
    question: "Can you plan for any destination?",
    answer:
      "We plan for a wide range of destinations including South Korea, Japan, Thailand, Vietnam, Europe, Oman, India and more.",
  },
  {
    question: "How does the process start?",
    answer:
      "Fill in the enquiry form with your travel ideas, dates, group size and budget. We'll review your details and get in touch to understand your preferences before designing your plan.",
  },
  {
    question: "Will the itinerary be flexible?",
    answer:
      "Yes. Plans are designed to feel personal and usable — with a clear structure you can follow, and enough flexibility to adjust as you travel.",
  },
];

export const metadata: Metadata = pageMetadata({
  title:
    "Travel Planning FAQ | Trip & Vacation Planner Questions | BackpackYourTrip",
  description:
    "FAQ on vacation planning, custom itineraries, bookings, tour packages vs independent travel, who we plan for, destinations and how to start your trip plan.",
  path: "/faq",
  keywords:
    "vacation planner, trip planner, travel planner, holiday planner, custom itinerary, personalised travel planning, trip planning service, vacation itinerary, travel itinerary planner, backpack your trip, BackpackYourTrip, travel planning FAQ, itinerary questions, trip planner help, vacation planning questions",
});

export default function Page() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(FAQ_ITEMS)} />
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
          id="faq"
          aria-labelledby="faq-title"
        >
          {" "}
          <div className="container narrow">
            {" "}
            <header className="section-head center reveal">
              {" "}
              <p className="eyebrow">FAQ</p>{" "}
              <h1 id="faq-title">Questions, Answered</h1>{" "}
            </header>{" "}
            <div className="faq-list" data-faq>
              {" "}
              <details className="faq-item reveal">
                {" "}
                <summary>
                  Do you book flights, hotels or attraction tickets?
                </summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    No.{" "}
                    <span className="brand-name">
                      <span className="brand-part-a">Backpack</span>
                      <span className="brand-part-b">YourTrip</span>
                    </span>{" "}
                    provides research, planning and itinerary guidance. You make
                    all bookings independently — flights, stays, transport and
                    tickets remain in your control.
                  </p>{" "}
                </div>{" "}
              </details>{" "}
              <details className="faq-item reveal">
                {" "}
                <summary>Do you sell tour packages?</summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    No. We do not sell fixed tour packages or group tours. Every
                    itinerary is personalised around your preferences, interests
                    and budget.
                  </p>{" "}
                </div>{" "}
              </details>{" "}
              <details className="faq-item reveal">
                {" "}
                <summary>What exactly do I receive?</summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    A customised day-wise travel itinerary with destination and
                    route planning, stay and area recommendations, attractions
                    and experiences, transport guidance, budget tips, apps to
                    download, packing lists, eSIM/SIM/roaming guidance and forex
                    tips.
                  </p>{" "}
                </div>{" "}
              </details>{" "}
              <details className="faq-item reveal">
                {" "}
                <summary>Do you help with apps and packing?</summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    Yes. With your plan we share destination-specific apps worth
                    downloading (maps, transit, translation and other
                    essentials) and a practical packing list based on climate,
                    season and your itinerary.
                  </p>{" "}
                </div>{" "}
              </details>{" "}
              <details className="faq-item reveal">
                {" "}
                <summary>Do you cover data plans and forex?</summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    Yes. We share tips on eSIM, local SIM and roaming options
                    for your destination, plus practical forex hacks — like when
                    to exchange, card vs cash habits, and how to avoid weak
                    rates and unnecessary fees.
                  </p>{" "}
                </div>{" "}
              </details>{" "}
              <details className="faq-item reveal">
                {" "}
                <summary>Who is this service for?</summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    Couples and honeymooners, friends and groups, families, solo
                    travellers, first-time international travellers and
                    budget-conscious independent travellers who want a
                    thoughtful plan without handing over booking control.
                  </p>{" "}
                </div>{" "}
              </details>{" "}
              <details className="faq-item reveal">
                {" "}
                <summary>Can you plan for any destination?</summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    We plan for a wide range of destinations. Share where you're
                    interested in going — including destinations like South
                    Korea, Japan, Thailand, Vietnam, Europe, Oman and India —
                    and we'll guide you from there.
                  </p>{" "}
                </div>{" "}
              </details>{" "}
              <details className="faq-item reveal">
                {" "}
                <summary>How does the process start?</summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    Fill in the enquiry form with your travel ideas, dates,
                    group size and budget. We'll review your details and get in
                    touch to understand your preferences before designing your
                    plan.
                  </p>{" "}
                </div>{" "}
              </details>{" "}
              <details className="faq-item reveal">
                {" "}
                <summary>Will the itinerary be flexible?</summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    Yes. Plans are designed to feel personal and usable — with a
                    clear structure you can follow, and enough flexibility to
                    adjust as you travel.
                  </p>{" "}
                </div>{" "}
              </details>{" "}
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
