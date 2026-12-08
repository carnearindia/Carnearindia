'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { CARNEAR_PRELOADER_DATA, LogoPathItem } from '@/lib/preloaderData';

export function Preloader() {
  const pathname = usePathname();
  const [active, setActive] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const laserSweepRef = useRef<HTMLDivElement>(null);
  const strokeLayerRef = useRef<SVGGElement>(null);
  const solidLayerRef = useRef<SVGGElement>(null);
  const clipGroupRef = useRef<SVGClipPathElement>(null);
  const laserSheenRef = useRef<SVGGElement>(null);
  const laserSheenRectRef = useRef<SVGRectElement>(null);

  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevPathnameRef = useRef<string | null>(null);
  const hasMountedRef = useRef(false);

  const playPreloader = useCallback((speedMultiplier = 1) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (containerRef.current) {
        containerRef.current.classList.add('is-hidden');
        containerRef.current.style.display = 'none';
      }
      window.dispatchEvent(new CustomEvent('carnear:preloader:complete'));
      document.body.classList.add('preloader-completed');
      setActive(false);
      return;
    }

    if (activeTlRef.current) {
      activeTlRef.current.kill();
      activeTlRef.current = null;
    }
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }

    const container = containerRef.current;
    const strokeLayer = strokeLayerRef.current;
    const solidLayer = solidLayerRef.current;
    const clipGroup = clipGroupRef.current;

    if (!container || !strokeLayer || !solidLayer || !clipGroup) return;

    setActive(true);
    container.classList.remove('is-hidden');
    container.style.display = 'flex';
    gsap.set(container, { opacity: 1, scale: 1 });

    const currentTheme = (
      document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
    ) as 'dark' | 'light';
    const themeData = CARNEAR_PRELOADER_DATA[currentTheme] || CARNEAR_PRELOADER_DATA.dark;

    strokeLayer.innerHTML = '';
    solidLayer.innerHTML = '';
    clipGroup.innerHTML = '';

    const carStrokeEls: SVGPathElement[] = [];
    const accentStrokeEls: SVGPathElement[] = [];
    const letterStrokeEls: SVGPathElement[] = [];

    const createPath = (item: LogoPathItem, className: string, isStroke: boolean) => {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', item.d);
      if (isStroke) {
        p.setAttribute('class', `preloader-stroke-path ${className}`);
        p.setAttribute(
          'stroke',
          item.stroke ||
            (className.includes('car')
              ? '#FE0100'
              : currentTheme === 'light'
                ? '#090909'
                : '#FEFEFE')
        );
        p.setAttribute('fill', 'none');
      } else {
        p.setAttribute('fill', item.fill);
      }
      return p;
    };

    themeData.car.forEach((item) => {
      const sp = createPath(item, 'stroke-car', true);
      strokeLayer.appendChild(sp);
      carStrokeEls.push(sp);
      solidLayer.appendChild(createPath(item, '', false));
      clipGroup.appendChild(createPath(item, '', false));
    });

    themeData.accentTriangle.forEach((item) => {
      const sp = createPath(item, 'stroke-accent', true);
      strokeLayer.appendChild(sp);
      accentStrokeEls.push(sp);
      solidLayer.appendChild(createPath(item, '', false));
      clipGroup.appendChild(createPath(item, '', false));
    });

    themeData.letters.forEach((item) => {
      const sp = createPath(item, 'stroke-text', true);
      strokeLayer.appendChild(sp);
      letterStrokeEls.push(sp);
      solidLayer.appendChild(createPath(item, '', false));
      clipGroup.appendChild(createPath(item, '', false));
    });

    const allStrokes = [...carStrokeEls, ...accentStrokeEls, ...letterStrokeEls];
    allStrokes.forEach((el) => {
      try {
        const len = el.getTotalLength() || 600;
        el.style.strokeDasharray = `${len + 2}`;
        el.style.strokeDashoffset = `${len + 2}`;
      } catch {
        el.style.strokeDasharray = '600';
        el.style.strokeDashoffset = '600';
      }
    });

    gsap.set(logoWrapRef.current, { scale: 0.98, opacity: 1 });
    gsap.set(solidLayer, { opacity: 0 });
    gsap.set(strokeLayer, { opacity: 1 });
    if (auraRef.current) gsap.set(auraRef.current, { opacity: 0, scale: 0.85 });
    if (laserSweepRef.current) gsap.set(laserSweepRef.current, { x: -160, opacity: 0 });
    if (laserSheenRef.current) gsap.set(laserSheenRef.current, { opacity: 0 });
    if (laserSheenRectRef.current) gsap.set(laserSheenRectRef.current, { x: -450 });

    const dismiss = () => {
      if (!containerRef.current) return;
      containerRef.current.classList.add('is-hidden');
      containerRef.current.style.display = 'none';
      window.dispatchEvent(new CustomEvent('carnear:preloader:complete'));
      document.body.classList.add('preloader-completed');
      setActive(false);
    };

    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      onComplete: dismiss,
    });
    activeTlRef.current = tl;

    if (auraRef.current) {
      tl.to(
        auraRef.current,
        {
          opacity: currentTheme === 'dark' ? 0.35 : 0.18,
          scale: 1.0,
          duration: 0.35,
          ease: 'power1.out',
        },
        0.02
      );
    }

    carStrokeEls.forEach((el, index) => {
      tl.to(
        el,
        {
          strokeDashoffset: 0,
          duration: index === 0 ? 0.36 : 0.3,
          ease: 'power3.out',
        },
        0.08 + index * 0.012
      );
    });

    accentStrokeEls.forEach((el) => {
      tl.to(
        el,
        {
          strokeDashoffset: 0,
          duration: 0.22,
          ease: 'power2.out',
        },
        0.18
      );
    });

    letterStrokeEls.forEach((el, index) => {
      tl.to(
        el,
        {
          strokeDashoffset: 0,
          duration: 0.26,
          ease: 'power2.out',
        },
        0.14 + index * 0.022
      );
    });

    const wrapWidth = logoWrapRef.current?.offsetWidth || 540;
    const laserEndX = wrapWidth + 180;

    if (laserSweepRef.current) {
      tl.to(laserSweepRef.current, { opacity: 1, duration: 0.05, ease: 'power1.out' }, 0.44);
      tl.to(laserSweepRef.current, { x: laserEndX, duration: 0.44, ease: 'power2.inOut' }, 0.44);
      tl.to(laserSweepRef.current, { opacity: 0, duration: 0.08, ease: 'power1.in' }, 0.86);
    }

    if (laserSheenRef.current && laserSheenRectRef.current) {
      tl.set(laserSheenRef.current, { opacity: 1 }, 0.44);
      tl.to(laserSheenRectRef.current, { x: 1400, duration: 0.44, ease: 'power2.inOut' }, 0.44);
      tl.to(laserSheenRef.current, { opacity: 0, duration: 0.08, ease: 'power1.in' }, 0.86);
    }

    tl.to(solidLayer, { opacity: 1, duration: 0.18, ease: 'power2.out' }, 0.6);
    tl.to(strokeLayer, { opacity: 0, duration: 0.16, ease: 'power1.out' }, 0.72);

    tl.to(logoWrapRef.current, { scale: 1.015, duration: 0.14, ease: 'power1.out' }, 0.88);
    tl.to(logoWrapRef.current, { scale: 1.0, duration: 0.2, ease: 'power2.inOut' }, 1.02);

    if (auraRef.current) {
      tl.to(auraRef.current, { opacity: 0, duration: 0.28 }, 1.25);
    }

    tl.to(
      container,
      {
        opacity: 0,
        scale: 1.025,
        duration: 0.36,
        ease: 'power2.inOut',
        onStart: () => {
          window.dispatchEvent(new CustomEvent('carnear:preloader:complete'));
          document.body.classList.add('preloader-completed');
        },
      },
      1.25
    );

    tl.timeScale(speedMultiplier);

    fallbackTimerRef.current = setTimeout(dismiss, Math.round(3500 / speedMultiplier));
  }, []);

  // Initial load & custom trigger (scroll-to-top)
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      prevPathnameRef.current = pathname;
      playPreloader(1);
    }

    const handleTrigger = () => {
      playPreloader(1.45);
    };

    window.addEventListener('carnear:preloader:trigger', handleTrigger);
    return () => {
      window.removeEventListener('carnear:preloader:trigger', handleTrigger);
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
      if (activeTlRef.current) activeTlRef.current.kill();
    };
  }, [playPreloader, pathname]);

  // Page-to-page route transitions
  useEffect(() => {
    if (prevPathnameRef.current !== null && prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      playPreloader(1.4);
    }
  }, [pathname, playPreloader]);

  return (
    <div
      id="carnear-preloader"
      className={`carnear-preloader ${active ? '' : 'is-hidden'}`}
      style={{ display: active ? 'flex' : 'none' }}
      ref={containerRef}
      role="status"
      aria-label="CARNEAR Experience"
      aria-hidden={!active}
    >
      <div className="preloader-aura" ref={auraRef} aria-hidden="true"></div>

      <div className="preloader-logo-wrap" ref={logoWrapRef}>
        <div id="preloader-laser-sweep" className="preloader-laser-sweep" ref={laserSweepRef} aria-hidden="true">
          <div className="laser-vertical-blade"></div>
          <div className="laser-hotspot-core"></div>
          <div className="laser-horizontal-streak"></div>
        </div>

        <svg
          id="preloader-svg"
          className="preloader-svg"
          viewBox="0 0 1146 353"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="preloader-glow-filter" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="laser-specular-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0)" />
              <stop offset="35%" stopColor="rgba(254,1,0,0.6)" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="65%" stopColor="rgba(254,1,0,0.6)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
            <clipPath id="preloader-logo-clip" ref={clipGroupRef}></clipPath>
          </defs>

          <g id="preloader-stroke-layer" className="preloader-stroke-layer" ref={strokeLayerRef}></g>
          <g id="preloader-solid-layer" className="preloader-solid-layer" ref={solidLayerRef}></g>

          <g
            id="preloader-laser-sheen"
            className="preloader-laser-sheen"
            ref={laserSheenRef}
            clipPath="url(#preloader-logo-clip)"
            opacity="0"
          >
            <rect
              id="laser-sheen-rect"
              ref={laserSheenRectRef}
              x="-450"
              y="-80"
              width="360"
              height="520"
              fill="url(#laser-specular-grad)"
              transform="skewX(-22)"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}
