'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CARNEAR_PRELOADER_DATA, LogoPathItem } from '@/lib/preloaderData';

export function Preloader() {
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

  useEffect(() => {
    // Only run if preloader element exists and hasn't completed yet
    if (document.body.classList.contains('preloader-completed')) {
      setActive(false);
      return;
    }

    const currentTheme = (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark') as 'dark' | 'light';
    const themeData = CARNEAR_PRELOADER_DATA[currentTheme] || CARNEAR_PRELOADER_DATA.dark;

    const strokeLayer = strokeLayerRef.current;
    const solidLayer = solidLayerRef.current;
    const clipGroup = clipGroupRef.current;

    if (!strokeLayer || !solidLayer || !clipGroup) return;

    // Clear previous children if any
    strokeLayer.innerHTML = '';
    solidLayer.innerHTML = '';
    clipGroup.innerHTML = '';

    const carStrokeEls: SVGPathElement[] = [];
    const accentStrokeEls: SVGPathElement[] = [];
    const letterStrokeEls: SVGPathElement[] = [];

    // Helper to generate SVG path element
    const createPath = (item: LogoPathItem, className: string, isStroke: boolean) => {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', item.d);
      if (isStroke) {
        p.setAttribute('class', `preloader-stroke-path ${className}`);
        p.setAttribute('stroke', item.stroke || (className.includes('car') ? '#FE0100' : (currentTheme === 'light' ? '#090909' : '#FEFEFE')));
        p.setAttribute('fill', 'none');
      } else {
        p.setAttribute('fill', item.fill);
      }
      return p;
    };

    // 1. Car Paths
    themeData.car.forEach((item) => {
      const sp = createPath(item, 'stroke-car', true);
      strokeLayer.appendChild(sp);
      carStrokeEls.push(sp);

      const fp = createPath(item, '', false);
      solidLayer.appendChild(fp);

      const cp = createPath(item, '', false);
      clipGroup.appendChild(cp);
    });

    // 2. Accent Triangle
    themeData.accentTriangle.forEach((item) => {
      const sp = createPath(item, 'stroke-accent', true);
      strokeLayer.appendChild(sp);
      accentStrokeEls.push(sp);

      const fp = createPath(item, '', false);
      solidLayer.appendChild(fp);

      const cp = createPath(item, '', false);
      clipGroup.appendChild(cp);
    });

    // 3. Letters
    themeData.letters.forEach((item) => {
      const sp = createPath(item, 'stroke-text', true);
      strokeLayer.appendChild(sp);
      letterStrokeEls.push(sp);

      const fp = createPath(item, '', false);
      solidLayer.appendChild(fp);

      const cp = createPath(item, '', false);
      clipGroup.appendChild(cp);
    });

    // Measure and set strokeDasharray & strokeDashoffset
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

    // Setup initial GSAP states
    gsap.set(logoWrapRef.current, { scale: 0.98, opacity: 1 });
    gsap.set(solidLayer, { opacity: 0 });
    gsap.set(strokeLayer, { opacity: 1 });
    if (laserSweepRef.current) gsap.set(laserSweepRef.current, { x: -160, opacity: 0 });
    if (laserSheenRef.current) gsap.set(laserSheenRef.current, { opacity: 0 });
    if (laserSheenRectRef.current) gsap.set(laserSheenRectRef.current, { x: -450 });

    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      onComplete: () => {
        dismiss();
      },
    });

    // Atmospheric aura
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

    // High velocity aerodynamic car strokes
    carStrokeEls.forEach((el, index) => {
      tl.to(
        el,
        {
          strokeDashoffset: 0,
          duration: index === 0 ? 0.36 : 0.30,
          ease: 'power3.out',
        },
        0.08 + index * 0.012
      );
    });

    // Accent triangle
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

    // Letter strokes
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

    // Supersonic Laser Swoosh Blade
    const wrapWidth = logoWrapRef.current?.offsetWidth || 540;
    const laserEndX = wrapWidth + 180;

    if (laserSweepRef.current) {
      tl.to(
        laserSweepRef.current,
        {
          opacity: 1,
          duration: 0.05,
          ease: 'power1.out',
        },
        0.44
      );

      tl.to(
        laserSweepRef.current,
        {
          x: laserEndX,
          duration: 0.44,
          ease: 'power2.inOut',
        },
        0.44
      );

      tl.to(
        laserSweepRef.current,
        {
          opacity: 0,
          duration: 0.08,
          ease: 'power1.in',
        },
        0.86
      );
    }

    // Specular Laser Sheen Inside Logo Boundary
    if (laserSheenRef.current && laserSheenRectRef.current) {
      tl.set(laserSheenRef.current, { opacity: 1 }, 0.44);
      tl.to(
        laserSheenRectRef.current,
        {
          x: 1400,
          duration: 0.44,
          ease: 'power2.inOut',
        },
        0.44
      );
      tl.to(
        laserSheenRef.current,
        {
          opacity: 0,
          duration: 0.08,
          ease: 'power1.in',
        },
        0.86
      );
    }

    // Solid official logo illuminates in laser blade's wake
    tl.to(
      solidLayer,
      {
        opacity: 1,
        duration: 0.18,
        ease: 'power2.out',
      },
      0.60
    );

    // Smooth stroke dissolve
    tl.to(
      strokeLayer,
      {
        opacity: 0,
        duration: 0.16,
        ease: 'power1.out',
      },
      0.72
    );

    // Settle pulse
    tl.to(
      logoWrapRef.current,
      {
        scale: 1.015,
        duration: 0.14,
        ease: 'power1.out',
      },
      0.88
    );
    tl.to(
      logoWrapRef.current,
      {
        scale: 1.0,
        duration: 0.20,
        ease: 'power2.inOut',
      },
      1.02
    );

    // Master exit
    if (auraRef.current) {
      tl.to(auraRef.current, { opacity: 0, duration: 0.28 }, 1.25);
    }

    tl.to(
      containerRef.current,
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

    function dismiss() {
      if (!containerRef.current) return;
      containerRef.current.classList.add('is-hidden');
      containerRef.current.style.display = 'none';
      window.dispatchEvent(new CustomEvent('carnear:preloader:complete'));
      document.body.classList.add('preloader-completed');
      setActive(false);
    }

    const fallbackTimeout = setTimeout(dismiss, 3500);

    return () => {
      clearTimeout(fallbackTimeout);
      tl.kill();
    };
  }, []);

  if (!active) return null;

  return (
    <div
      id="carnear-preloader"
      className="carnear-preloader"
      ref={containerRef}
      role="status"
      aria-label="CARNEAR Experience"
    >
      <div className="preloader-aura" ref={auraRef} aria-hidden="true"></div>

      <div className="preloader-logo-wrap" ref={logoWrapRef}>
        {/* Supersonic Laser Blade / Anamorphic Flare */}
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

          {/* Animated High-Speed Stroke Layer */}
          <g id="preloader-stroke-layer" className="preloader-stroke-layer" ref={strokeLayerRef}></g>

          {/* Crisp Official Solid Mark */}
          <g id="preloader-solid-layer" className="preloader-solid-layer" ref={solidLayerRef}></g>

          {/* Specular Surface Laser Sheen */}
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
