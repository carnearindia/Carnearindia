'use client';

import React, { useLayoutEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface ServiceChapter {
  id: string;
  /** Title split into two masked lines for the typographic reveal */
  lines: [string, string];
  description: string;
  ctaText: string;
  href: string;
  image: string;
  alt: string;
  /** CSS object-position focal point for the photograph */
  focus: string;
}

const CHAPTERS: ServiceChapter[] = [
  {
    id: 'buy-sell',
    lines: ['Buy /', 'Sell'],
    description:
      'Begin or conclude vehicle ownership with complete certainty. Submit vehicle details for comprehensive multi-point physical appraisal, verified valuation, and curated buyer matching.',
    ctaText: 'Explore Buy / Sell',
    href: '/services/buy-sell',
    image: '/assets/services/buy-sell.jpg',
    alt: 'A blue sports coupe parked on a desert trail at sunset',
    focus: '50% 62%',
  },
  {
    id: 'rent-a-car',
    lines: ['Rent', 'a Car'],
    description:
      'Experience uncompromised mobility across city commutes, weekend escapes, or long-distance travel. Select from premium curated self-drive fleets or vetted professional chauffeurs.',
    ctaText: 'Explore Rentals',
    href: '/services/rent-a-car',
    image: '/assets/services/rentals.jpg',
    alt: 'A red performance car facing down a long palm-lined road',
    focus: '50% 90%',
  },
  {
    id: 'learn-driving',
    lines: ['Learn', 'Driving'],
    description:
      'Cultivate lifelong defensive driving habits through our intensive 10-day one-on-one curriculum. Real-world traffic exposure, parking precision, and emergency maneuvers.',
    ctaText: 'Explore Course',
    href: '/services/learn-driving',
    image: '/assets/services/driving-school.jpg',
    alt: 'A driver’s hand on the steering wheel at dusk, city lights ahead',
    focus: '50% 42%',
  },
  {
    id: 'get-assistance',
    lines: ['Get', 'Assistance'],
    description:
      'Never face mechanical emergencies alone. Rapid certified mechanic triage, battery boosts, and flatbed recovery dispatched directly to your live breakdown coordinates 24/7.',
    ctaText: 'Request Assistance',
    href: '/services/get-assistance',
    image: '/assets/services/assistance.jpg',
    alt: 'A mechanic’s hands holding a wrench over an open engine bay',
    focus: '55% 50%',
  },
];

// Clip-path directions for chapters 2-4 (chapter 1 is simply there).
// Alternates horizontally / vertically so each cut feels deliberate.
const HIDDEN_CLIP = [
  'inset(0% 0% 0% 0%)',
  'inset(0% 0% 0% 100%)', // wipes in from the right
  'inset(0% 100% 0% 0%)', // wipes in from the left
  'inset(100% 0% 0% 0%)', // rises from the bottom
];
const SHOWN_CLIP = 'inset(0% 0% 0% 0%)';

// Timeline units: each chapter holds for HOLD, then the next one cuts in over CUT.
const HOLD = 0.6;
const CUT = 0.4;
const TOTAL = (CHAPTERS.length - 1) + HOLD; // 3.6
const SCROLL_PER_UNIT_VH = 0.75; // 75vh of scroll per timeline unit

const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : () => {};

export function ServicesChapters() {
  const sectionRef = useRef<HTMLElement>(null);

  useIsoLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(section);
      const chapters = q('.svc-chapter') as HTMLElement[];

      const parts = (ch: HTMLElement) => ({
        media: ch.querySelector<HTMLElement>('.svc-media')!,
        inner: ch.querySelector<HTMLElement>('.svc-media-inner')!,
        img: ch.querySelector<HTMLElement>('.svc-img')!,
        copy: ch.querySelector<HTMLElement>('.svc-copy-inner')!,
        lines: Array.from(ch.querySelectorAll<HTMLElement>('.svc-line-inner')),
        rest: Array.from(ch.querySelectorAll<HTMLElement>('.svc-desc, .svc-cta')),
      });

      // ======================================================================
      // DESKTOP: one pinned "film". A single scrubbed timeline cuts between
      // the four chapters. ~2.7 viewports of scroll in total, no snapping.
      // ======================================================================
      mm.add('(min-width: 1025px) and (prefers-reduced-motion: no-preference)', () => {
        section.classList.add('is-cinema');

        const p = chapters.map(parts);
        const progressFill = section.querySelector<HTMLElement>('.svc-progress-fill');

        // Initial states
        p.forEach((c, i) => {
          gsap.set(chapters[i], { zIndex: i + 1 });
          gsap.set(c.lines, { yPercent: 115 });
          gsap.set(c.rest, { opacity: 0, y: 28 });
          if (i > 0) {
            gsap.set(c.media, { clipPath: HIDDEN_CLIP[i] });
            gsap.set(c.inner, { scale: 1.3 });
          }
        });

        // Opening: chapter one introduces itself as the section arrives
        const intro = gsap.timeline({
          paused: true,
          defaults: { ease: 'power3.out' },
        });
        intro
          .fromTo(p[0].img, { scale: 1.18 }, { scale: 1, duration: 1.8, ease: 'power2.out' }, 0)
          .to(p[0].lines, { yPercent: 0, duration: 1.1, stagger: 0.12 }, 0.15)
          .to(p[0].rest, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12 }, 0.7);

        ScrollTrigger.create({
          trigger: section,
          start: 'top 65%',
          once: true,
          onEnter: () => intro.play(),
        });

        // The film
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${Math.round(window.innerHeight * TOTAL * SCROLL_PER_UNIT_VH)}`,
            pin: true,
            anticipatePin: 1,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });

        // Thin crimson line: progresses through all four chapters
        if (progressFill) {
          tl.fromTo(
            progressFill,
            { scaleX: 0.1 },
            { scaleX: 1, duration: TOTAL, ease: 'none' },
            0
          );
        }

        // Continuous parallax: image drifts one way, copy the other => depth
        p.forEach((c, i) => {
          const from = Math.max(0, i - (1 - HOLD));
          const to = Math.min(TOTAL, i + HOLD + CUT);
          tl.fromTo(c.img, { yPercent: 5 }, { yPercent: -5, duration: to - from }, from);
          tl.fromTo(c.copy, { y: 36 }, { y: -36, duration: to - from }, from);
        });

        // Cuts: chapter k -> k+1
        for (let k = 0; k < chapters.length - 1; k++) {
          const at = k + HOLD;
          const out = p[k];
          const inn = p[k + 1];

          // outgoing copy lifts away, image pushes in slightly
          tl.to(out.lines, { yPercent: -115, duration: CUT * 0.5, stagger: 0.03, ease: 'power2.in' }, at);
          tl.to(out.rest, { opacity: 0, y: -20, duration: CUT * 0.4, ease: 'power1.in' }, at);
          tl.fromTo(
            out.inner,
            { scale: 1 },
            { scale: 1.1, duration: CUT, ease: 'power1.inOut', immediateRender: false },
            at
          );

          // incoming photograph wipes in with a clip-path, settling from a deeper scale
          tl.to(inn.media, { clipPath: SHOWN_CLIP, duration: CUT, ease: 'power3.inOut' }, at);
          tl.to(inn.inner, { scale: 1, duration: CUT + 0.2, ease: 'power2.out' }, at);

          // incoming typography, staggered
          tl.to(
            inn.lines,
            { yPercent: 0, duration: CUT * 0.75, stagger: 0.07, ease: 'power3.out' },
            at + CUT * 0.4
          );
          tl.to(
            inn.rest,
            { opacity: 1, y: 0, duration: CUT * 0.5, stagger: 0.06, ease: 'power2.out' },
            at + CUT * 0.7
          );
        }

        // make sure the timeline spans exactly TOTAL units (last chapter holds)
        tl.set({}, {}, TOTAL);

        return () => {
          section.classList.remove('is-cinema');
        };
      });

      // ======================================================================
      // TABLET / MOBILE: natural stacked flow with light reveals. No pinning.
      // ======================================================================
      mm.add('(max-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        chapters.forEach((ch) => {
          const c = parts(ch);

          gsap.fromTo(
            c.media,
            { clipPath: 'inset(12% 0% 0% 0%)' },
            {
              clipPath: SHOWN_CLIP,
              duration: 1.1,
              ease: 'power3.out',
              scrollTrigger: { trigger: ch, start: 'top 85%', toggleActions: 'play none none none' },
            }
          );

          gsap.fromTo(
            c.img,
            { yPercent: 4 },
            {
              yPercent: -4,
              ease: 'none',
              scrollTrigger: { trigger: ch, start: 'top bottom', end: 'bottom top', scrub: true },
            }
          );

          gsap.set(c.lines, { yPercent: 115 });
          gsap.set(c.rest, { opacity: 0, y: 22 });
          const copyTl = gsap.timeline({
            scrollTrigger: { trigger: c.copy, start: 'top 88%', toggleActions: 'play none none none' },
          });
          copyTl
            .to(c.lines, { yPercent: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' })
            .to(
              c.rest,
              { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: 'power2.out' },
              '-=0.5'
            );
        });
      });
    }, section);

    // Layout can shift once webfonts / images settle: re-measure the pin.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => {});

    return () => {
      window.removeEventListener('load', refresh);
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="svc-film"
      id="services"
      aria-labelledby="services-title"
    >
      <h2 className="sr-only" id="services-title">
        CARNEAR Services
      </h2>

      <div className="svc-stage">
        {CHAPTERS.map((c, i) => (
          <article
            key={c.id}
            className={`svc-chapter svc-${c.id}${i % 2 === 1 ? ' is-flip' : ''}`}
          >
            <div className="svc-media">
              <div className="svc-media-inner">
                <img
                  className="svc-img"
                  src={c.image}
                  alt={c.alt}
                  style={{ '--focus': c.focus } as React.CSSProperties}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </div>
              <div className="svc-shade" aria-hidden="true"></div>
            </div>

            <div className="svc-copy">
              <div className="svc-copy-inner">
                <h3 className="svc-title">
                  {c.lines.map((line) => (
                    <span className="svc-line" key={line}>
                      <span className="svc-line-inner">{line}</span>
                    </span>
                  ))}
                </h3>
                <p className="svc-desc">{c.description}</p>
                <Link href={c.href} className="btn btn-accent svc-cta">
                  <span>{c.ctaText}</span>
                  <svg
                    viewBox="0 0 12 12"
                    width="12"
                    height="12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" />
                  </svg>
                </Link>
              </div>
            </div>
          </article>
        ))}

        <div className="svc-progress" aria-hidden="true">
          <span className="svc-progress-fill"></span>
        </div>
      </div>
    </section>
  );
}
