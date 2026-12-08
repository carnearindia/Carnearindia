'use client';

import React, { useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const SERVICE_LINKS = [
  { label: 'Buy / Sell', href: '/services/buy-sell' },
  { label: 'Rent a Car', href: '/services/rent-a-car' },
  { label: 'Learn Driving', href: '/services/learn-driving' },
  { label: 'Get Assistance', href: '/services/get-assistance' },
];

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : () => {};

export function AboutIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(section);
      const lines = q('.ai-line-inner');
      const frame = q('.ai-frame');
      const img = q('.ai-img');
      const figure = q('.ai-figure');
      const body = q('.ai-lead, .ai-link, .ai-cta');

      // Hidden start states (set before first paint, so there is no flash)
      gsap.set(lines, { yPercent: 118, skewY: 5, transformOrigin: 'left bottom' });
      gsap.set(frame, { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(img, { scale: 1.4, transformOrigin: '53% 62%' });
      gsap.set(body, { opacity: 0, y: 26 });

      // One choreographed entrance: headline -> photograph -> copy
      const intro = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      });

      intro
        .to(lines, { yPercent: 0, skewY: 0, duration: 1.3, stagger: 0.14, ease: 'power4.out' }, 0)
        .to(frame, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power4.inOut' }, 0.25)
        .to(img, { scale: 1.06, duration: 2, ease: 'power2.out' }, 0.25)
        .to(body, { opacity: 1, y: 0, duration: 0.9, stagger: 0.09, clearProps: 'transform' }, 0.85);

      // Parallax: photograph drifts inside its frame, the frame drifts against the page
      gsap.fromTo(
        img,
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );

      gsap.fromTo(
        figure,
        { y: 28 },
        {
          y: -28,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="about-intro"
      id="about-intro"
      aria-labelledby="about-intro-title"
    >
      <div className="ai-wrap">
        <div className="ai-text">
        <h2 className="ai-title" id="about-intro-title">
          <span className="ai-line">
            <span className="ai-line-inner">More Than</span>
          </span>
          <span className="ai-line">
            <span className="ai-line-inner">a Drive.</span>
          </span>
        </h2>

        <div className="ai-body">
          <p className="ai-lead">
            CARNEAR brings vehicle ownership, rentals, driving education and roadside assistance
            together in one place, so every part of your life with a car feels simpler.
          </p>

          <ul className="ai-links" aria-label="CARNEAR services">
            {SERVICE_LINKS.map((s) => (
              <li key={s.href} className="ai-link">
                <Link href={s.href}>
                  <span>{s.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <Link href="/about" className="ai-cta" id="about-intro-cta">
            <span>Discover Our Story</span>
            <span className="ai-cta-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
        </div>

        <figure className="ai-figure">
          <div className="ai-frame">
            <img
              src="/assets/closing/closing-poster-indian.jpg"
              alt="A sleek Indian coupe-SUV driving a winding mountain ghat road at sunset"
              className="ai-img"
              loading="lazy"
              decoding="async"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
