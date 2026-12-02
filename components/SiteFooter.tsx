import { SITE } from "@/lib/site";

/* Shared site footer. Rendered by every page; edit contact details in lib/site.ts. */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      {" "}
      <div className="container footer-grid">
        {" "}
        <div className="footer-brand">
          {" "}
          <a className="logo" href="/">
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
          <p className="footer-tagline" data-config="tagline">
            {SITE.tagline}
          </p>{" "}
          <p className="footer-note">
            {" "}
            <span className="brand-name">
              <span className="brand-part-a">Backpack</span>
              <span className="brand-part-b">YourTrip</span>
            </span>{" "}
            provides personalised itinerary planning and travel guidance. We do
            not sell tour packages or book flights, hotels or attraction
            tickets.{" "}
          </p>{" "}
        </div>{" "}
        <nav className="footer-col" aria-label="Explore">
          {" "}
          <h3>Explore</h3> <a href="/how-it-works">How It Works</a>{" "}
          <a href="/services">Our Services</a>{" "}
          <a href="/destinations">Destinations</a>{" "}
          <a href="/pricing">Pricing</a> <a href="/about">About Us</a>{" "}
          <a href="/blog">Blog</a> <a href="/why">Why Us</a>{" "}
          <a href="/who">Who It's For</a> <a href="/faq">FAQ</a>{" "}
        </nav>{" "}
        <nav className="footer-col" aria-label="Contact">
          {" "}
          <h3>Contact</h3>{" "}
          <a
            className="footer-contact"
            data-config="email-link"
            href={`mailto:${SITE.email}`}
          >
            {" "}
            <svg
              className="footer-icon"
              width={13}
              height={13}
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {" "}
              <rect x="3" y="5" width={18} height={14} rx="2"></rect>{" "}
              <path d="m3 7 9 6 9-6"></path>{" "}
            </svg>{" "}
            <span data-config="email">{SITE.email}</span>{" "}
          </a>{" "}
          <a
            className="footer-contact"
            data-config="phone-link"
            href={`tel:${SITE.phoneTel}`}
          >
            {" "}
            <svg
              className="footer-icon"
              width={13}
              height={13}
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {" "}
              <path d="M22 16.9v2a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 1h2a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L7.1 8.5a16 16 0 0 0 6 6l1.1-1.1a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z"></path>{" "}
            </svg>{" "}
            <span data-config="phone">{SITE.phoneDisplay}</span>{" "}
          </a>{" "}
          <a
            className="footer-contact"
            data-config="instagram-link"
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {" "}
            <svg
              className="footer-icon"
              width={13}
              height={13}
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {" "}
              <rect x="3" y="3" width={18} height={18} rx="5"></rect>{" "}
              <circle cx="12" cy="12" r="4"></circle>{" "}
              <circle
                cx="17.5"
                cy="6.5"
                r="1"
                fill="currentColor"
                stroke="none"
              ></circle>{" "}
            </svg>{" "}
            <span>
              Instagram{" "}
              <span data-config="instagram">{SITE.instagramHandle}</span>
            </span>{" "}
          </a>{" "}
          <div className="footer-contact">
            {" "}
            <svg
              className="footer-icon"
              width={13}
              height={13}
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {" "}
              <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"></path>{" "}
              <circle cx="12" cy="10" r="2.5"></circle>{" "}
            </svg>{" "}
            <span data-config="address">{SITE.address}</span>{" "}
          </div>{" "}
          <div className="footer-map">
            {" "}
            <iframe
              title="Casagrand First City on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5489.437333457335!2d80.2059731298098!3d12.895150087413647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525bb7994a0449%3A0x40cd6d581e6fe257!2sCasagrand%20First%20City!5e1!3m2!1sen!2sin!4v1795632935498!5m2!1sen!2sin"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>{" "}
          </div>{" "}
          <a href="/contact">Enquiry form</a>{" "}
          <a href="/chat-summary">Group chat summary</a>{" "}
        </nav>{" "}
      </div>{" "}
      <div className="footer-bottom">
        {" "}
        <div className="container footer-bottom-inner">
          {" "}
          <span>
            © <span data-year>2026</span>{" "}
            <span className="brand-name">
              <span className="brand-part-a">Backpack</span>
              <span className="brand-part-b">YourTrip</span>
            </span>
            . All rights reserved.
          </span>{" "}
          <a className="back-to-top" href="#top">
            Back to top
          </a>{" "}
        </div>{" "}
      </div>{" "}
    </footer>
  );
}
