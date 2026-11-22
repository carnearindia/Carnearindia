'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Footer } from '@/components/Footer';

export default function ServicesPage() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.page-hero-title, .page-hero-lead', {
        y: 35,
        opacity: 0,
        duration: 1.0,
        stagger: 0.15,
        ease: 'power3.out',
      });

      const showcaseRows = gsap.utils.toArray<HTMLElement>('.service-showcase-row');
      showcaseRows.forEach((row) => {
        gsap.from(row, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 80%',
            once: true,
          },
        });
      });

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
                <span>Services</span>
              </div>
              <h1 className="page-hero-title">
                Everything Your <br />
                <span className="title-dimmed">Journey Needs.</span>
              </h1>
              <p className="page-hero-lead">
                From finding or selling a vehicle to renting, learning to drive and getting roadside help, discover the services CARNEAR brings together.
              </p>
            </div>
          </div>
        </section>

        {/* EDITORIAL SERVICES SHOWCASE */}
        <section className="editorial-section">
          <div className="container">
            <div className="services-showcase-list">
              {/* SERVICE 01: BUY / SELL */}
              <article className="service-showcase-row" id="showcase-buy-sell">
                <div className="showcase-image-col">
                  <Link href="/services/buy-sell" className="showcase-image-box" aria-label="Explore Buy / Sell">
                    <img src="/assets/services/buy-sell.jpg" alt="CARNEAR Buy / Sell Service" loading="lazy" />
                  </Link>
                </div>
                <div className="showcase-text-col">
                  <span className="showcase-num">01 / TRANSACTION</span>
                  <h2 className="showcase-title">Buy / Sell</h2>
                  <p className="showcase-desc">
                    Vehicle selling and buying assistance, with coordinated inspections and a straightforward request process.
                  </p>
                  <Link href="/services/buy-sell" className="btn btn-accent">
                    <span>Explore Buy / Sell</span>
                    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" />
                    </svg>
                  </Link>
                </div>
              </article>

              {/* SERVICE 02: RENT A CAR */}
              <article className="service-showcase-row is-reversed" id="showcase-rentals">
                <div className="showcase-image-col">
                  <Link href="/services/rent-a-car" className="showcase-image-box" aria-label="Explore Rentals">
                    <img src="/assets/services/rentals.jpg" alt="CARNEAR Car Rentals Service" loading="lazy" />
                  </Link>
                </div>
                <div className="showcase-text-col">
                  <span className="showcase-num">02 / FLEET</span>
                  <h2 className="showcase-title">Rent a Car</h2>
                  <p className="showcase-desc">
                    Flexible rental options with self-drive and chauffeur-driven experiences.
                  </p>
                  <Link href="/services/rent-a-car" className="btn btn-accent">
                    <span>Explore Rentals</span>
                    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" />
                    </svg>
                  </Link>
                </div>
              </article>

              {/* SERVICE 03: LEARN DRIVING */}
              <article className="service-showcase-row" id="showcase-driving-school">
                <div className="showcase-image-col">
                  <Link href="/services/learn-driving" className="showcase-image-box" aria-label="Explore Driving School">
                    <img src="/assets/services/driving-school.jpg" alt="CARNEAR Driving School Service" loading="lazy" />
                  </Link>
                </div>
                <div className="showcase-text-col">
                  <span className="showcase-num">03 / EDUCATION</span>
                  <h2 className="showcase-title">Learn Driving</h2>
                  <p className="showcase-desc">
                    Structured driving lessons designed to help learners build practical driving skills.
                  </p>
                  <Link href="/services/learn-driving" className="btn btn-accent">
                    <span>Explore Driving School</span>
                    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" />
                    </svg>
                  </Link>
                </div>
              </article>

              {/* SERVICE 04: GET ASSISTANCE */}
              <article className="service-showcase-row is-reversed" id="showcase-assistance">
                <div className="showcase-image-col">
                  <Link href="/services/get-assistance" className="showcase-image-box" aria-label="Get Assistance">
                    <img src="/assets/services/assistance.jpg" alt="CARNEAR Roadside Assistance Service" loading="lazy" />
                  </Link>
                </div>
                <div className="showcase-text-col">
                  <span className="showcase-num">04 / SUPPORT</span>
                  <h2 className="showcase-title">Get Assistance</h2>
                  <p className="showcase-desc">
                    Request mechanic or towing assistance when your vehicle needs attention.
                  </p>
                  <Link href="/services/get-assistance" className="btn btn-accent">
                    <span>Get Assistance</span>
                    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" />
                    </svg>
                  </Link>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <Footer
        closingTitleLine1="YOUR JOURNEY."
        closingTitleLine2="OUR DRIVE."
        closingSubtitle="Four core services, one standard of excellence."
        primaryCtaText="Contact Us"
        primaryCtaLink="/contact"
      />
    </>
  );
}
