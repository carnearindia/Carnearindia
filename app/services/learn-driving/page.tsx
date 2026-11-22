'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Footer } from '@/components/Footer';

export default function LearnDrivingPage() {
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
                <span>Learn Driving</span>
              </div>
              <h1 className="page-hero-title">
                Confidence Begins <br />
                <span className="title-dimmed">Behind the Wheel.</span>
              </h1>
              <p className="page-hero-lead">
                Master the fundamentals of safe, defensive driving through CARNEAR's dedicated 10-day structured course. Focused one-on-one practical training designed to build genuine road readiness.
              </p>
              <div className="page-hero-actions">
                <Link href="/contact?category=Learn+Driving" className="btn btn-accent">
                  <span>Book Driving Lessons</span>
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
                  <span>Chat with Course Coordinator</span>
                  <span className="link-arrow">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Visual Banner */}
        <div className="page-feature-media">
          <img src="/assets/services/driving-school.jpg" alt="CARNEAR Driving School Lessons" loading="lazy" />
          <div className="page-media-overlay"></div>
        </div>

        {/* COURSE DETAILS BANNER */}
        <section className="editorial-section">
          <div className="container">
            {/* Highlight Metric Box */}
            <div className="course-highlight-box">
              <div className="course-metric-col">
                <div className="course-metric-item">
                  <span className="course-metric-num">10 Days</span>
                  <span className="course-metric-label">Structured Duration</span>
                </div>
                <div style={{ fontSize: '28px', color: 'var(--border-strong)', padding: '0 10px' }}>/</div>
                <div className="course-metric-item">
                  <span className="course-metric-num price-num">₹3,500</span>
                  <span className="course-metric-label">All-Inclusive Course Fee</span>
                </div>
              </div>
              <Link href="/contact?category=Learn+Driving" className="btn btn-accent">
                <span>Reserve Your Slot</span>
              </Link>
            </div>

            {/* Editorial 2-Col Breakdown */}
            <div className="editorial-2col" style={{ marginTop: '60px' }}>
              <div className="editorial-col-sticky">
                <span className="editorial-label">Curriculum</span>
                <h2 className="editorial-heading">Practical Road Curriculum</h2>
                <p className="editorial-body" style={{ fontSize: '15px', marginTop: '14px' }}>
                  Designed to progress from basic vehicle dynamics to confident navigation in complex traffic situations.
                </p>
              </div>

              <div className="editorial-body">
                <p>
                  Learning to drive is more than knowing how to press pedals. Our 10-day syllabus prioritizes situational awareness, muscle memory, and defensive reaction habits.
                </p>
                <div className="steps-grid" style={{ marginTop: '32px' }}>
                  <div className="step-card">
                    <span className="step-number">PHASE 01 (DAYS 1–3)</span>
                    <h3 className="step-title">Control & Dynamics</h3>
                    <p className="step-text">
                      Steering discipline, clutch bite-point control, brake modulation, and basic gear progression in controlled environments.
                    </p>
                  </div>

                  <div className="step-card">
                    <span className="step-number">PHASE 02 (DAYS 4–7)</span>
                    <h3 className="step-title">Traffic Integration</h3>
                    <p className="step-text">
                      Lane discipline, mirror-check routines, intersection navigation, hill starts, and speed regulation in live city traffic.
                    </p>
                  </div>

                  <div className="step-card" style={{ gridColumn: '1 / -1' }}>
                    <span className="step-number">PHASE 03 (DAYS 8–10)</span>
                    <h3 className="step-title">Maneuvers & Independence</h3>
                    <p className="step-text">
                      Parallel and reverse parking, highway merging, nighttime awareness, and an independent test-simulation drive with feedback.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* BOOKING PROCESS */}
        <section className="editorial-section">
          <div className="container">
            <div className="editorial-2col">
              <div className="editorial-col-sticky">
                <span className="editorial-label">How to Enroll</span>
                <h2 className="editorial-heading">Booking Your Course</h2>
              </div>

              <div>
                <div className="steps-grid" style={{ marginTop: 0 }}>
                  <div className="step-card">
                    <span className="step-number">01</span>
                    <h3 className="step-title">Submit Request</h3>
                    <p className="step-text">Provide your contact details and indicate your current driving experience level.</p>
                  </div>

                  <div className="step-card">
                    <span className="step-number">02</span>
                    <h3 className="step-title">Preferred Start Date</h3>
                    <p className="step-text">Choose your preferred calendar start date and daily time preference (morning or evening slots).</p>
                  </div>

                  <div className="step-card">
                    <span className="step-number">03</span>
                    <h3 className="step-title">Location Coordination</h3>
                    <p className="step-text">Share your pickup area so CARNEAR can match you with an instructor operating in your locality.</p>
                  </div>

                  <div className="step-card">
                    <span className="step-number">04</span>
                    <h3 className="step-title">Course Confirmation</h3>
                    <p className="step-text">Receive your confirmed schedule, designated instructor details, and training car information.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer
        closingTitleLine1="START YOUR"
        closingTitleLine2="DRIVING LESSONS."
        closingSubtitle="Enroll in the 10-day structured course for ₹3,500 with CARNEAR."
        primaryCtaText="Book Driving Lessons"
        primaryCtaLink="/contact?category=Learn+Driving"
      />
    </>
  );
}
