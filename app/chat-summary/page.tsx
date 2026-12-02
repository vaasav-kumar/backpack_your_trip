import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import Script from "next/script";

export const metadata: Metadata = {
  title:
    { absolute: "Share Group Chat Trip Summary | Vacation Planner Intake | BackpackYourTrip" },
  description:
    "Upload a WhatsApp group chat export, generate a trip-planning summary, and share it with BackpackYourTrip to start your vacation itinerary.",
  keywords:
    "vacation planner, trip planner, travel planner, holiday planner, custom itinerary, personalised travel planning, trip planning service, vacation itinerary, travel itinerary planner, backpack your trip, BackpackYourTrip, group trip planner, WhatsApp trip summary, vacation planning intake, group holiday planning",
  authors: [
    {
      name: "BackpackYourTrip",
    },
  ],
  robots:
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
  alternates: {
    canonical: "https://backpackyourtrip.com/chat-summary",
  },
  openGraph: {
    type: "website",
    siteName: "BackpackYourTrip",
    locale: "en_IN",
    url: "https://backpackyourtrip.com/chat-summary",
    title:
      "Share Group Chat Trip Summary | Vacation Planner Intake | BackpackYourTrip",
    description:
      "Upload a WhatsApp group chat export, generate a trip-planning summary, and share it with BackpackYourTrip to start your vacation itinerary.",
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
      "Share Group Chat Trip Summary | Vacation Planner Intake | BackpackYourTrip",
    description:
      "Upload a WhatsApp group chat export, generate a trip-planning summary, and share it with BackpackYourTrip to start your vacation itinerary.",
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
          className="section chat-summary-page"
          aria-labelledby="chat-title"
        >
          {" "}
          <div className="container chat-summary-layout">
            {" "}
            <div className="chat-summary-intro reveal">
              {" "}
              <p className="eyebrow">Group planning</p>{" "}
              <h1 id="chat-title">Turn Your WhatsApp Chat Into a Trip Brief</h1>{" "}
              <p>
                {" "}
                Export your customer or friends group chat from WhatsApp, upload
                the .txt file here, and we'll draft a planning summary. Edit
                anything in the editor, then email it to us.{" "}
              </p>{" "}
              <ol className="chat-howto">
                {" "}
                <li>
                  {" "}
                  <strong>On WhatsApp</strong> Open the group → menu → More /
                  Export chat → <em>Without media</em> → save the .txt
                  file.{" "}
                </li>{" "}
                <li>
                  {" "}
                  <strong>Upload here</strong> Drop the file below. Processing
                  stays on your device until you choose to email.{" "}
                </li>{" "}
                <li>
                  {" "}
                  <strong>{"Edit & send"}</strong> Tweak the summary, add your
                  name, and open your mail app to send it to us.{" "}
                </li>{" "}
              </ol>{" "}
              <p className="chat-privacy">
                {" "}
                Your chat is summarised in the browser. Nothing is uploaded to
                our servers from this page.{" "}
              </p>{" "}
            </div>{" "}
            <div className="chat-summary-panel reveal">
              {" "}
              <div
                className="chat-dropzone"
                data-chat-dropzone
                tabIndex={0}
                role="button"
                aria-label="Upload WhatsApp chat export"
              >
                {" "}
                <input
                  type="file"
                  accept=".txt,text/plain"
                  data-chat-file
                  className="sr-only"
                  id="chat-file"
                />{" "}
                <div className="chat-dropzone-inner">
                  {" "}
                  <span className="chat-drop-icon" aria-hidden="true">
                    {" "}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    >
                      {" "}
                      <path
                        d="M12 16V4m0 0 4 4m-4-4-4 4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>{" "}
                      <path
                        d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"
                        strokeLinecap="round"
                      ></path>{" "}
                    </svg>{" "}
                  </span>{" "}
                  <p className="chat-drop-title">
                    Drop WhatsApp .txt export here
                  </p>{" "}
                  <p className="chat-drop-sub">or</p>{" "}
                  <button
                    className="btn btn-primary btn-sm"
                    type="button"
                    data-chat-browse
                  >
                    Choose file
                  </button>{" "}
                  <p className="chat-drop-hint">
                    .txt only · export without media · max 8 MB
                  </p>{" "}
                </div>{" "}
              </div>{" "}
              <p
                className="chat-status"
                data-chat-status
                aria-live="polite"
              ></p>{" "}
              <p className="chat-error" data-chat-error hidden role="alert"></p>{" "}
              <div className="chat-results" data-chat-results hidden>
                {" "}
                <ul className="chat-stats" data-chat-stats></ul>{" "}
                <div className="field">
                  {" "}
                  <label htmlFor="chat-editor">Summary editor</label>{" "}
                  <p className="chat-editor-help">
                    Update destinations, dates, budget or notes before sending.
                  </p>{" "}
                  <textarea
                    id="chat-editor"
                    className="chat-editor"
                    data-chat-editor
                    rows={18}
                    spellCheck="true"
                  ></textarea>{" "}
                  <span className="chat-chars" data-chat-chars>
                    0 characters
                  </span>{" "}
                </div>{" "}
                <div className="form-row">
                  {" "}
                  <div className="field">
                    {" "}
                    <label htmlFor="customerName">
                      Your name <span className="optional">(optional)</span>
                    </label>{" "}
                    <input
                      id="customerName"
                      name="customerName"
                      type="text"
                      autoComplete="name"
                      placeholder="So we know who to reply to"
                    />{" "}
                  </div>{" "}
                  <div className="field">
                    {" "}
                    <label htmlFor="customerEmail">
                      Your email <span className="optional">(optional)</span>
                    </label>{" "}
                    <input
                      id="customerEmail"
                      name="customerEmail"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                    />{" "}
                  </div>{" "}
                </div>{" "}
                <div className="chat-actions">
                  {" "}
                  <button
                    className="btn btn-primary"
                    type="button"
                    data-chat-send
                  >
                    Email summary to us
                  </button>{" "}
                  <button
                    className="btn btn-ghost"
                    type="button"
                    data-chat-copy
                  >
                    Copy summary
                  </button>{" "}
                  <button
                    className="btn btn-ghost"
                    type="button"
                    data-chat-reset
                  >
                    Start over
                  </button>{" "}
                </div>{" "}
                <p className="form-disclaimer">
                  {" "}
                  “Email summary” opens your mail app addressed to{" "}
                  <span data-config="email">backpackyourtrip@gmail.com</span>.
                  Review the draft there, then hit send.{" "}
                </p>{" "}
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
      <Script src="/chat-summary.js" strategy="afterInteractive" />
    </>
  );
}
