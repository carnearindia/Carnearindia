'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Footer } from '@/components/Footer';

export default function RentACarPage() {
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
                <span>Rent a Car</span>
              </div>
              <h1 className="page-hero-title">
                Your Drive. <br />
                <span className="title-dimmed">Your Way.</span>
              </h1>
              <p className="page-hero-lead">
                Whether you desire the freedom of self-drive or the relaxation of a dedicated chauffeur, CARNEAR provides tailored rental configurations coordinated for complete peace of mind.
              </p>
              <div className="page-hero-actions">
                <Link href="/contact?category=Rent+a+Car" className="btn btn-accent">
                  <span>Explore Rental Options</span>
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
                  <span>Quick WhatsApp Booking</span>
                  <span className="link-arrow">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Visual Banner */}
        <div className="page-feature-media">
          <img src="/assets/services/rentals.jpg" alt="CARNEAR Car Rental Services" loading="lazy" />
          <div className="page-media-overlay"></div>
        </div>

        {/* 3 RENTAL CONFIGURATIONS */}
        <section className="editorial-section">
          <div className="container">
            <div className="section-header-block">
              <span className="editorial-label">Fleet Flexibility</span>
              <h2 className="section-title">Three Rental Configurations</h2>
              <p className="section-subtitle">Select the arrangement that matches your itinerary and travel preferences.</p>
            </div>

            <div className="rental-configs-grid">
              <div className="rental-config-card">
                <div>
                  <span className="config-code">CONFIGURATION 01</span>
                  <h3 className="config-title">CARNEAR Vehicle + Self Drive</h3>
                  <p className="config-desc">
                    Full autonomy with a meticulously inspected and maintained CARNEAR vehicle. Ideal for personal travel, weekend getaways, and self-directed road trips.
                  </p>
                </div>
                <Link href="/contact?category=Rent+a+Car" className="btn btn-accent" style={{ width: '100%', justifyContent: 'center' }}>
                  <span>Select Self Drive</span>
                </Link>
              </div>

              <div className="rental-config-card">
                <div>
                  <span className="config-code">CONFIGURATION 02</span>
                  <h3 className="config-title">CARNEAR Vehicle + CARNEAR Driver</h3>
                  <p className="config-desc">
                    Premium convenience. Enjoy a sanitized CARNEAR vehicle operated by a vetted, professional chauffeur familiar with local routes and executive etiquette.
                  </p>
                </div>
                <Link href="/contact?category=Rent+a+Car" className="btn btn-accent" style={{ width: '100%', justifyContent: 'center' }}>
                  <span>Select Chauffeur Drive</span>
                </Link>
              </div>

              <div className="rental-config-card">
                <div>
                  <span className="config-code">CONFIGURATION 03</span>
                  <h3 className="config-title">Your Vehicle + CARNEAR Driver</h3>
                  <p className="config-desc">
                    Travel in the comfort of your personal car without driving stress. Hire a background-checked CARNEAR driver for business commutes, family occasions, or long-distance transits.
                  </p>
                </div>
                <Link href="/contact?category=Rent+a+Car" className="btn btn-accent" style={{ width: '100%', justifyContent: 'center' }}>
                  <span>Hire a Chauffeur</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* BOOKING JOURNEY */}
        <section className="editorial-section">
          <div className="container">
            <div className="editorial-2col">
              <div className="editorial-col-sticky">
                <span className="editorial-label">Simple Process</span>
                <h2 className="editorial-heading">The Booking Journey</h2>
                <p className="editorial-body" style={{ fontSize: '15px', marginTop: '14px' }}>
                  Designed for speed, transparency, and reliable scheduling without confusing tiers.
                </p>
              </div>

              <div>
                <div className="steps-grid" style={{ marginTop: 0 }}>
                  <div className="step-card">
                    <span className="step-number">STEP 01</span>
                    <h3 className="step-title">Choose Rental Option</h3>
                    <p className="step-text">Select self-drive, chauffeur-driven CARNEAR vehicle, or driver-only service for your vehicle.</p>
                  </div>

                  <div className="step-card">
                    <span className="step-number">STEP 02</span>
                    <h3 className="step-title">Select Date & Duration</h3>
                    <p className="step-text">Specify your trip commencement date, duration, and approximate travel requirements.</p>
                  </div>

                  <div className="step-card">
                    <span className="step-number">STEP 03</span>
                    <h3 className="step-title">Provide Location</h3>
                    <p className="step-text">Share your designated pickup address or point of departure for prompt dispatch coordination.</p>
                  </div>

                  <div className="step-card">
                    <span className="step-number">STEP 04</span>
                    <h3 className="step-title">Submit Details</h3>
                    <p className="step-text">Provide passenger count and verification information to secure your reservation.</p>
                  </div>

                  <div className="step-card" style={{ gridColumn: '1 / -1' }}>
                    <span className="step-number">STEP 05</span>
                    <h3 className="step-title">Receive Confirmation</h3>
                    <p className="step-text">CARNEAR verifies schedule availability and delivers verified booking details along with driver or vehicle handover instructions.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer
        closingTitleLine1="READY TO"
        closingTitleLine2="HIT THE ROAD?"
        closingSubtitle="Contact our concierge to reserve your vehicle or chauffeur today."
        primaryCtaText="Explore Rental Options"
        primaryCtaLink="/contact?category=Rent+a+Car"
      />
    </>
  );
}
