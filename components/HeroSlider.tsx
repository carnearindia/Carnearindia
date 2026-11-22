'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import gsap from 'gsap';

export interface SlideData {
  id: string;
  category: string;
  categoryNumber: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  primaryCtaText: string;
  primaryCtaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  isExternalSecondary?: boolean;
  mediaType: 'video' | 'image';
  mediaSrc: string;
  posterSrc?: string;
  altText: string;
  badge?: string;
}

const SLIDES: SlideData[] = [
  {
    id: 'intro',
    category: 'THE CARNEAR STANDARD',
    categoryNumber: '01',
    titleLine1: 'Your Car. Your Journey.',
    titleLine2: 'Our Responsibility.',
    description: 'Your automotive needs, brought together through one dependable service platform.',
    primaryCtaText: 'Explore Our Services',
    primaryCtaLink: '#services',
    secondaryCtaText: 'Talk to an Advisor →',
    secondaryCtaLink: 'https://www.whatsapp.com/?lang=en',
    isExternalSecondary: true,
    mediaType: 'video',
    mediaSrc: '/assets/hero/hero-bg.mp4',
    posterSrc: '/assets/hero/hero-poster.jpg',
    altText: 'CARNEAR Automotive Cockpit Vision',
  },
  {
    id: 'buy-sell',
    category: 'ACQUISITION & VALUATION',
    categoryNumber: '02',
    titleLine1: 'Precision Ownership.',
    titleLine2: 'Verified Without Compromise.',
    description: 'Submit your vehicle for multi-point physical inspection, transparent valuation, and curated matching with verified buyers.',
    primaryCtaText: 'Explore Buy / Sell',
    primaryCtaLink: '/services/buy-sell',
    secondaryCtaText: 'Book Inspection →',
    secondaryCtaLink: '/contact?category=Buy+%2F+Sell',
    isExternalSecondary: false,
    mediaType: 'image',
    mediaSrc: '/assets/services/buy-sell.jpg',
    altText: 'CARNEAR Precision Vehicle Inspection',
    badge: 'CERTIFIED MULTI-POINT EVALUATION',
  },
  {
    id: 'rentals',
    category: 'FREEDOM & MOBILITY',
    categoryNumber: '03',
    titleLine1: 'The Open Road.',
    titleLine2: 'Entirely on Your Terms.',
    description: 'Premium self-drive fleets and vetted professional chauffeurs tailored for city commutes, weekend escapes, and cross-country journeys.',
    primaryCtaText: 'Reserve Your Drive',
    primaryCtaLink: '/services/rent-a-car',
    secondaryCtaText: 'View 3 Configurations →',
    secondaryCtaLink: '/services/rent-a-car',
    isExternalSecondary: false,
    mediaType: 'image',
    mediaSrc: '/assets/services/rentals.jpg',
    altText: 'CARNEAR Luxury Fleet on Open Highway',
    badge: '3 TAILORED FLEET CONFIGURATIONS',
  },
  {
    id: 'learn-driving',
    category: 'EDUCATION & MASTERY',
    categoryNumber: '04',
    titleLine1: 'Confidence Begins',
    titleLine2: 'Behind the Wheel.',
    description: 'Master real-world traffic dynamics and defensive habits with our 10-day structured one-on-one practical curriculum. ₹3,500 all-inclusive.',
    primaryCtaText: 'Enroll in Course',
    primaryCtaLink: '/services/learn-driving',
    secondaryCtaText: '10-Day Curriculum →',
    secondaryCtaLink: '/services/learn-driving',
    isExternalSecondary: false,
    mediaType: 'image',
    mediaSrc: '/assets/services/driving-school.jpg',
    altText: 'CARNEAR Driving Academy In-Cabin Perspective',
    badge: '10 DAYS · ₹3,500 ALL-INCLUSIVE',
  },
  {
    id: 'assistance',
    category: '24/7 RAPID RESPONSE',
    categoryNumber: '05',
    titleLine1: 'Help is Already Moving.',
    titleLine2: 'Support When It Matters.',
    description: 'Rapid certified mechanic triage and flatbed recovery towing deployed directly to your pinned breakdown coordinates.',
    primaryCtaText: 'Request Assistance',
    primaryCtaLink: '/services/get-assistance',
    secondaryCtaText: 'Emergency Line →',
    secondaryCtaLink: 'https://www.whatsapp.com/?lang=en',
    isExternalSecondary: true,
    mediaType: 'image',
    mediaSrc: '/assets/services/assistance.jpg',
    altText: 'CARNEAR Certified Roadside Mechanic Response',
    badge: 'LIVE ON-DEMAND DISPATCH',
  },
];

const AUTOPLAY_DURATION = 7000; // 7 seconds per slide

export function HeroSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const slidesRef = useRef<(HTMLDivElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const carRunnerRef = useRef<HTMLDivElement>(null);
  const progressTweenRef = useRef<gsap.core.Tween | null>(null);
  const progressValRef = useRef<{ value: number }>({ value: 0 });
  const mouseIdleTimerRef = useRef<NodeJS.Timeout | null>(null);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const currentIndexRef = useRef<number>(0);

  // Keep currentIndexRef synced
  useEffect(() => {
    currentIndexRef.current = currentIndex;
  }, [currentIndex]);

  // Transition handler using GSAP
  const goToSlide = useCallback(
    (targetIndex: number, direction: 'next' | 'prev' = 'next') => {
      const outgoingIndex = currentIndexRef.current;
      if (targetIndex === outgoingIndex) return;

      // Update state immediately so tabs & counter reflect selection instantly
      setCurrentIndex(targetIndex);
      currentIndexRef.current = targetIndex;
      setIsAnimating(true);

      const outgoingSlide = slidesRef.current[outgoingIndex];
      const incomingSlide = slidesRef.current[targetIndex];

      if (!outgoingSlide || !incomingSlide) {
        setIsAnimating(false);
        return;
      }

      // Kill any running transition
      if (activeTlRef.current) {
        activeTlRef.current.kill();
      }

      // Clean other slides
      slidesRef.current.forEach((slide, idx) => {
        if (slide && idx !== outgoingIndex && idx !== targetIndex) {
          slide.style.visibility = 'hidden';
          slide.style.opacity = '0';
          slide.style.zIndex = '1';
          slide.style.pointerEvents = 'none';
        }
      });

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Ensure incoming slide is positioned and visible for animation
      incomingSlide.style.zIndex = '3';
      outgoingSlide.style.zIndex = '2';
      incomingSlide.style.visibility = 'visible';
      incomingSlide.style.pointerEvents = 'auto';

      if (prefersReducedMotion) {
        gsap.set(outgoingSlide, { opacity: 0, visibility: 'hidden', pointerEvents: 'none', zIndex: 1 });
        gsap.set(incomingSlide, { opacity: 1, visibility: 'visible', pointerEvents: 'auto', zIndex: 2 });
        setIsAnimating(false);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(outgoingSlide, {
            visibility: 'hidden',
            pointerEvents: 'none',
            zIndex: '1',
            opacity: 0,
          });
          incomingSlide.style.zIndex = '2';
          setIsAnimating(false);

          // Handle Video playback on Slide 1
          if (targetIndex === 0 && videoRef.current) {
            videoRef.current.play().catch(() => {});
          } else if (targetIndex !== 0 && videoRef.current) {
            videoRef.current.pause();
          }
        },
      });
      activeTlRef.current = tl;

      // Target elements
      const outContent = outgoingSlide.querySelector('.hero-slide-content');
      const inContent = incomingSlide.querySelector('.hero-slide-content');
      const outMedia = outgoingSlide.querySelector('.hero-slide-media-inner');
      const inMedia = incomingSlide.querySelector('.hero-slide-media-inner');

      const inEyebrow = incomingSlide.querySelector('.slide-eyebrow');
      const inTitle = incomingSlide.querySelectorAll('.hero-title-line');
      const inDesc = incomingSlide.querySelector('.hero-subtext');
      const inActions = incomingSlide.querySelector('.hero-actions');
      const inBadge = incomingSlide.querySelector('.slide-badge-pill');

      // Outgoing animation
      if (outContent) {
        tl.to(
          outContent,
          {
            opacity: 0,
            y: direction === 'next' ? -20 : 20,
            duration: 0.35,
            ease: 'power2.in',
          },
          0
        );
      }

      if (outMedia) {
        tl.to(
          outMedia,
          {
            scale: 1.03,
            opacity: 0,
            duration: 0.55,
            ease: 'power2.inOut',
          },
          0.05
        );
      }

      // Incoming animation
      if (inMedia) {
        tl.fromTo(
          inMedia,
          {
            scale: 1.06,
            opacity: 0,
          },
          {
            scale: 1.0,
            opacity: 1,
            duration: 0.65,
            ease: 'power2.out',
          },
          0.15
        );
      }

      tl.fromTo(
        incomingSlide,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: 'none' },
        0.15
      );

      // Incoming content stagger
      if (inContent) {
        tl.fromTo(
          inContent,
          { opacity: 0 },
          { opacity: 1, duration: 0.15 },
          0.2
        );
      }

      if (inBadge) {
        tl.fromTo(
          inBadge,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' },
          0.22
        );
      }

      if (inEyebrow) {
        tl.fromTo(
          inEyebrow,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, ease: 'power3.out' },
          0.24
        );
      }

      if (inTitle && inTitle.length > 0) {
        tl.fromTo(
          inTitle,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, stagger: 0.08, ease: 'power3.out' },
          0.28
        );
      }

      if (inDesc) {
        tl.fromTo(
          inDesc,
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' },
          0.38
        );
      }

      if (inActions) {
        tl.fromTo(
          inActions,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' },
          0.44
        );
      }
    },
    []
  );

  const nextSlide = useCallback(() => {
    const next = (currentIndexRef.current + 1) % SLIDES.length;
    goToSlide(next, 'next');
  }, [goToSlide]);

  const prevSlide = useCallback(() => {
    const prev = (currentIndexRef.current - 1 + SLIDES.length) % SLIDES.length;
    goToSlide(prev, 'prev');
  }, [goToSlide]);

  // Update progress bar fill and red car runner position
  const updateProgressVisuals = useCallback((val: number) => {
    if (progressFillRef.current) {
      progressFillRef.current.style.transform = `scaleX(${val})`;
    }
    if (carRunnerRef.current && containerRef.current) {
      const containerWidth = containerRef.current.offsetWidth || window.innerWidth;
      const carWidth = 52;
      const xPos = val * (containerWidth - carWidth);
      carRunnerRef.current.style.transform = `translateX(${Math.max(0, xPos)}px)`;
    }
  }, []);

  // Slide autoplay cycle
  useEffect(() => {
    // Kill existing autoplay tween
    if (progressTweenRef.current) {
      progressTweenRef.current.kill();
    }

    // Reset progress to 0
    progressValRef.current.value = 0;
    updateProgressVisuals(0);

    // Create new smooth tween from 0 to 1 over AUTOPLAY_DURATION
    progressTweenRef.current = gsap.to(progressValRef.current, {
      value: 1,
      duration: AUTOPLAY_DURATION / 1000,
      ease: 'none',
      onUpdate: () => {
        updateProgressVisuals(progressValRef.current.value);
      },
      onComplete: () => {
        nextSlide();
      },
    });

    // If currently paused, pause the new tween immediately
    if (isPaused) {
      progressTweenRef.current.pause();
    }

    return () => {
      if (progressTweenRef.current) {
        progressTweenRef.current.kill();
      }
    };
  }, [currentIndex, nextSlide, updateProgressVisuals]);

  // Handle Pause / Resume without restarting from 0%
  useEffect(() => {
    if (!progressTweenRef.current) return;
    if (isPaused) {
      progressTweenRef.current.pause();
    } else {
      progressTweenRef.current.resume();
    }
  }, [isPaused]);

  // Window resize handler to maintain accurate car position
  useEffect(() => {
    const handleResize = () => {
      updateProgressVisuals(progressValRef.current.value);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [updateProgressVisuals]);

  // Active mouse movement detection:
  // Cursor moving -> pause slider
  // Cursor stationary for 700ms -> resume slider
  const handleMouseMove = useCallback(() => {
    setIsPaused(true);

    if (mouseIdleTimerRef.current) {
      clearTimeout(mouseIdleTimerRef.current);
    }

    mouseIdleTimerRef.current = setTimeout(() => {
      setIsPaused(false);
    }, 700);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (mouseIdleTimerRef.current) {
      clearTimeout(mouseIdleTimerRef.current);
    }
    setIsPaused(false);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  // Touch Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    const deltaY = e.changedTouches[0].clientY - touchStartY.current;

    // Horizontal swipe threshold
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  // Video Autoplay Resilience on Slide 1
  useEffect(() => {
    if (videoRef.current && currentIndex === 0) {
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  }, [currentIndex]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (mouseIdleTimerRef.current) clearTimeout(mouseIdleTimerRef.current);
    };
  }, []);

  return (
    <section
      className="hero-section hero-slider-container"
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="CARNEAR Automotive Campaign Carousel"
    >
      {/* Slides Container */}
      <div className="hero-slides-wrapper">
        {SLIDES.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={slide.id}
              ref={(el) => {
                slidesRef.current[index] = el;
              }}
              className={`hero-slide-item ${isActive ? 'is-active' : ''} slide-theme-${slide.id}`}
              style={{
                zIndex: isActive ? 2 : 1,
                visibility: isActive ? 'visible' : 'hidden',
                opacity: isActive ? 1 : 0,
                pointerEvents: isActive ? 'auto' : 'none',
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${SLIDES.length}: ${slide.category}`}
            >
              {/* Slide Background Visual Media */}
              <div className="hero-slide-media" id={index === 0 ? 'hero-media' : undefined}>
                <div className="hero-slide-media-inner">
                  {slide.mediaType === 'video' ? (
                    <video
                      ref={videoRef}
                      className="hero-video"
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="auto"
                      poster={slide.posterSrc}
                    >
                      <source src={slide.mediaSrc} type="video/mp4" />
                    </video>
                  ) : (
                    <img
                      src={slide.mediaSrc}
                      alt={slide.altText}
                      className="hero-slide-image"
                      loading={index < 2 ? 'eager' : 'lazy'}
                    />
                  )}
                </div>
                {/* Custom Cinematic Grade Vignette per slide */}
                <div className={`hero-vignette hero-vignette-${slide.id}`}></div>
              </div>

              {/* Slide Text Content Container */}
              <div className="hero-container">
                <div className="hero-content hero-slide-content">
                  {/* Category Eyebrow & Optional Badge */}
                  <div className="slide-meta-row">
                    <span className="slide-eyebrow">
                      <span className="eyebrow-accent-dot"></span>
                      {slide.categoryNumber} // {slide.category}
                    </span>
                    {slide.badge && (
                      <span className="slide-badge-pill">{slide.badge}</span>
                    )}
                  </div>

                  {/* Editorial Headline */}
                  <h1 className="hero-title" id={index === 0 ? 'hero-title' : undefined}>
                    <span className="hero-title-line">{slide.titleLine1}</span>
                    <span className="hero-title-line hero-title-dimmed">
                      {slide.titleLine2}
                    </span>
                  </h1>

                  {/* Supporting Description */}
                  <p className="hero-subtext" id={index === 0 ? 'hero-subtext' : undefined}>
                    {slide.description}
                  </p>

                  {/* CTA Actions */}
                  <div className="hero-actions" id={index === 0 ? 'hero-actions' : undefined}>
                    <Link
                      href={slide.primaryCtaLink}
                      className="btn btn-accent hero-primary-btn"
                    >
                      <span>{slide.primaryCtaText}</span>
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

                    {slide.isExternalSecondary ? (
                      <a
                        href={slide.secondaryCtaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hero-text-link"
                      >
                        <span>{slide.secondaryCtaText}</span>
                      </a>
                    ) : (
                      <Link href={slide.secondaryCtaLink} className="hero-text-link">
                        <span>{slide.secondaryCtaText}</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Side Edge Navigation with Red Blur Gradient on Hover (Left / Right) */}
      <button
        type="button"
        className="hero-nav-edge hero-nav-left"
        aria-label="Previous slide"
        onClick={(e) => {
          e.stopPropagation();
          prevSlide();
        }}
      >
        <span className="hero-nav-glow hero-nav-glow-left" aria-hidden="true" />
        <span className="hero-nav-chevron hero-chevron-left" aria-hidden="true">
          <svg width="22" height="44" viewBox="0 0 20 40" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 6L4 20L14 34" />
          </svg>
        </span>
      </button>

      <button
        type="button"
        className="hero-nav-edge hero-nav-right"
        aria-label="Next slide"
        onClick={(e) => {
          e.stopPropagation();
          nextSlide();
        }}
      >
        <span className="hero-nav-glow hero-nav-glow-right" aria-hidden="true" />
        <span className="hero-nav-chevron hero-chevron-right" aria-hidden="true">
          <svg width="22" height="44" viewBox="0 0 20 40" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6L16 20L6 34" />
          </svg>
        </span>
      </button>

      {/* Editorial Minimalist Slider Navigation Dock */}
      <div className="slider-bottom-dock">
        {/* Scroll Indicator (Only on Slide 1) */}
        <div className="dock-left-col" id="hero-indicator">
          <a
            href="#services"
            className="scroll-down-indicator"
            aria-label="Scroll down to services"
          >
            <span className="scroll-down-line"></span>
          </a>
        </div>

        {/* Minimalist Slide Counter (Bottom Right, no bulky buttons) */}
        <div className="slider-bottom-counter" aria-live="polite">
          <span className="count-current">{currentIndex + 1}</span>
          <span className="count-sep">/</span>
          <span className="count-total">{SLIDES.length}</span>
        </div>
      </div>

      {/* Red Car Autoplay Progress Bar at Bottom of 100vh Hero */}
      <div className="hero-bottom-car-progress" aria-hidden="true">
        <div className="car-progress-road-track">
          <div className="car-progress-fill" ref={progressFillRef} />
        </div>
        <div className="car-progress-runner" ref={carRunnerRef}>
          <svg
            className="progress-car-icon"
            viewBox="0 0 54 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Ground shadow beneath wheels */}
            <ellipse cx="27" cy="18" rx="24" ry="2" fill="rgba(0, 0, 0, 0.4)" />

            {/* Aerodynamic Sports Car Body in CARNEAR Crimson */}
            <path
              d="M3 14 C5 14 8 14 10 14 C11 11.2 13.5 9 17 9 C20.5 9 23 11.2 24 14 C28 14 33 14 37 14 C38 11.2 40.5 9 44 9 C47.5 9 50 11.2 51 14 C52.5 14 53.5 13 53.5 11.5 C53.5 8.5 49.5 6.5 45 6 L36.5 3 C32 1.2 26 1 20.5 1.5 C13.5 2.2 9 4.8 5 8 C2.5 10 2 12 2 14 Z"
              fill="#FE0100"
            />

            {/* Cockpit Canopy */}
            <path
              d="M20.5 3 C25.5 2.6 31 2.8 35 4.5 L40.5 7.2 C37 7.5 27 7.6 18.5 7.8 C16.5 5.8 18 4.2 20.5 3 Z"
              fill="#0E0E0E"
              opacity="0.85"
            />

            {/* Wheels */}
            <circle cx="17" cy="14" r="3.8" fill="#111111" stroke="#FE0100" strokeWidth="1.2" />
            <circle cx="17" cy="14" r="1.5" fill="#FE0100" />
            <circle cx="44" cy="14" r="3.8" fill="#111111" stroke="#FE0100" strokeWidth="1.2" />
            <circle cx="44" cy="14" r="1.5" fill="#FE0100" />

            {/* Xenon Headlight Beam */}
            <ellipse cx="52.5" cy="10" rx="1.5" ry="1" fill="#FFFFFF" />

            {/* Crimson Taillight Trace */}
            <line x1="2" y1="9.5" x2="4.5" y2="9.5" stroke="#FF4D4D" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </section>
  );
}
