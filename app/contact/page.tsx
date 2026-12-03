import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: {
    absolute: "Plan My Trip | Contact Vacation Planner | BackpackYourTrip",
  },
  description:
    "Start your vacation or trip plan today. Share destination ideas, dates, travellers and budget — BackpackYourTrip will craft your personalised holiday itinerary.",
  keywords:
    "vacation planner, trip planner, travel planner, holiday planner, custom itinerary, personalised travel planning, trip planning service, vacation itinerary, travel itinerary planner, backpack your trip, BackpackYourTrip, plan my trip, contact travel planner, book vacation planner, trip consultation",
  authors: [
    {
      name: "BackpackYourTrip",
    },
  ],
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  alternates: {
    canonical: "https://backpackyourtrip.com/contact",
  },
  openGraph: {
    type: "website",
    siteName: "BackpackYourTrip",
    locale: "en_IN",
    url: "https://backpackyourtrip.com/contact",
    title: "Plan My Trip | Contact Vacation Planner | BackpackYourTrip",
    description:
      "Start your vacation or trip plan today. Share destination ideas, dates, travellers and budget — BackpackYourTrip will craft your personalised holiday itinerary.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80",
        alt: "Scenic mountain road winding through a dramatic landscape",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Plan My Trip | Contact Vacation Planner | BackpackYourTrip",
    description:
      "Start your vacation or trip plan today. Share destination ideas, dates, travellers and budget — BackpackYourTrip will craft your personalised holiday itinerary.",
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
            <a href="/pricing">Pricing</a> <a href="/about">About Us</a>{" "}
            <a href="/blog">Blog</a>{" "}
            <a href="/contact" className="is-active" aria-current="page">
              Contact
            </a>{" "}
            <a href="/contact" className="btn btn-primary btn-sm nav-cta">
              Plan My Trip
            </a>{" "}
          </nav>{" "}
        </div>{" "}
      </header>{" "}
      <main id="main">
        {" "}
        <section
          className="section"
          id="contact"
          aria-labelledby="contact-title"
        >
          {" "}
          <div className="container contact-grid">
            {" "}
            <div className="contact-intro reveal">
              {" "}
              <p className="eyebrow">Start planning</p>{" "}
              <h1 id="contact-title">Tell Us About Your Trip</h1>{" "}
              <p>
                {" "}
                Share a few details and we'll follow up to understand your
                preferences. Your enquiry is emailed straight to us when you
                submit.{" "}
              </p>{" "}
              <p className="contact-alt">
                {" "}
                Planning in a WhatsApp group?{" "}
                <a href="/chat-summary">Upload the chat export</a> for a trip
                brief you can edit and email us.{" "}
              </p>{" "}
              <ul className="contact-meta">
                {" "}
                <li>
                  {" "}
                  <span className="meta-label">Email</span>{" "}
                  <a
                    data-config="email-link"
                    href="mailto:backpackyourtrip@gmail.com"
                  >
                    {" "}
                    <span data-config="email">
                      backpackyourtrip@gmail.com
                    </span>{" "}
                  </a>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <span className="meta-label">Phone</span>{" "}
                  <a data-config="phone-link" href="tel:+918610546126">
                    {" "}
                    <span data-config="phone">+91 8610546126</span>{" "}
                  </a>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <span className="meta-label">Instagram</span>{" "}
                  <a
                    data-config="instagram-link"
                    href="https://instagram.com/backpack.yourtrip"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {" "}
                    <span data-config="instagram">@backpack.yourtrip</span>{" "}
                  </a>{" "}
                </li>{" "}
                <li>
                  {" "}
                  <span className="meta-label">Address</span>{" "}
                  <span data-config="address">
                    D1401, Casagrand Firstcity, Cheran nagar, Perumbakkam,
                    Chennai - 600100
                  </span>{" "}
                </li>{" "}
              </ul>{" "}
              <div className="contact-map">
                {" "}
                <iframe
                  title="Casagrand First City on Google Maps"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5489.448080113467!2d80.20518387636724!3d12.894660137414279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525bb7994a0449%3A0x40cd6d581e6fe257!2sCasagrand%20First%20City!5e1!3m2!1sen!2sin!4v1794059174096!5m2!1sen!2sin"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                ></iframe>{" "}
              </div>{" "}
            </div>{" "}
            <div className="form-panel reveal">
              {" "}
              <form className="enquiry-form" id="enquiry-form" noValidate>
                {" "}
                <div className="form-row">
                  {" "}
                  <div className="field">
                    {" "}
                    <label htmlFor="fullName">Full Name</label>{" "}
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                    />{" "}
                    <span
                      className="field-error"
                      data-error-for="fullName"
                    ></span>{" "}
                  </div>{" "}
                  <div className="field">
                    {" "}
                    <label htmlFor="email">Email Address</label>{" "}
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                    />{" "}
                    <span
                      className="field-error"
                      data-error-for="email"
                    ></span>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="form-row">
                  {" "}
                  <div className="field">
                    {" "}
                    <label htmlFor="whatsapp">WhatsApp Number</label>{" "}
                    <input
                      id="whatsapp"
                      name="whatsapp"
                      type="tel"
                      autoComplete="tel"
                      required
                      placeholder="+91…"
                    />{" "}
                    <span
                      className="field-error"
                      data-error-for="whatsapp"
                    ></span>{" "}
                  </div>{" "}
                  <div className="field">
                    {" "}
                    <label htmlFor="departureCity">Departure City</label>{" "}
                    <input
                      id="departureCity"
                      name="departureCity"
                      type="text"
                      required
                    />{" "}
                    <span
                      className="field-error"
                      data-error-for="departureCity"
                    ></span>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="field">
                  {" "}
                  <label htmlFor="destination">
                    Destination / Countries Interested In
                  </label>{" "}
                  <input
                    id="destination"
                    name="destination"
                    type="text"
                    required
                    placeholder={"e.g. Japan & South Korea"}
                  />{" "}
                  <span
                    className="field-error"
                    data-error-for="destination"
                  ></span>{" "}
                </div>{" "}
                <div className="form-row">
                  {" "}
                  <div className="field">
                    {" "}
                    <label htmlFor="travelDates">
                      Tentative Travel Dates
                    </label>{" "}
                    <input
                      id="travelDates"
                      name="travelDates"
                      type="text"
                      required
                      placeholder="e.g. Oct 2026 · 10 days"
                    />{" "}
                    <span
                      className="field-error"
                      data-error-for="travelDates"
                    ></span>{" "}
                  </div>{" "}
                  <div className="field">
                    {" "}
                    <label htmlFor="travellers">
                      Number of Travellers
                    </label>{" "}
                    <input
                      id="travellers"
                      name="travellers"
                      type="number"
                      min="1"
                      max="50"
                      required
                    />{" "}
                    <span
                      className="field-error"
                      data-error-for="travellers"
                    ></span>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="form-row">
                  {" "}
                  <div className="field">
                    {" "}
                    <label htmlFor="budget">Approximate Budget</label>{" "}
                    <input
                      id="budget"
                      name="budget"
                      type="text"
                      required
                      placeholder="e.g. ₹1.5–2L total"
                    />{" "}
                    <span
                      className="field-error"
                      data-error-for="budget"
                    ></span>{" "}
                  </div>{" "}
                  <div className="field">
                    {" "}
                    <label htmlFor="travelType">Travel Type</label>{" "}
                    <select id="travelType" name="travelType" required>
                      {" "}
                      <option value="">Select one</option>{" "}
                      <option value="Couple">Couple</option>{" "}
                      <option value="Honeymoon">Honeymoon</option>{" "}
                      <option value="Friends">Friends</option>{" "}
                      <option value="Family">Family</option>{" "}
                      <option value="Solo">Solo</option>{" "}
                    </select>{" "}
                    <span
                      className="field-error"
                      data-error-for="travelType"
                    ></span>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="field">
                  {" "}
                  <label htmlFor="notes">
                    Anything Else We Should Know?
                  </label>{" "}
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    placeholder="Interests, pace, must-sees, dietary needs…"
                  ></textarea>{" "}
                </div>{" "}
                <div className="form-honeypot" aria-hidden="true">
                  {" "}
                  <label htmlFor="enquiry-honey">Leave blank</label>{" "}
                  <input
                    id="enquiry-honey"
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                  />{" "}
                </div>{" "}
                <button className="btn btn-primary btn-block" type="submit">
                  Let's Plan My Trip
                </button>{" "}
                <p
                  className="form-status"
                  id="form-status"
                  role="status"
                  aria-live="polite"
                  hidden
                ></p>{" "}
                <p className="form-disclaimer">
                  We'll email your details to backpackyourtrip@gmail.com and
                  follow up soon.
                </p>{" "}
              </form>{" "}
              <div
                className="form-success"
                id="form-success"
                hidden
                aria-hidden="true"
                role="dialog"
                aria-modal="true"
                aria-labelledby="form-success-title"
              >
                <div className="form-success-dialog" tabIndex={-1}>
                  <button
                    className="form-success-close"
                    type="button"
                    data-close-success
                    aria-label="Close"
                  >
                    ×
                  </button>
                  <div className="success-mark" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M20 6 9 17l-5-5"></path>
                    </svg>
                  </div>
                  <h3 id="form-success-title">
                    Thanks — your enquiry is on its way.
                  </h3>
                  <p>
                    We&apos;ve received your details and will follow up by email
                    or WhatsApp shortly.
                  </p>
                  <button
                    className="btn btn-primary"
                    type="button"
                    data-close-success
                  >
                    Close
                  </button>
                </div>
              </div>{" "}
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
