'use client';

import React from 'react';
import Link from 'next/link';

interface FooterProps {
  showClosingStatement?: boolean;
  closingTitleLine1?: string;
  closingTitleLine2?: string;
  closingSubtitle?: string;
  primaryCtaText?: string;
  primaryCtaLink?: string;
  secondaryCtaText?: string;
  secondaryCtaLink?: string;
}

export function Footer({
  showClosingStatement = true,
  closingTitleLine1 = 'YOUR JOURNEY.',
  closingTitleLine2 = 'OUR DRIVE.',
  closingSubtitle = 'Everything your automotive journey needs, brought together by CARNEAR.',
  primaryCtaText = 'Explore Services',
  primaryCtaLink = '/services',
  secondaryCtaText = 'Talk to an Advisor',
  secondaryCtaLink = 'https://wa.me/917569371439?text=Hi%2C%20Carnear%20I%20want%20to%20know%20about%20your%20services.',
}: FooterProps) {
  return (
    <>
      {showClosingStatement && (
        <>
          {/* =========================================================================
               CLOSING EXPERIENCE — LAYER ONE: SIGNATURE BRAND STATEMENT
               ========================================================================= */}
          <section className="closing-statement-section" id="closing-statement">
            <div className="closing-container">
              <div className="closing-statement-wrap closing-anim-trigger">
                <h2 className="closing-headline">
                  <span className="closing-headline-line">{closingTitleLine1}</span>
                  <span className="closing-headline-line closing-headline-dimmed">{closingTitleLine2}</span>
                </h2>
                <div className="closing-action-row">
                  <p className="closing-support-copy">{closingSubtitle}</p>
                  <div className="closing-buttons-wrap">
                    <Link href={primaryCtaLink} className="btn btn-accent closing-primary-cta">
                      <span>{primaryCtaText}</span>
                      <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" />
                      </svg>
                    </Link>
                    <a
                      href={secondaryCtaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="closing-secondary-link"
                    >
                      <span>{secondaryCtaText}</span>
                      <span className="link-arrow">→</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================================
               CLOSING EXPERIENCE — LAYER TWO: FULL-WIDTH CINEMATIC AUTOMOTIVE IMAGE
               ========================================================================= */}
          <div className="cinematic-visual-layer" id="cinematic-visual-layer">
            <div className="cinematic-visual-inner">
              <img
                src="/assets/closing/closing-poster-indian.jpg"
                alt="CARNEAR Cinematic Automotive Experience"
                className="cinematic-road-image"
                loading="lazy"
              />
              <div className="cinematic-visual-overlay"></div>
            </div>
          </div>
        </>
      )}

      {/* =========================================================================
           CLOSING EXPERIENCE — LAYER THREE: EDITORIAL ASYMMETRICAL FOOTER
           ========================================================================= */}
      <footer className="site-footer" id="site-footer">
        {/* Subtle Architectural Background Watermark */}
        <div className="footer-brand-watermark" aria-hidden="true">
          <img src="/assets/brand/carnear_logo_dark.svg" alt="" className="logo-dark" loading="lazy" />
          <img src="/assets/brand/carnear_logo_light.svg" alt="" className="logo-light" loading="lazy" />
        </div>

        <div className="footer-container">
          <div className="footer-main-grid">
            {/* COLUMN 1: BRAND IDENTITY */}
            <div className="footer-col-brand footer-anim">
              <Link href="/" className="footer-brand-link" aria-label="CARNEAR Home">
                <img
                  src="/assets/brand/carnear_logo_dark.svg"
                  alt="CARNEAR"
                  className="footer-logo logo-dark"
                  width={140}
                  height={46}
                  loading="eager"
                />
                <img
                  src="/assets/brand/carnear_logo_light.svg"
                  alt="CARNEAR"
                  className="footer-logo logo-light"
                  width={140}
                  height={46}
                  loading="eager"
                />
              </Link>
              <p className="footer-brand-desc">
                Your automotive needs, brought together through one dependable service platform.
              </p>
              <div className="footer-social-links">
                <a
                  href="https://www.instagram.com/carnear.india"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-pill"
                  aria-label="CARNEAR on Instagram"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FD5949" />
                        <stop offset="50%" stopColor="#D6249F" />
                        <stop offset="100%" stopColor="#285AEB" />
                      </linearGradient>
                    </defs>
                    <path
                      fill="url(#ig-grad)"
                      d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z"
                    />
                  </svg>
                  <span>Instagram</span>
                </a>
                <a
                  href="https://www.facebook.com/carnear.india"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-pill"
                  aria-label="CARNEAR on Facebook"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="#1877F2" aria-hidden="true">
                    <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.407 0 22.675 0Z" />
                  </svg>
                  <span>Facebook</span>
                </a>
                <a
                  href="https://wa.me/917569371439?text=Hi%2C%20Carnear%20I%20want%20to%20know%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-pill"
                  aria-label="CARNEAR on WhatsApp"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true">
                    <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.11.55 4.17 1.6 5.98L0 24l6.24-1.64a11.9 11.9 0 0 0 5.82 1.49h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.86 9.86 0 0 1-1.52-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.85-9.91 9.85Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/carnear"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-pill"
                  aria-label="CARNEAR on LinkedIn"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* COLUMN 2: SERVICES NAVIGATION */}
            <div className="footer-col-services footer-anim">
              <span className="footer-col-label">Services</span>
              <nav className="footer-nav-list" aria-label="Footer Services Navigation">
                <Link href="/services/buy-sell" className="footer-nav-item">
                  <span>Buy / Sell</span>
                  <span className="nav-arrow">→</span>
                </Link>
                <Link href="/services/rent-a-car" className="footer-nav-item">
                  <span>Rent a Car</span>
                  <span className="nav-arrow">→</span>
                </Link>
                <Link href="/services/learn-driving" className="footer-nav-item">
                  <span>Learn Driving</span>
                  <span className="nav-arrow">→</span>
                </Link>
                <Link href="/services/get-assistance" className="footer-nav-item">
                  <span>Get Assistance</span>
                  <span className="nav-arrow">→</span>
                </Link>
              </nav>
            </div>

            {/* COLUMN 3: CONTACT & CONCIERGE */}
            <div className="footer-col-contact footer-anim">
              <span className="footer-col-label">Contact</span>
              <div className="footer-contact-items">
                <div className="footer-contact-card">
                  <span className="contact-card-label">Direct Reach</span>
                  <a href="mailto:info@carnear.in" className="contact-card-val">
                    <span>info@carnear.in</span>
                    <svg width="13" height="13" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" />
                    </svg>
                  </a>
                </div>

                <div className="footer-contact-card">
                  <span className="contact-card-label">WhatsApp</span>
                  <a
                    href="https://wa.me/917569371439?text=Hi%2C%20Carnear%20I%20want%20to%20know%20about%20your%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-card-val whatsapp-link"
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="#25D366"
                        aria-hidden="true"
                      >
                        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.11.55 4.17 1.6 5.98L0 24l6.24-1.64a11.9 11.9 0 0 0 5.82 1.49h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.86 9.86 0 0 1-1.52-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.85-9.91 9.85Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                      </svg>
                      <span>+91 75693 71439</span>
                    </span>
                    <svg width="13" height="13" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* LAYER FOUR: LEGAL STRIP */}
          <div className="footer-bottom-row">
            <p className="footer-copy">© 2026 CARNEAR. All rights reserved.</p>
            <div className="footer-legal-links">
              <Link href="/privacy-policy">Privacy Policy</Link>
              <span className="footer-dot">•</span>
              <Link href="/terms-and-conditions">Terms and Conditions</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
