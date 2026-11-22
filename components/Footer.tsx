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
  secondaryCtaLink = 'https://www.whatsapp.com/?lang=en',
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
                src="/assets/closing/closing-poster.jpg"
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
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-pill"
                  aria-label="CARNEAR on Instagram"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                  <span>Instagram</span>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-pill"
                  aria-label="CARNEAR on LinkedIn"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-pill"
                  aria-label="CARNEAR on X"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4l11.733 16h4.267l-11.733 -16z"></path>
                    <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path>
                  </svg>
                  <span>X</span>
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
                  <a href="mailto:support@carnear.in" className="contact-card-val">
                    <span>support@carnear.in</span>
                    <svg width="13" height="13" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" />
                    </svg>
                  </a>
                </div>

                <div className="footer-contact-card">
                  <span className="contact-card-label">Priority Support</span>
                  <a
                    href="https://www.whatsapp.com/?lang=en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-card-val whatsapp-link"
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                      <span className="live-dot" aria-label="Active"></span>
                      WhatsApp Concierge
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
              <a href="#">Privacy Policy</a>
              <span className="footer-dot">•</span>
              <a href="#">Terms and Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
