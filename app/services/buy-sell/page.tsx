'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Footer } from '@/components/Footer';

export default function BuySellPage() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.page-hero-title, .page-hero-lead, .page-hero-actions', {
        y: 35,
        opacity: 0,
        duration: 1.0,
        stagger: 0.15,
        ease: 'power3.out',
      });

      gsap.from('.page-feature-media img', {
        scale: 1.06,
        opacity: 0.7,
        duration: 1.4,
        ease: 'power2.out',
      });

      const stepCards = gsap.utils.toArray<HTMLElement>('.step-card');
      if (stepCards.length > 0) {
        gsap.from(stepCards, {
          y: 35,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stepCards[0],
            start: 'top 88%',
            once: true,
          },
        });
      }

      gsap.from('.closing-statement-wrap', {
        y: 45,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.closing-statement-section',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.footer-anim', {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.site-footer',
          start: 'top 85%',
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <main>
        {/* PAGE HERO */}
        <section className="page-hero-section">
          <div className="container">
            <div className="page-hero-wrap">
              <div className="page-breadcrumbs">
                <Link href="/">Home</Link>
                <span className="breadcrumb-sep">/</span>
                <Link href="/services">Services</Link>
                <span className="breadcrumb-sep">/</span>
                <span>Buy / Sell</span>
              </div>
              <h1 className="page-hero-title">
                Your Next Car <br />
                <span className="title-dimmed">Starts Here.</span>
              </h1>
              <p className="page-hero-lead">
                Whether you are parting with your current vehicle or seeking your next drive, CARNEAR coordinates transparent physical inspections, document verifications, and direct advisory support.
              </p>
              <div className="page-hero-actions">
                <Link href="/contact?category=Buy+%2F+Sell" className="btn btn-accent">
                  <span>Submit a Vehicle Request</span>
                  <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" />
                  </svg>
                </Link>
                <a
                  href="https://www.whatsapp.com/?lang=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="closing-secondary-link"
                >
                  <span>Chat with Valuation Team</span>
                  <span className="link-arrow">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Visual Banner */}
        <div className="page-feature-media">
          <img src="/assets/services/buy-sell.jpg" alt="CARNEAR Buy and Sell Vehicle Inspection" loading="lazy" />
          <div className="page-media-overlay"></div>
        </div>

        {/* SELLING A CAR SECTION */}
        <section className="editorial-section">
          <div className="container">
            <div className="editorial-2col">
              <div className="editorial-col-sticky">
                <span className="editorial-label">Seller Journey</span>
                <h2 className="editorial-heading">Selling a Car Through CARNEAR</h2>
                <p className="editorial-body" style={{ fontSize: '15px', marginTop: '14px' }}>
                  A straightforward, transparent inspection-first workflow that eliminates unverified buyer inquiries and price uncertainty.
                </p>
              </div>

              <div>
                <div className="steps-grid" style={{ marginTop: 0 }}>
                  <div className="step-card">
                    <span className="step-number">STEP 01</span>
                    <h3 className="step-title">Share Vehicle Details</h3>
                    <p className="step-text">Provide your car's make, model, registration year, variant, and approximate odometer reading.</p>
                  </div>

                  <div className="step-card">
                    <span className="step-number">STEP 02</span>
                    <h3 className="step-title">Upload Visuals</h3>
                    <p className="step-text">Share current exterior, interior, and dashboard photos along with any relevant maintenance records.</p>
                  </div>

                  <div className="step-card">
                    <span className="step-number">STEP 03</span>
                    <h3 className="step-title">Set Inspection Location</h3>
                    <p className="step-text">Indicate your preferred location for an in-person physical assessment by a certified technician.</p>
                  </div>

                  <div className="step-card">
                    <span className="step-number">STEP 04</span>
                    <h3 className="step-title">Select Date & Time</h3>
                    <p className="step-text">Choose a convenient time slot that fits your schedule for the comprehensive physical inspection.</p>
                  </div>

                  <div className="step-card" style={{ gridColumn: '1 / -1' }}>
                    <span className="step-number">STEP 05</span>
                    <h3 className="step-title">Submit & Confirmation</h3>
                    <p className="step-text">Submit your request. CARNEAR coordinates inspection confirmation and provides a verifiable technical health report to connect with serious buyers.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BUYING A CAR SECTION */}
        <section className="editorial-section">
          <div className="container">
            <div className="editorial-2col">
              <div className="editorial-col-sticky">
                <span className="editorial-label">Buyer Assistance</span>
                <h2 className="editorial-heading">Buying With Confidence</h2>
              </div>
              <div className="editorial-body">
                <p>
                  Purchasing a pre-owned vehicle should never feel like a gamble. CARNEAR assists buyers through personalized vehicle sourcing and objective evaluation rather than algorithmically inflated marketplace listings.
                </p>
                <p>When you submit a vehicle requirement:</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '20px 0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--brand-accent)', fontWeight: 700 }}>✓</span>
                    <span><strong>Targeted Requirement Matching:</strong> We consult on your preferred budget, body style, and transmission preference to identify legitimate options.</span>
                  </li>
                  <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--brand-accent)', fontWeight: 700 }}>✓</span>
                    <span><strong>Physical Verification:</strong> Our technical team assesses chassis integrity, engine health, and diagnostic fault codes before you commit.</span>
                  </li>
                  <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <span style={{ color: 'var(--brand-accent)', fontWeight: 700 }}>✓</span>
                    <span><strong>Documentation Scrutiny:</strong> Registration certificates, insurance history, and transfer documentation are verified for clean ownership handoff.</span>
                  </li>
                </ul>
                <div style={{ marginTop: '36px' }}>
                  <Link href="/contact?category=Buy+%2F+Sell" className="btn btn-accent">
                    <span>Submit a Vehicle Request</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer
        closingTitleLine1="READY TO"
        closingTitleLine2="MOVE FORWARD?"
        closingSubtitle="Speak directly with a CARNEAR transaction advisor today."
        primaryCtaText="Submit Vehicle Request"
        primaryCtaLink="/contact?category=Buy+%2F+Sell"
      />
    </>
  );
}
