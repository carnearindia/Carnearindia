'use client';

import React, { useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Footer } from '@/components/Footer';

const PHILOSOPHY = [
  {
    word: 'Convenience.',
    text: 'One platform replaces endless searching and scattered vendors, so every request is handled through clear, direct coordination.',
  },
  {
    word: 'Transparency.',
    text: 'Clear processes, honest pricing and direct communication at every step.',
  },
  {
    word: 'Dependable Coordination.',
    text: 'Every request gets hands-on follow-through and dedicated support, from start to finish.',
  },
];

const ECOSYSTEM = [
  {
    id: 'buy-sell',
    title: 'Buy / Sell',
    text: 'Coordinated vehicle evaluations and transparent matching for buyers and sellers.',
    cta: 'Explore Buy / Sell',
    href: '/services/buy-sell',
    image: '/assets/services/buy-sell.jpg',
    alt: 'A blue sports coupe parked on a desert trail at sunset',
    focus: '38% 60%',
  },
  {
    id: 'rent-a-car',
    title: 'Rent a Car',
    text: 'Self-drive rentals and chauffeur-driven options for every kind of journey.',
    cta: 'Explore Rentals',
    href: '/services/rent-a-car',
    image: '/assets/services/rentals.jpg',
    alt: 'A red performance car facing down a long palm-lined road',
    focus: '50% 86%',
  },
  {
    id: 'learn-driving',
    title: 'Learn Driving',
    text: 'Structured 10-day practical instruction designed to build confidence behind the wheel.',
    cta: 'Explore the Course',
    href: '/services/learn-driving',
    image: '/assets/services/driving-school.jpg',
    alt: 'A driver’s hand on the steering wheel at dusk, city lights ahead',
    focus: '55% 45%',
  },
  {
    id: 'get-assistance',
    title: 'Get Assistance',
    text: 'Mechanic response and recovery towing whenever your vehicle needs attention.',
    cta: 'Request Assistance',
    href: '/services/get-assistance',
    image: '/assets/services/assistance.jpg',
    alt: 'A mechanic’s hands holding a wrench over an open engine bay',
    focus: '55% 50%',
  },
];

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : () => {};

export default function AboutPage() {
  const rootRef = useRef<HTMLElement>(null);
  const [activePanel, setActivePanel] = useState(0);

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      root.querySelector<HTMLVideoElement>('.ab-hero-video')?.pause();
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const scrub = { start: 'top bottom', end: 'bottom top', scrub: true } as const;

      // ======================================================================
      // 1. HERO — opens from black, headline rises through its masks
      // ======================================================================
      const heroLines = q('.ab-hero-title .ab-line-in');
      gsap.set(heroLines, { yPercent: 118, skewY: 4, transformOrigin: 'left bottom' });
      gsap.set('.ab-hero-lead', { opacity: 0, y: 26 });
      gsap.set('.ab-hero-media', { opacity: 0, scale: 1.12 });
      gsap.set('.ab-scroll-cue', { opacity: 0 });

      gsap
        .timeline({ defaults: { ease: 'power3.out' }, delay: 0.15 })
        .to('.ab-hero-media', { opacity: 1, scale: 1, duration: 2.2, ease: 'power2.out' }, 0)
        .to(heroLines, { yPercent: 0, skewY: 0, duration: 1.4, stagger: 0.14, ease: 'power4.out' }, 0.35)
        .to('.ab-hero-lead', { opacity: 1, y: 0, duration: 1 }, 1.0)
        .to('.ab-scroll-cue', { opacity: 1, duration: 1 }, 1.4);

      gsap.fromTo(
        '.ab-hero-video',
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: { trigger: '.ab-hero', start: 'top top', end: 'bottom top', scrub: true },
        }
      );
      gsap.to('.ab-hero-copy', {
        y: -60,
        opacity: 0.0,
        ease: 'none',
        scrollTrigger: { trigger: '.ab-hero', start: '10% top', end: '75% top', scrub: true },
      });

      // ======================================================================
      // 2. STORY — asymmetric: photograph wipes in from the left
      // ======================================================================
      gsap.set('.ab-story-title .ab-line-in', { yPercent: 118, skewY: 4, transformOrigin: 'left bottom' });
      gsap.set('.ab-story-frame', { clipPath: 'inset(0% 100% 0% 0%)' });
      gsap.set('.ab-story-img', { scale: 1.25 });
      gsap.set('.ab-story-copy p', { opacity: 0, y: 28 });

      gsap
        .timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: '.ab-story', start: 'top 62%', toggleActions: 'play none none none' },
        })
        .to('.ab-story-frame', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power4.inOut' }, 0)
        .to('.ab-story-img', { scale: 1, duration: 2.2, ease: 'power2.out' }, 0)
        .to('.ab-story-title .ab-line-in', { yPercent: 0, skewY: 0, duration: 1.3, stagger: 0.12, ease: 'power4.out' }, 0.35)
        .to('.ab-story-copy p', { opacity: 1, y: 0, duration: 0.9, stagger: 0.16 }, 0.95);

      gsap.fromTo('.ab-story-img', { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.ab-story', ...scrub } });
      gsap.fromTo('.ab-story-figure', { y: 50 }, { y: -50, ease: 'none', scrollTrigger: { trigger: '.ab-story', ...scrub } });

      // ======================================================================
      // 3. PHILOSOPHY — three words that light up as you read down the page
      // ======================================================================
      q('.ab-phil-row').forEach((row, i) => {
        const word = row.querySelector('.ab-phil-word');
        const fill = row.querySelector('.ab-phil-rule-fill');
        const desc = row.querySelector('.ab-phil-desc');

        gsap.fromTo(
          word,
          { opacity: 0.14, x: i % 2 === 0 ? -48 : 48 },
          {
            opacity: 1,
            x: 0,
            ease: 'none',
            scrollTrigger: { trigger: row, start: 'top 86%', end: 'top 46%', scrub: true },
          }
        );
        gsap.fromTo(
          fill,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: row, start: 'top 62%', end: 'bottom 55%', scrub: true },
          }
        );
        gsap.fromTo(
          desc,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: row, start: 'top 62%', toggleActions: 'play none none none' },
          }
        );
      });

      // ======================================================================
      // 4. ECOSYSTEM — four photographic panels, each one a link
      // ======================================================================
      gsap.set('.ab-eco-title .ab-line-in', { yPercent: 118, skewY: 4, transformOrigin: 'left bottom' });
      gsap.set('.ab-eco-sub', { opacity: 0, y: 24 });
      gsap
        .timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: '.ab-eco-head', start: 'top 80%', toggleActions: 'play none none none' },
        })
        .to('.ab-eco-title .ab-line-in', { yPercent: 0, skewY: 0, duration: 1.3, stagger: 0.12, ease: 'power4.out' }, 0)
        .to('.ab-eco-sub', { opacity: 1, y: 0, duration: 0.9 }, 0.5);

      const mm = gsap.matchMedia();
      mm.add('(min-width: 1025px)', () => {
        gsap.set('.ab-panel', { clipPath: 'inset(100% 0% 0% 0%)' });
        gsap.set('.ab-panel-img', { scale: 1.3 });
        gsap
          .timeline({
            defaults: { ease: 'power4.inOut' },
            scrollTrigger: { trigger: '.ab-eco-panels', start: 'top 78%', toggleActions: 'play none none none' },
          })
          .to('.ab-panel', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, stagger: 0.14 }, 0)
          .to('.ab-panel-img', { scale: 1, duration: 2, stagger: 0.14, ease: 'power2.out' }, 0.1);
      });
      mm.add('(max-width: 1024px)', () => {
        q('.ab-panel').forEach((panel) => {
          const img = panel.querySelector('.ab-panel-img');
          gsap.fromTo(
            panel,
            { clipPath: 'inset(14% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.2,
              ease: 'power3.out',
              scrollTrigger: { trigger: panel, start: 'top 85%', toggleActions: 'play none none none' },
            }
          );
          gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: panel, ...scrub } });
        });
      });

      // ======================================================================
      // 5. CLOSING — the frame opens up to fill the screen
      // ======================================================================
      gsap.set('.ab-close-title .ab-line-in', { yPercent: 118, skewY: 4, transformOrigin: 'left bottom' });
      gsap.set('.ab-close-cta', { opacity: 0, y: 26 });

      gsap.fromTo(
        '.ab-close-media',
        { clipPath: 'inset(14% 7% 14% 7%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: { trigger: '.ab-close', start: 'top 90%', end: 'top 10%', scrub: true },
        }
      );
      gsap.fromTo('.ab-close-img', { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.ab-close', ...scrub } });
      gsap
        .timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: '.ab-close', start: 'top 45%', toggleActions: 'play none none none' },
        })
        .to('.ab-close-title .ab-line-in', { yPercent: 0, skewY: 0, duration: 1.4, stagger: 0.14, ease: 'power4.out' }, 0)
        .to('.ab-close-cta', { opacity: 1, y: 0, duration: 0.9 }, 0.8);

      // ======================================================================
      // Footer
      // ======================================================================
      gsap.from('.footer-anim', {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.site-footer', start: 'top 88%', toggleActions: 'play none none none' },
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => {});

    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, []);

  return (
    <>
      <main className="ab" ref={rootRef}>
        {/* ===================== 1. HERO ===================== */}
        <section className="ab-hero" aria-labelledby="ab-hero-title">
          <div className="ab-hero-media">
            <video
              className="ab-hero-video"
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster="/assets/hero/hero-poster.jpg"
              aria-hidden="true"
            >
              <source src="/assets/hero/hero-bg.mp4" type="video/mp4" />
            </video>
            <div className="ab-hero-shade" aria-hidden="true"></div>
          </div>

          <div className="ab-hero-copy">
            <h1 className="ab-hero-title" id="ab-hero-title">
              <span className="ab-line"><span className="ab-line-in">Mobility,</span></span>
              <span className="ab-line"><span className="ab-line-in">Made Simpler.</span></span>
            </h1>
            <p className="ab-hero-lead">
              CARNEAR brings essential automotive services together, helping people navigate
              vehicle ownership, rentals, driving education and roadside assistance through one
              dependable platform.
            </p>
          </div>

          <div className="ab-scroll-cue" aria-hidden="true"><span></span></div>
        </section>

        {/* ===================== 2. STORY ===================== */}
        <section className="ab-story" aria-labelledby="ab-story-title">
          <div className="ab-story-grid">
            <h2 className="ab-story-title" id="ab-story-title">
              <span className="ab-line"><span className="ab-line-in">Built around</span></span>
              <span className="ab-line"><span className="ab-line-in">every journey.</span></span>
            </h2>

            <figure className="ab-story-figure">
              <div className="ab-story-frame">
                <img
                  className="ab-story-img"
                  src="/assets/vehicles/indian-car-model.jpg"
                  alt="A black Indian SUV photographed in a dark studio"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </figure>

            <div className="ab-story-copy">
              <p>
                Automotive needs are rarely static. People buy and sell cars, rent for a weekend or
                a season, learn to drive, and sometimes need help at the side of the road.
              </p>
              <p>
                Each of those has usually meant a different vendor, a different process and a
                different set of unknowns. CARNEAR exists to bring them together in one place,
                under one standard of service.
              </p>
            </div>
          </div>
        </section>

        {/* ===================== 3. PHILOSOPHY ===================== */}
        <section className="ab-phil" aria-label="Our philosophy">
          <div className="ab-phil-list">
            {PHILOSOPHY.map((p) => (
              <div className="ab-phil-row" key={p.word}>
                <h2 className="ab-phil-word">{p.word}</h2>
                <span className="ab-phil-rule" aria-hidden="true">
                  <span className="ab-phil-rule-fill"></span>
                </span>
                <p className="ab-phil-desc">{p.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== 4. ECOSYSTEM ===================== */}
        <section className="ab-eco" aria-labelledby="ab-eco-title">
          <div className="ab-eco-head">
            <h2 className="ab-eco-title" id="ab-eco-title">
              <span className="ab-line"><span className="ab-line-in">Four services.</span></span>
              <span className="ab-line"><span className="ab-line-in">One platform.</span></span>
            </h2>
            <p className="ab-eco-sub">
              Everything your automotive journey needs, brought together by CARNEAR.
            </p>
          </div>

          <div className="ab-eco-panels">
            {ECOSYSTEM.map((s, i) => (
              <Link
                key={s.id}
                href={s.href}
                className={`ab-panel${i === activePanel ? ' is-active' : ''}`}
                onMouseEnter={() => setActivePanel(i)}
                onFocus={() => setActivePanel(i)}
                aria-label={`${s.title} — ${s.cta}`}
              >
                <img
                  className="ab-panel-img"
                  src={s.image}
                  alt={s.alt}
                  style={{ '--focus': s.focus } as React.CSSProperties}
                  loading="lazy"
                  decoding="async"
                />
                <span className="ab-panel-shade" aria-hidden="true"></span>
                <span className="ab-panel-body">
                  <span className="ab-panel-title">{s.title}</span>
                  <span className="ab-panel-more">
                    <span className="ab-panel-text">{s.text}</span>
                    <span className="ab-panel-cta">
                      {s.cta} <span aria-hidden="true">→</span>
                    </span>
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* ===================== 5. CLOSING ===================== */}
        <section className="ab-close" aria-labelledby="ab-close-title">
          <div className="ab-close-media">
            <img
              className="ab-close-img"
              src="/assets/closing/closing-poster-indian.jpg"
              alt="A sleek Indian coupe-SUV driving a winding mountain ghat road at sunset"
              loading="lazy"
              decoding="async"
            />
            <div className="ab-close-shade" aria-hidden="true"></div>
          </div>

          <div className="ab-close-copy">
            <h2 className="ab-close-title" id="ab-close-title">
              <span className="ab-line"><span className="ab-line-in">Your Journey.</span></span>
              <span className="ab-line"><span className="ab-line-in">Our Drive.</span></span>
            </h2>
            <div className="ab-close-cta">
              <Link href="/services" className="btn btn-accent btn-large">
                <span>Explore Services</span>
                <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" />
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer showClosingStatement={false} />
    </>
  );
}
