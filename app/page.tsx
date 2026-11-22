'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from '@/components/Preloader';
import { HeroSlider } from '@/components/HeroSlider';
import { AboutIntroSection } from '@/components/AboutIntroSection';
import { ServicesChapters } from '@/components/ServicesChapters';
import { Footer } from '@/components/Footer';

export default function HomePage() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const hasActivePreloader =
        document.getElementById('carnear-preloader') &&
        !document.body.classList.contains('preloader-completed');

      const heroTl = gsap.timeline({
        paused: hasActivePreloader,
        defaults: { ease: 'power3.out' },
      });

      if (hasActivePreloader) {
        window.addEventListener(
          'carnear:preloader:complete',
          () => {
            heroTl.play();
          },
          { once: true }
        );
      } else {
        heroTl.play();
      }

      heroTl
        .from('#site-header', {
          y: -24,
          opacity: 0,
          duration: 0.9,
          delay: 0.05,
        })
        .from(
          '#hero-media',
          {
            scale: 1.1,
            opacity: 0.8,
            duration: 1.6,
            ease: 'power2.out',
          },
          '<'
        )
        .from(
          '#hero-title .hero-title-line',
          {
            y: 50,
            opacity: 0,
            duration: 1.1,
            stagger: 0.18,
          },
          '-=1.2'
        )
        .from(
          '#hero-subtext',
          {
            y: 25,
            opacity: 0,
            duration: 0.8,
          },
          '-=0.7'
        )
        .from(
          '#hero-actions',
          {
            y: 20,
            opacity: 0,
            duration: 0.8,
          },
          '-=0.6'
        )
        .from(
          '#hero-indicator',
          {
            opacity: 0,
            duration: 0.8,
          },
          '-=0.4'
        );

      // Hero Parallax
      gsap.to('.hero-video', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-content', {
        opacity: 0,
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: '60% top',
          scrub: true,
        },
      });

      // Process Progress Line
      const processTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.process-section',
          start: 'top 65%',
          end: 'bottom 80%',
          scrub: true,
        },
      });

      processTimeline.to('#process-progress-line', {
        height: '100%',
        ease: 'none',
      });

      const steps = gsap.utils.toArray<HTMLElement>('.process-step-anim');
      steps.forEach((step) => {
        gsap.from(step, {
          y: 35,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: step,
            start: 'top 85%',
            once: true,
          },
        });
      });

      // Trust Section
      gsap.from('.trust-vehicle-image', {
        scale: 0.94,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.trust-section',
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.trust-statement-block', {
        y: 40,
        opacity: 0,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.trust-section',
          start: 'top 80%',
          once: true,
        },
      });

      // Closing Statement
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

      // Parallax Image
      gsap.fromTo('.cinematic-road-image', { yPercent: -8 }, {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: '.cinematic-visual-layer',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.from('.cinematic-road-image', {
        scale: 1.06,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.cinematic-visual-layer',
          start: 'top 85%',
          once: true,
        },
      });

      // Footer Grid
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

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <>
      <Preloader />

      <main>
        {/* =========================================================================
             SECTION 01 — HERO (CINEMATIC INTERACTIVE 5-SLIDE EXPERIENCE)
             ========================================================================= */}
        <HeroSlider />

        {/* =========================================================================
             SECTION 01B — ABOUT INTRODUCTION ("More Than a Drive.")
             ========================================================================= */}
        <AboutIntroSection />

        {/* =========================================================================
             SECTION 02 — SERVICES (FOUR CINEMATIC CHAPTERS)
             ========================================================================= */}
        <ServicesChapters />

        {/* =========================================================================
             SECTION 03 — HOW IT WORKS ("Simple from the Start.")
             ========================================================================= */}
        <section className="process-section" id="how-it-works">
          <div className="process-container">
            <div className="process-left-col process-header-anim">
              <h2 className="section-title">Simple from the Start.</h2>
              <p className="section-subtitle">
                A transparent three-step progression connecting you to verified automotive execution.
              </p>
            </div>

            <div className="process-right-col">
              <div className="process-progress-track">
                <div className="process-progress-bar" id="process-progress-line"></div>
              </div>

              <div className="process-steps-list">
                <div className="process-step-item process-step-anim">
                  <div className="step-index">01</div>
                  <div className="step-content">
                    <h3 className="step-title">Choose Your Service</h3>
                    <p className="step-text">
                      Select between vehicle purchase/sale, self-drive or chauffeured rental, driving academy, or roadside assistance.
                    </p>
                  </div>
                </div>

                <div className="process-step-item process-step-anim">
                  <div className="step-index">02</div>
                  <div className="step-content">
                    <h3 className="step-title">Share Your Requirements</h3>
                    <p className="step-text">
                      Provide vehicle details, schedule your inspection or rental slot, or pin your breakdown location.
                    </p>
                  </div>
                </div>

                <div className="process-step-item process-step-anim">
                  <div className="step-index">03</div>
                  <div className="step-content">
                    <h3 className="step-title">Receive Confirmation</h3>
                    <p className="step-text">
                      Receive verified partner credentials, confirmed service schedules, and real-time support.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
             SECTION 04 — WHY CARNEAR / TRUST (EDITORIAL BRAND STATEMENT)
             ========================================================================= */}
        <section className="trust-section" id="about">
          <div className="trust-container">
            <div className="trust-editorial-layout trust-anim">
              <div className="trust-visual-wrapper">
                <img
                  src="/assets/vehicles/car-model.png"
                  alt="CARNEAR Engineered Mobility"
                  className="trust-vehicle-image"
                  loading="eager"
                />
              </div>

              <div className="trust-statement-block">
                <h2 className="trust-headline">
                  Engineered for Complete Peace of Mind.
                </h2>
                <p className="trust-paragraph">
                  CARNEAR was created to eliminate the friction and uncertainty of automotive services. By coordinating certified vehicle inspections, background-checked chauffeurs, licensed driving instructors, and 24/7 on-demand roadside mechanics under one standard of quality, we ensure reliable mobility at every mile.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer
        closingTitleLine1="YOUR JOURNEY."
        closingTitleLine2="OUR DRIVE."
        closingSubtitle="Everything your automotive journey needs, brought together by CARNEAR."
        primaryCtaText="Explore Services"
        primaryCtaLink="#services"
        secondaryCtaText="Talk to an Advisor"
        secondaryCtaLink="https://www.whatsapp.com/?lang=en"
      />
    </>
  );
}
