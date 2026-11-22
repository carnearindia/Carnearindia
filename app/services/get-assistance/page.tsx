'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Footer } from '@/components/Footer';

export default function GetAssistancePage() {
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

      const configCards = gsap.utils.toArray<HTMLElement>('.rental-config-card');
      if (configCards.length > 0) {
        gsap.from(configCards, {
          y: 35,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: configCards[0],
            start: 'top 88%',
            once: true,
          },
        });
      }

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
                <span>Get Assistance</span>
              </div>
              <h1 className="page-hero-title">
                When Your Car Needs Help, <br />
                <span className="title-dimmed">We're Here.</span>
              </h1>
              <p className="page-hero-lead">
                Unexpected vehicle issues happen. CARNEAR coordinates skilled mechanics and recovery towing services to resolve roadside setbacks with clarity and dependability.
              </p>
              <div className="page-hero-actions">
                <Link href="/contact?category=Get+Assistance" className="btn btn-accent">
                  <span>Request Assistance</span>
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
                  <span>WhatsApp Emergency Line</span>
                  <span className="link-arrow">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Visual Banner */}
        <div className="page-feature-media">
          <img src="/assets/services/assistance.jpg" alt="CARNEAR Roadside Assistance" loading="lazy" />
          <div className="page-media-overlay"></div>
        </div>

        {/* 2 ASSISTANCE CATEGORIES */}
        <section className="editorial-section">
          <div className="container">
            <div className="section-header-block">
              <span className="editorial-label">Support Categories</span>
              <h2 className="section-title">Two Dedicated Assistance Streams</h2>
              <p className="section-subtitle">
                Whether your car can be resolved on-site or requires transit to a workshop, we coordinate the right team.
              </p>
            </div>

            <div className="rental-configs-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
              <div className="rental-config-card">
                <div>
                  <span className="config-code">SERVICE 01</span>
                  <h3 className="config-title">Mechanic Assistance</h3>
                  <p className="config-desc">
                    For vehicle issues where immediate on-site technical inspection is possible. A certified mechanic is coordinated to assist with battery jumpstarts, flat tyre swaps, minor overheating checks, and vehicle diagnostic checks.
                  </p>
                </div>
                <Link
                  href="/contact?category=Get+Assistance"
                  className="btn btn-accent"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <span>Request Mechanic</span>
                </Link>
              </div>

              <div className="rental-config-card">
                <div>
                  <span className="config-code">SERVICE 02</span>
                  <h3 className="config-title">Towing Assistance</h3>
                  <p className="config-desc">
                    For non-drivable vehicles or post-incident recovery. CARNEAR coordinates safe flatbed and wheel-lift towing transit to your designated repair garage, authorized service center, or home address.
                  </p>
                </div>
                <Link
                  href="/contact?category=Get+Assistance"
                  className="btn btn-accent"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <span>Request Towing</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* REQUEST PROCESS */}
        <section className="editorial-section">
          <div className="container">
            <div className="editorial-2col">
              <div className="editorial-col-sticky">
                <span className="editorial-label">Step-by-Step</span>
                <h2 className="editorial-heading">The Assistance Request Process</h2>
                <p className="editorial-body" style={{ fontSize: '15px', marginTop: '14px' }}>
                  Designed to get essential details quickly so help can be deployed accurately.
                </p>
              </div>

              <div>
                <div className="steps-grid" style={{ marginTop: 0 }}>
                  <div className="step-card">
                    <span className="step-number">STEP 01</span>
                    <h3 className="step-title">Choose Assistance Type</h3>
                    <p className="step-text">Indicate whether your vehicle requires mechanic triage or flatbed recovery towing.</p>
                  </div>

                  <div className="step-card">
                    <span className="step-number">STEP 02</span>
                    <h3 className="step-title">Share Location</h3>
                    <p className="step-text">Provide your current street address, landmark, or GPS coordinates for swift vehicle location.</p>
                  </div>

                  <div className="step-card">
                    <span className="step-number">STEP 03</span>
                    <h3 className="step-title">Describe Problem</h3>
                    <p className="step-text">Share symptoms (e.g., clicking starter, steering lock, smoke, flat tyre, transmission alert).</p>
                  </div>

                  <div className="step-card">
                    <span className="step-number">STEP 04</span>
                    <h3 className="step-title">Upload Photo (Optional)</h3>
                    <p className="step-text">A photo of the vehicle placement or dashboard warning helps technician preparation.</p>
                  </div>

                  <div className="step-card" style={{ gridColumn: '1 / -1' }}>
                    <span className="step-number">STEP 05</span>
                    <h3 className="step-title">Submit & Live Updates</h3>
                    <p className="step-text">
                      Submit your request. CARNEAR immediately confirms technician assignment and delivers status updates directly to your phone.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer
        closingTitleLine1="NEED HELP"
        closingTitleLine2="RIGHT NOW?"
        closingSubtitle="Submit an assistance ticket or contact our WhatsApp concierge immediately."
        primaryCtaText="Request Assistance"
        primaryCtaLink="/contact?category=Get+Assistance"
      />
    </>
  );
}
