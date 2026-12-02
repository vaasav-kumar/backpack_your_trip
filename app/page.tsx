import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { TempleNightHero } from "@/components/TempleNightHero";
import {
  DEFAULT_OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  homePageJsonLd,
  pageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "BackpackYourTrip | Vacation Planner & Custom Trip Itineraries",
  description: SITE_DESCRIPTION,
  path: "/",
  keywords: SITE_KEYWORDS,
  image: DEFAULT_OG_IMAGE,
});

export default function Page() {
  return (
    <>
      <JsonLd data={homePageJsonLd()} />
      <a className="skip-link" href="#intro">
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
            <a href="/" className="is-active" aria-current="page">
              Home
            </a>{" "}
            <a href="/how-it-works">How It Works</a>{" "}
            <a href="/services">Our Services</a>{" "}
            <a href="/destinations">Destinations</a>{" "}
            <a href="/pricing">Pricing</a> <a href="/about">About Us</a>{" "}
            <a href="/blog">Blog</a> <a href="/contact">Contact</a>{" "}
            <a className="btn btn-primary btn-sm nav-cta" href="/contact">
              Plan My Trip
            </a>{" "}
          </nav>{" "}
        </div>{" "}
      </header>{" "}
      <main id="top">
        {" "}
        {/* HERO */}{" "}
        <section className="hero" aria-labelledby="hero-brand">
          {" "}
          <div className="hero-media" aria-hidden="true">
            {" "}
            <img
              className="hero-img hero-img-main"
              src="/assets/hwadam-autumn.jpg"
              alt=""
              width={1600}
              height={2844}
              fetchPriority="high"
            />{" "}
            <TempleNightHero /> <div className="hero-veil"></div>{" "}
          </div>{" "}
          <div className="hero-doodles" aria-hidden="true">
            {" "}
            <svg
              className="doodle doodle-hero doodle-hero-compass"
              viewBox="0 0 72 72"
              fill="none"
            >
              {" "}
              <circle
                cx="36"
                cy="36"
                r="28"
                stroke="currentColor"
                strokeWidth="2.2"
              ></circle>{" "}
              <circle cx="36" cy="36" r="4" fill="currentColor"></circle>{" "}
              <path
                d="M36 12v8M36 52v8M12 36h8M52 36h8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              ></path>{" "}
              <path
                d="M36 22l6 14-6 6-6-6 6-14z"
                fill="currentColor"
                fillOpacity="0.35"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              ></path>{" "}
              <path
                d="M36 50l-4-10h8l-4 10z"
                fill="#f89008"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              ></path>{" "}
            </svg>{" "}
            <svg
              className="doodle doodle-hero doodle-hero-bag"
              viewBox="0 0 64 56"
              fill="none"
            >
              {" "}
              <rect
                x="8"
                y="14"
                width={48}
                height={34}
                rx="6"
                stroke="currentColor"
                strokeWidth="2.2"
              ></rect>{" "}
              <path
                d="M22 14V10a10 10 0 0 1 20 0v4"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              ></path>{" "}
              <path d="M8 28h48" stroke="currentColor" strokeWidth="2"></path>{" "}
              <circle cx="20" cy="38" r="2.5" fill="#f89008"></circle>{" "}
              <circle cx="44" cy="38" r="2.5" fill="currentColor"></circle>{" "}
            </svg>{" "}
            <svg
              className="doodle doodle-hero doodle-hero-path"
              viewBox="0 0 160 48"
              fill="none"
            >
              {" "}
              <path
                d="M4 36c18-22 34-28 52-18 14 8 20 24 40 20 16-3 28-18 50-22 6-1 10 0 14 3"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeDasharray="2 9"
              ></path>{" "}
              <circle cx="4" cy="36" r="3.5" fill="#f89008"></circle>{" "}
              <circle
                cx="156"
                cy="16"
                r="3.5"
                fill="currentColor"
              ></circle>{" "}
            </svg>{" "}
          </div>{" "}
          <div className="hero-content">
            {" "}
            <p
              className="hero-brand anim-rise"
              id="hero-brand"
              style={{ "--d": "0" } as CSSProperties}
            >
              {" "}
              <span className="brand-name">
                <span className="brand-part-a">Backpack</span>
                <span className="brand-part-b">YourTrip</span>
              </span>{" "}
            </p>{" "}
            <h1 className="hero-title">
              {" "}
              <span
                className="anim-rise"
                style={{ "--d": "1" } as CSSProperties}
              >
                Your <span className="hl hl-cream">Dream Trip</span>.
              </span>
              <br />{" "}
              <span
                className="anim-rise"
                style={{ "--d": "2" } as CSSProperties}
              >
                <span className="hl hl-cream">Perfectly Planned</span>.
              </span>{" "}
            </h1>{" "}
            <p
              className="hero-sub anim-rise"
              style={{ "--d": "3" } as CSSProperties}
            >
              {" "}
              Your vacation planner for independent travel. Tell us where you
              want to go, what you love and how much you want to spend — we'll
              craft a personalised trip itinerary you can book yourself.{" "}
            </p>{" "}
            <p
              className="hero-tagline anim-rise"
              style={{ "--d": "4" } as CSSProperties}
            >
              {" "}
              <span className="tag-pulse">You Dream.</span>{" "}
              <span
                className="tag-pulse"
                style={{ "--d": "1" } as CSSProperties}
              >
                We Plan.
              </span>{" "}
              <span
                className="tag-pulse"
                style={{ "--d": "2" } as CSSProperties}
              >
                You Travel.
              </span>{" "}
            </p>{" "}
            <div
              className="hero-actions anim-rise"
              style={{ "--d": "5" } as CSSProperties}
            >
              {" "}
              <a className="btn btn-primary" href="#contact">
                Plan My Trip
              </a>{" "}
              <a className="btn btn-ghost" href="#how-it-works">
                How It Works
              </a>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        {/* INTRO */}{" "}
        <section
          className="section intro"
          id="intro"
          aria-labelledby="intro-title"
        >
          {" "}
          <div className="container intro-grid">
            {" "}
            <div className="intro-copy reveal">
              {" "}
              <p className="eyebrow">
                {" Vacation & trip planning studio "}
                <svg
                  className="doodle doodle-inline doodle-spin-slow"
                  viewBox="0 0 40 40"
                  aria-hidden="true"
                  fill="none"
                >
                  {" "}
                  <path
                    d="M20 2v10M20 28v10M2 20h10M28 20h10M8 8l7 7M25 25l7 7M32 8l-7 7M15 25l-7 7"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  ></path>{" "}
                </svg>{" "}
              </p>{" "}
              <h2 id="intro-title">
                {" "}
                <span className="hl">Travel More</span>.{" "}
                <span className="hl">Stress Less</span>.{" "}
                <span className="hl">Plan Better</span>.{" "}
              </h2>{" "}
              <svg
                className="doodle doodle-scribble"
                viewBox="0 0 220 28"
                aria-hidden="true"
                fill="none"
              >
                {" "}
                <path
                  className="scribble-path"
                  d="M4 18c28-14 48-16 72-6 22 9 34 14 58 6 26-9 48-16 82-8"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                ></path>{" "}
              </svg>{" "}
              <p>
                {" "}
                Dreaming of a holiday is easy. Building the trip plan is not.
                Hours disappear into destination research, transport options,
                neighbourhood choices, attraction timings and budget trade-offs
                — and you still second-guess whether the route makes sense.{" "}
              </p>{" "}
              <p>
                {" "}
                <span className="brand-name">
                  <span className="brand-part-a">Backpack</span>
                  <span className="brand-part-b">YourTrip</span>
                </span>{" "}
                is your personalised vacation planner and itinerary-planning
                studio. We study your preferences, interests and budget, then
                craft a clear{" "}
                <span className="hl">day-wise trip itinerary</span> so you can
                book and travel with confidence — independently, on your own
                terms.{" "}
              </p>{" "}
              <p className="intro-note">
                {" "}
                We do not sell tour packages. We do not book flights, hotels or
                tickets. You make every booking. We provide the research,
                structure and guidance.{" "}
              </p>{" "}
            </div>{" "}
            <figure className="intro-media reveal has-doodles">
              {" "}
              <div className="media-frame">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80"
                  }
                  alt="Traveller overlooking a misty mountain valley with a backpack"
                  width={1200}
                  height={1500}
                  loading="lazy"
                />{" "}
              </div>{" "}
              <svg
                className="doodle doodle-float doodle-backpack"
                viewBox="0 0 56 64"
                aria-hidden="true"
                fill="none"
              >
                {" "}
                <rect
                  x="12"
                  y="18"
                  width={32}
                  height={38}
                  rx="8"
                  stroke="currentColor"
                  strokeWidth="2.4"
                ></rect>{" "}
                <path
                  d="M20 18V13a8 8 0 0 1 16 0v5"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                ></path>{" "}
                <path
                  d="M12 34H8M44 34h4"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                ></path>{" "}
                <path
                  d="M22 48c2.5-4 5.5-6 6-6s3.5 2 6 6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                ></path>{" "}
                <circle cx="22" cy="48" r="2.2" fill="currentColor"></circle>{" "}
                <circle cx="28" cy="42" r="2.2" fill="currentColor"></circle>{" "}
                <circle cx="34" cy="48" r="2.8" fill="#f89008"></circle>{" "}
              </svg>{" "}
              <svg
                className="doodle doodle-float doodle-plane"
                viewBox="0 0 96 48"
                aria-hidden="true"
                fill="none"
              >
                {" "}
                <path
                  d="M4 30c8-2 14-10 22-12 7-2 12 2 18 4 8 3 14-1 22-6 6-4 12-8 20-7"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray="2 7"
                ></path>{" "}
                <path
                  d="M68 12l18 4-8 10-6-2 2-6-6-6z"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  fill="currentColor"
                  fillOpacity="0.15"
                ></path>{" "}
                <path
                  d="M78 18l10-2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                ></path>{" "}
              </svg>{" "}
              <svg
                className="doodle doodle-float doodle-mountains"
                viewBox="0 0 80 48"
                aria-hidden="true"
                fill="none"
              >
                {" "}
                <path
                  d="M4 40L28 12l14 16 10-10 24 22H4z"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  fill="currentColor"
                  fillOpacity="0.08"
                ></path>{" "}
                <path
                  d="M28 12l6 8"
                  stroke="#f89008"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                ></path>{" "}
                <circle
                  cx="62"
                  cy="10"
                  r="5"
                  stroke="#f89008"
                  strokeWidth="2"
                ></circle>{" "}
              </svg>{" "}
            </figure>{" "}
          </div>{" "}
        </section>{" "}
        {/* SERVICES */}{" "}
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
              <h2 id="services-title">
                {" "}
                Everything You Need to{" "}
                <span className="hl">Plan Your Trip</span>{" "}
              </h2>{" "}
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
                      {" "}
                      <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"></path>{" "}
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    01
                  </span>{" "}
                </div>{" "}
                <h3>Personalised Itinerary Design</h3>{" "}
                <p>
                  {" "}
                  A day-wise plan shaped around your pace, interests and travel
                  style.{" "}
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
                      {" "}
                      <circle cx="12" cy="12" r="9"></circle>{" "}
                      <path d="M12 3c2.5 3 4 6 4 9s-1.5 6-4 9c-2.5-3-4-6-4-9s1.5-6 4-9z"></path>{" "}
                      <path d="M3 12h18"></path>{" "}
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    02
                  </span>{" "}
                </div>{" "}
                <h3>{"Destination & Route Planning"}</h3>{" "}
                <p>
                  {" "}
                  Sensible routes, city combinations and travel flow that feel
                  natural — not rushed.{" "}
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
                      {" "}
                      <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"></path>{" "}
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    03
                  </span>{" "}
                </div>{" "}
                <h3>{"Stay & Location Recommendations"}</h3>{" "}
                <p>
                  {" "}
                  Neighbourhoods and stay areas that match your vibe, budget and
                  daily plans.{" "}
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
                      {" "}
                      <path d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11z"></path>{" "}
                      <circle cx="12" cy="10" r="2.5"></circle>{" "}
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    04
                  </span>{" "}
                </div>{" "}
                <h3>{"Attractions & Experiences"}</h3>{" "}
                <p>
                  {" "}
                  Curated sights, food stops and experiences worth your time —
                  and skips that aren't.{" "}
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
                      {" "}
                      <rect
                        x="3"
                        y="5"
                        width={18}
                        height={14}
                        rx="2"
                      ></rect>{" "}
                      <path d="M3 10h18M8 15h2"></path>{" "}
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    05
                  </span>{" "}
                </div>{" "}
                <h3>{"Transport & Connectivity Guidance"}</h3>{" "}
                <p>
                  {" "}
                  How to move between places — trains, buses, transfers and
                  local options explained clearly.{" "}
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
                      {" "}
                      <circle cx="12" cy="12" r="9"></circle>{" "}
                      <path d="M12 7v10M9.5 9.5c.5-1 1.5-1.5 2.5-1.5s2 .7 2 2-1 1.7-2.5 2.2-2.5 1.2-2.5 2.5c0 1.2 1 2 2.5 2s2-.5 2.5-1.5"></path>{" "}
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    06
                  </span>{" "}
                </div>{" "}
                <h3>{"Budget & Money-Saving Tips"}</h3>{" "}
                <p>
                  {" "}
                  Practical ways to stretch your budget — including
                  forex-friendly tips — without compromising the trip you
                  want.{" "}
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
                      {" "}
                      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"></path>{" "}
                      <path d="M14 3v5h5M9 13h6M9 17h4"></path>{" "}
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    07
                  </span>{" "}
                </div>{" "}
                <h3>{"Visa & Travel Preparation Guidance"}</h3>{" "}
                <p>
                  {" "}
                  Preparation pointers so you know what to check before you go —
                  including apps to download and what to pack.{" "}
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
                      {" "}
                      <rect
                        x="6"
                        y="2"
                        width={12}
                        height={20}
                        rx="2"
                      ></rect>{" "}
                      <path d="M10 18h4"></path>{" "}
                      <circle cx="12" cy="9" r="2.5"></circle>{" "}
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    08
                  </span>{" "}
                </div>{" "}
                <h3>Apps to Download</h3>{" "}
                <p>
                  {" "}
                  We'll tell you which apps matter for your destination — maps,
                  transit, translation, bookings and local essentials.{" "}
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
                      {" "}
                      <path d="M6 8V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"></path>{" "}
                      <rect x="3" y="8" width={18} height={12} rx="2"></rect>{" "}
                      <path d="M9 13h6"></path>{" "}
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    09
                  </span>{" "}
                </div>{" "}
                <h3>What to Pack</h3>{" "}
                <p>
                  {" "}
                  A practical packing list shaped by climate, season and your
                  itinerary — so you leave ready, not overloaded.{" "}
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
                      {" "}
                      <rect
                        x="5"
                        y="2"
                        width={14}
                        height={20}
                        rx="2"
                      ></rect>{" "}
                      <path d="M9 6h6M12 17v.01"></path>{" "}
                      <path d="M8 10h8M8 13h5"></path>{" "}
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    10
                  </span>{" "}
                </div>{" "}
                <h3>{"eSIM, SIM & Roaming Tips"}</h3>{" "}
                <p>
                  {" "}
                  Clear guidance on eSIM vs local SIM vs roaming — what usually
                  works best for your destination and trip length.{" "}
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
                      {" "}
                      <circle cx="12" cy="12" r="9"></circle>{" "}
                      <path d="M12 7v10M9.5 9.5c.5-1 1.5-1.5 2.5-1.5s2 .7 2 2-1 1.7-2.5 2.2-2.5 1.2-2.5 2.5c0 1.2 1 2 2.5 2s2-.5 2.5-1.5"></path>{" "}
                    </svg>{" "}
                  </span>{" "}
                  <span className="service-index" aria-hidden="true">
                    11
                  </span>{" "}
                </div>{" "}
                <h3>Forex Hacks</h3>{" "}
                <p>
                  {" "}
                  Practical currency tips — when to exchange, card vs cash
                  habits, and simple ways to avoid weak rates and junk
                  fees.{" "}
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
        {/* HOW IT WORKS */}{" "}
        <section
          className="section"
          id="how-it-works"
          aria-labelledby="how-title"
        >
          {" "}
          <div className="container">
            {" "}
            <header className="section-head center reveal">
              {" "}
              <p className="eyebrow">How it works</p>{" "}
              <h2 id="how-title">
                {" "}
                Your Trip. Our Planning.{" "}
                <span className="hl">Three Simple Steps</span>.{" "}
              </h2>{" "}
              <svg
                className="doodle doodle-under-head"
                viewBox="0 0 120 36"
                aria-hidden="true"
                fill="none"
              >
                {" "}
                <path
                  className="scribble-path"
                  d="M6 28c12-18 22-22 34-16 10 5 14 18 28 16 12-2 18-14 34-18 8-2 14 0 18 4"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeDasharray="1 8"
                ></path>{" "}
                <circle cx="6" cy="28" r="3.5" fill="currentColor"></circle>{" "}
                <circle
                  cx="114"
                  cy="14"
                  r="3.5"
                  fill="currentColor"
                ></circle>{" "}
              </svg>{" "}
            </header>{" "}
            <ol className="steps">
              {" "}
              <li className="step reveal step-card">
                {" "}
                <span className="step-num">01</span>{" "}
                <svg
                  className="doodle doodle-step doodle-pin doodle-bob"
                  viewBox="0 0 40 52"
                  aria-hidden="true"
                  fill="none"
                >
                  {" "}
                  <path
                    d="M20 2c-9 0-16 7-16 16 0 12 16 30 16 30s16-18 16-30c0-9-7-16-16-16z"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  ></path>{" "}
                  <circle
                    cx="20"
                    cy="18"
                    r="6"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  ></circle>{" "}
                </svg>{" "}
                <h3>
                  Tell Us Your <span className="hl">Travel Dreams</span>
                </h3>{" "}
                <p>
                  {" "}
                  Share your destination ideas, travel dates, interests, group
                  type and budget. The more we know, the sharper the plan.{" "}
                </p>{" "}
              </li>{" "}
              <li className="step reveal step-card">
                {" "}
                <span className="step-num">02</span>{" "}
                <svg
                  className="doodle doodle-step doodle-ticket doodle-bob"
                  viewBox="0 0 72 40"
                  aria-hidden="true"
                  fill="none"
                  style={{ "--bob-delay": "0.4s" } as CSSProperties}
                >
                  {" "}
                  <path
                    d="M4 8h50a6 6 0 0 1 0 12 6 6 0 0 1 0 12H4V8z"
                    stroke="currentColor"
                    strokeWidth="2.3"
                    strokeLinejoin="round"
                  ></path>{" "}
                  <path
                    d="M18 8v24"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray="3 4"
                  ></path>{" "}
                  <path
                    d="M28 16h18M28 24h12"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  ></path>{" "}
                </svg>{" "}
                <h3>
                  We Design Your <span className="hl">Travel Plan</span>
                </h3>{" "}
                <p>
                  {" "}
                  We research destinations and routes, then craft a personalised
                  day-wise itinerary — plus apps, packing, eSIM/SIM/roaming tips
                  and forex hacks before you go.{" "}
                </p>{" "}
              </li>{" "}
              <li className="step reveal step-card">
                {" "}
                <span className="step-num">03</span>{" "}
                <svg
                  className="doodle doodle-step doodle-sun doodle-spin-slow"
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                  fill="none"
                >
                  {" "}
                  <circle
                    cx="24"
                    cy="24"
                    r="9"
                    stroke="currentColor"
                    strokeWidth="2.3"
                  ></circle>{" "}
                  <path
                    d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  ></path>{" "}
                </svg>{" "}
                <h3>
                  <span className="hl">You Book</span>. You Travel.
                </h3>{" "}
                <p>
                  {" "}
                  Use the plan to book flights, stays and experiences yourself —
                  with packing and app guidance ready, so departure feels
                  clearer and calmer.{" "}
                </p>{" "}
              </li>{" "}
            </ol>{" "}
          </div>{" "}
        </section>{" "}
        {/* WHY */}{" "}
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
                {" "}
                Why{" "}
                <span className="brand-name">
                  <span className="brand-part-a">Backpack</span>
                  <span className="brand-part-b">YourTrip</span>
                </span>{" "}
              </p>{" "}
              <h2 id="why-title">
                {" "}
                Not Another Travel Package.{" "}
                <span className="hl hl-on-dark">
                  A Plan That Feels Like Yours
                </span>
                .{" "}
              </h2>{" "}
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
            <figure className="why-media reveal has-doodles">
              {" "}
              <div className="media-frame">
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
              </div>{" "}
              <svg
                className="doodle doodle-float doodle-camera"
                viewBox="0 0 64 48"
                aria-hidden="true"
                fill="none"
              >
                {" "}
                <rect
                  x="4"
                  y="12"
                  width={56}
                  height={32}
                  rx="8"
                  stroke="currentColor"
                  strokeWidth="2.4"
                ></rect>{" "}
                <circle
                  cx="32"
                  cy="28"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="2.2"
                ></circle>{" "}
                <circle cx="32" cy="28" r="4" fill="currentColor"></circle>{" "}
                <path
                  d="M18 12l4-8h12l4 8"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                ></path>{" "}
                <circle
                  cx="50"
                  cy="20"
                  r="2.2"
                  fill="currentColor"
                ></circle>{" "}
              </svg>{" "}
              <svg
                className="doodle doodle-float doodle-passport"
                viewBox="0 0 52 64"
                aria-hidden="true"
                fill="none"
              >
                {" "}
                <rect
                  x="6"
                  y="4"
                  width={40}
                  height={56}
                  rx="5"
                  stroke="currentColor"
                  strokeWidth="2.3"
                ></rect>{" "}
                <circle
                  cx="26"
                  cy="28"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="2"
                ></circle>{" "}
                <path
                  d="M26 18c2.5 3 4 6 4 10s-1.5 7-4 10c-2.5-3-4-6-4-10s1.5-7 4-10z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                ></path>{" "}
                <path
                  d="M16 28h20"
                  stroke="currentColor"
                  strokeWidth="1.8"
                ></path>{" "}
                <path
                  d="M14 46h24M14 52h16"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                ></path>{" "}
                <circle cx="38" cy="14" r="3" fill="#f89008"></circle>{" "}
              </svg>{" "}
            </figure>{" "}
          </div>{" "}
        </section>{" "}
        {/* WHO FOR */}{" "}
        <section className="section" id="who" aria-labelledby="who-title">
          {" "}
          <div className="container">
            {" "}
            <header className="section-head center reveal">
              {" "}
              <p className="eyebrow">
                {" "}
                Who it's for{" "}
                <svg
                  className="doodle doodle-inline"
                  viewBox="0 0 48 48"
                  aria-hidden="true"
                  fill="none"
                >
                  {" "}
                  <circle
                    cx="24"
                    cy="24"
                    r="9"
                    stroke="currentColor"
                    strokeWidth="2.3"
                  ></circle>{" "}
                  <path
                    d="M24 4v6M24 38v6M4 24h6M38 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  ></path>{" "}
                </svg>{" "}
              </p>{" "}
              <h2 id="who-title">
                {" "}
                Built for{" "}
                <span className="hl">Independent Travellers</span>{" "}
              </h2>{" "}
              <svg
                className="doodle doodle-under-head"
                viewBox="0 0 140 28"
                aria-hidden="true"
                fill="none"
              >
                {" "}
                <path
                  className="scribble-path"
                  d="M8 16c20-10 40-12 60-4 18 7 30 10 52 4 8-2 14-4 20-4"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                ></path>{" "}
              </svg>{" "}
              <p className="section-lead">
                {" "}
                Whether you're two people or ten — if you want a trip that feels
                personal, we plan with you in mind.{" "}
              </p>{" "}
            </header>{" "}
            <div className="audience-grid">
              {" "}
              <article className="audience-tile reveal">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=75"
                  }
                  alt=""
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <div className="audience-label">
                  {" "}
                  <h3>{"Couples & Honeymooners"}</h3>{" "}
                </div>{" "}
              </article>{" "}
              <article className="audience-tile reveal">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=75"
                  }
                  alt=""
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <div className="audience-label">
                  {" "}
                  <h3>{"Friends & Group Travellers"}</h3>{" "}
                </div>{" "}
              </article>{" "}
              <article className="audience-tile reveal">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=75"
                  }
                  alt=""
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <div className="audience-label">
                  <h3>Families</h3>
                </div>{" "}
              </article>{" "}
              <article className="audience-tile reveal">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=75"
                  }
                  alt=""
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <div className="audience-label">
                  <h3>Solo Travellers</h3>
                </div>{" "}
              </article>{" "}
              <article className="audience-tile reveal">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=75"
                  }
                  alt=""
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <div className="audience-label">
                  {" "}
                  <h3>First-Time International Travellers</h3>{" "}
                </div>{" "}
              </article>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        {/* DESTINATIONS */}{" "}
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
              <p className="eyebrow">
                {" "}
                Inspiration{" "}
                <svg
                  className="doodle doodle-inline doodle-pin-sm"
                  viewBox="0 0 40 52"
                  aria-hidden="true"
                  fill="none"
                >
                  {" "}
                  <path
                    d="M20 2c-9 0-16 7-16 16 0 12 16 30 16 30s16-18 16-30c0-9-7-16-16-16z"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  ></path>{" "}
                  <circle
                    cx="20"
                    cy="18"
                    r="6"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  ></circle>{" "}
                </svg>{" "}
              </p>{" "}
              <h2 id="dest-title">
                {" "}
                Where Would You Like to <span className="hl">Go Next</span>
                ?{" "}
              </h2>{" "}
              <svg
                className="doodle doodle-under-head"
                viewBox="0 0 120 36"
                aria-hidden="true"
                fill="none"
              >
                {" "}
                <path
                  className="scribble-path"
                  d="M10 24c14-16 28-20 44-10 12 8 20 14 36 8 12-4 20-12 30-14"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                ></path>{" "}
                <circle cx="10" cy="24" r="3" fill="currentColor"></circle>{" "}
              </svg>{" "}
              <p className="section-lead">
                {" "}
                An inspiration gallery — not a package catalogue. Tell us where
                you're dreaming of, and we'll help shape the plan.{" "}
              </p>{" "}
            </header>{" "}
            <div className="dest-gallery">
              {" "}
              <a className="dest-card dest-large reveal" href="#contact">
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
              <a className="dest-card reveal" href="#contact">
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
              <a className="dest-card reveal" href="#contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1666975823342-3b755b3784d4?auto=format&fit=crop&w=900&q=80"
                  }
                  alt="Baiterek Tower and fountain in Astana, Kazakhstan"
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <span>Kazakhstan</span>{" "}
              </a>{" "}
              <a className="dest-card reveal" href="#contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1664602078796-68ee76b3fc59?auto=format&fit=crop&w=900&q=80"
                  }
                  alt="Blue-tiled Registan madrasah in Samarkand, Uzbekistan"
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <span>Uzbekistan</span>{" "}
              </a>{" "}
              <a className="dest-card reveal" href="#contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1612862862126-865765df2ded?auto=format&fit=crop&w=900&q=80"
                  }
                  alt="Sigiriya rock fortress rising above the jungle in Sri Lanka"
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <span>Sri Lanka</span>{" "}
              </a>{" "}
              <a className="dest-card reveal" href="#contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80"
                  }
                  alt="Ulun Danu Beratan temple reflected on the lake in Bali"
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <span>Bali</span>{" "}
              </a>{" "}
              <a className="dest-card reveal" href="#contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1606750575164-e02a95874cea?auto=format&fit=crop&w=900&q=80"
                  }
                  alt="Bronze Buddha statue with a golden temple behind it in Thailand"
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <span>Thailand</span>{" "}
              </a>{" "}
              <a className="dest-card reveal" href="#contact">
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
              <a className="dest-card reveal" href="#contact">
                {" "}
                <img
                  src={
                    "https://images.unsplash.com/photo-1691520326140-05a37ea5d9c9?auto=format&fit=crop&w=900&q=80"
                  }
                  alt="Emerald pools and palm trees at Wadi Bani Khalid in Oman"
                  width={900}
                  height={1100}
                  loading="lazy"
                />{" "}
                <span>Oman</span>{" "}
              </a>{" "}
              <a className="dest-card dest-wide reveal" href="#contact">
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
              <a className="dest-card dest-large reveal" href="#contact">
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
        {/* ABOUT */}{" "}
        <section className="section" id="about" aria-labelledby="about-title">
          {" "}
          <div className="container about-grid">
            {" "}
            <figure className="about-media reveal">
              {" "}
              <img
                src={
                  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80"
                }
                alt="Mountain lake reflecting peaks under soft morning light"
                width={1200}
                height={1400}
                loading="lazy"
              />{" "}
            </figure>{" "}
            <div className="about-copy reveal">
              {" "}
              <p className="eyebrow">About us</p>{" "}
              <h2 id="about-title">
                {" "}
                We Believe Every Great Journey Deserves a{" "}
                <span className="hl">Great Plan</span>.{" "}
              </h2>{" "}
              <p>
                {" "}
                <span className="brand-name">
                  <span className="brand-part-a">Backpack</span>
                  <span className="brand-part-b">YourTrip</span>
                </span>{" "}
                exists for independent travellers who want the freedom of
                planning their own trip — without spending countless hours
                researching every option, comparing every route and
                second-guessing every decision.{" "}
              </p>{" "}
              <p>
                {" "}
                We are not a tour operator. We are a{" "}
                <span className="hl">travel-planning studio</span>. Our work is
                research, structure and personalised itinerary design — so you
                can book with clarity and travel with excitement.{" "}
              </p>{" "}
              <p className="about-tagline">
                {" "}
                <span className="tag-pulse">You Dream.</span>{" "}
                <span
                  className="tag-pulse"
                  style={{ "--d": "1" } as CSSProperties}
                >
                  We Plan.
                </span>{" "}
                <span
                  className="tag-pulse"
                  style={{ "--d": "2" } as CSSProperties}
                >
                  You Travel.
                </span>{" "}
              </p>{" "}
              <a className="btn btn-primary" href="#contact">
                Plan My Trip
              </a>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        {/* FAQ */}{" "}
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
              <h2 id="faq-title">Questions, Answered</h2>{" "}
            </header>{" "}
            <div className="faq-list" data-faq>
              {" "}
              <details className="faq-item reveal">
                {" "}
                <summary>
                  {" "}
                  Do you book flights, hotels or attraction tickets?{" "}
                </summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    {" "}
                    No.{" "}
                    <span className="brand-name">
                      <span className="brand-part-a">Backpack</span>
                      <span className="brand-part-b">YourTrip</span>
                    </span>{" "}
                    provides research, planning and itinerary guidance. You make
                    all bookings independently — flights, stays, transport and
                    tickets remain in your control.{" "}
                  </p>{" "}
                </div>{" "}
              </details>{" "}
              <details className="faq-item reveal">
                {" "}
                <summary>Do you sell tour packages?</summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    {" "}
                    No. We do not sell fixed tour packages or group tours. Every
                    itinerary is personalised around your preferences, interests
                    and budget.{" "}
                  </p>{" "}
                </div>{" "}
              </details>{" "}
              <details className="faq-item reveal">
                {" "}
                <summary>What exactly do I receive?</summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    {" "}
                    A customised day-wise travel itinerary with destination and
                    route planning, stay and area recommendations, attractions
                    and experiences, transport guidance, budget tips, apps to
                    download, packing lists, eSIM/SIM/roaming guidance and forex
                    tips.{" "}
                  </p>{" "}
                </div>{" "}
              </details>{" "}
              <details className="faq-item reveal">
                {" "}
                <summary>Do you help with apps and packing?</summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    {" "}
                    Yes. With your plan we share destination-specific apps worth
                    downloading (maps, transit, translation and other
                    essentials) and a practical packing list based on climate,
                    season and your itinerary.{" "}
                  </p>{" "}
                </div>{" "}
              </details>{" "}
              <details className="faq-item reveal">
                {" "}
                <summary>Do you cover data plans and forex?</summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    {" "}
                    Yes. We share tips on eSIM, local SIM and roaming options
                    for your destination, plus practical forex hacks — like when
                    to exchange, card vs cash habits, and how to avoid weak
                    rates and unnecessary fees.{" "}
                  </p>{" "}
                </div>{" "}
              </details>{" "}
              <details className="faq-item reveal">
                {" "}
                <summary>Who is this service for?</summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    {" "}
                    Couples and honeymooners, friends and groups, families, solo
                    travellers, first-time international travellers and
                    budget-conscious independent travellers who want a
                    thoughtful plan without handing over booking control.{" "}
                  </p>{" "}
                </div>{" "}
              </details>{" "}
              <details className="faq-item reveal">
                {" "}
                <summary>Can you plan for any destination?</summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    {" "}
                    We plan for a wide range of destinations. Share where you're
                    interested in going — including destinations like South
                    Korea, Japan, Thailand, Vietnam, Europe, Oman and India —
                    and we'll guide you from there.{" "}
                  </p>{" "}
                </div>{" "}
              </details>{" "}
              <details className="faq-item reveal">
                {" "}
                <summary>How does the process start?</summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    {" "}
                    Fill in the enquiry form with your travel ideas, dates,
                    group size and budget. We'll review your details and get in
                    touch to understand your preferences before designing your
                    plan.{" "}
                  </p>{" "}
                </div>{" "}
              </details>{" "}
              <details className="faq-item reveal">
                {" "}
                <summary>Will the itinerary be flexible?</summary>{" "}
                <div className="faq-body">
                  {" "}
                  <p>
                    {" "}
                    Yes. Plans are designed to feel personal and usable — with a
                    clear structure you can follow, and enough flexibility to
                    adjust as you travel.{" "}
                  </p>{" "}
                </div>{" "}
              </details>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        {/* FINAL CTA */}{" "}
        <section className="final-cta" aria-labelledby="final-cta-title">
          {" "}
          <div className="final-cta-media" aria-hidden="true">
            {" "}
            <img
              src={
                "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=80"
              }
              alt=""
              width={1800}
              height={1000}
              loading="lazy"
            />{" "}
            <div className="final-cta-veil"></div>{" "}
          </div>{" "}
          <div className="container final-cta-content reveal">
            {" "}
            <div className="final-cta-doodles" aria-hidden="true">
              {" "}
              <svg
                className="doodle doodle-cta"
                viewBox="0 0 96 48"
                fill="none"
              >
                {" "}
                <path
                  d="M4 30c8-2 14-10 22-12 7-2 12 2 18 4 8 3 14-1 22-6 6-4 12-8 20-7"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray="2 7"
                ></path>{" "}
                <path
                  d="M68 12l18 4-8 10-6-2 2-6-6-6z"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                  fill="currentColor"
                  fillOpacity="0.2"
                ></path>{" "}
                <path
                  d="M78 18l10-2"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                ></path>{" "}
              </svg>{" "}
              <svg
                className="doodle doodle-cta-stars"
                viewBox="0 0 80 40"
                fill="none"
              >
                {" "}
                <path
                  d="M12 20l2.5-7 2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5z"
                  fill="#f89008"
                ></path>{" "}
                <path
                  d="M48 12l1.8-5 1.8 5 5 1.8-5 1.8-1.8 5-1.8-5-5-1.8 5-1.8z"
                  fill="currentColor"
                  fillOpacity="0.85"
                ></path>{" "}
                <path
                  d="M68 26l1.4-4 1.4 4 4 1.4-4 1.4-1.4 4-1.4-4-4-1.4 4-1.4z"
                  fill="#f89008"
                ></path>{" "}
              </svg>{" "}
            </div>{" "}
            <h2 id="final-cta-title">
              {" "}
              Your Next <span className="hl hl-cream">Adventure</span> Is
              Waiting.{" "}
            </h2>{" "}
            <p>
              {" "}
              Stop spending endless hours searching. Let's turn your travel
              ideas into a plan worth looking forward to.{" "}
            </p>{" "}
            <a className="btn btn-primary btn-pulse" href="#contact">
              Start Planning My Trip
            </a>{" "}
          </div>{" "}
        </section>{" "}
        {/* CONTACT / ENQUIRY */}{" "}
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
              <h2 id="contact-title">Tell Us About Your Trip</h2>{" "}
              <p>
                {" "}
                Share a few details and we'll follow up to understand your
                preferences. Your enquiry is emailed straight to us when you
                submit.{" "}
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
                  {" "}
                  Let's Plan My Trip{" "}
                </button>{" "}
                <p
                  className="form-status"
                  id="form-status"
                  role="status"
                  aria-live="polite"
                  hidden
                ></p>{" "}
                <p className="form-disclaimer">
                  {" "}
                  We'll email your details to backpackyourtrip@gmail.com and
                  follow up soon.{" "}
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
