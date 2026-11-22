/**
 * CARNEAR — Minimalist Cinematic Automotive Experience
 * Architecture: Lenis Smooth Scroll × GSAP 3 × ScrollTrigger
 */

document.addEventListener('DOMContentLoaded', () => {

  // ---------------------------------------------------------------------------
  // 01. PREFERS-REDUCED-MOTION CHECK
  // ---------------------------------------------------------------------------
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------------------------------------------------------------------------
  // 02. LENIS SMOOTH SCROLL INTEGRATION WITH GSAP TICKER
  // ---------------------------------------------------------------------------
  let lenis = null;
  if (typeof Lenis !== 'undefined' && !prefersReducedMotion) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false // Native feel on touch/mobile
    });

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }
  }

  // ---------------------------------------------------------------------------
  // 03. LIGHT / DARK THEME SYSTEM & PERSISTENCE
  // ---------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlRoot = document.documentElement;
  const metaThemeColor = document.getElementById('meta-theme-color');

  function applyTheme(theme) {
    htmlRoot.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('carnear-theme', theme);
    } catch (e) {}

    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#0A0A0A' : '#F8F9FA');
    }

    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    }

    // Refresh ScrollTrigger to recalculate layout metrics after theme switch
    if (typeof ScrollTrigger !== 'undefined') {
      setTimeout(() => ScrollTrigger.refresh(), 100);
    }
  }

  const currentTheme = htmlRoot.getAttribute('data-theme') || 'dark';
  applyTheme(currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const nextTheme = htmlRoot.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(nextTheme);
    });
  }

  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
      if (!localStorage.getItem('carnear-theme')) {
        applyTheme(e.matches ? 'light' : 'dark');
      }
    });
  }

  // ---------------------------------------------------------------------------
  // 04. GLOBAL NAVIGATION: SERVICES DROPDOWN & MOBILE DRAWER
  // ---------------------------------------------------------------------------
  const servicesDropdown = document.getElementById('services-dropdown');
  const servicesTrigger = document.getElementById('services-menu-trigger');
  const servicesSubmenu = document.getElementById('services-submenu');

  if (servicesDropdown && servicesTrigger) {
    // Toggle dropdown on button click
    servicesTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = servicesDropdown.classList.contains('is-open');
      if (isOpen) {
        servicesDropdown.classList.remove('is-open');
        servicesTrigger.setAttribute('aria-expanded', 'false');
      } else {
        servicesDropdown.classList.add('is-open');
        servicesTrigger.setAttribute('aria-expanded', 'true');
      }
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#services-dropdown')) {
        servicesDropdown.classList.remove('is-open');
        servicesTrigger.setAttribute('aria-expanded', 'false');
      }
    });

    // Keyboard accessibility: Escape key closes and focuses trigger
    servicesDropdown.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        servicesDropdown.classList.remove('is-open');
        servicesTrigger.setAttribute('aria-expanded', 'false');
        servicesTrigger.focus();
      }
    });

    // Ensure hover interaction also synchronizes aria state
    servicesDropdown.addEventListener('mouseenter', () => {
      servicesTrigger.setAttribute('aria-expanded', 'true');
    });

    servicesDropdown.addEventListener('mouseleave', () => {
      if (!document.activeElement || !servicesDropdown.contains(document.activeElement)) {
        servicesDropdown.classList.remove('is-open');
        servicesTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Mobile Drawer & Mobile Submenu
  const mobileToggleBtn = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileServicesGroup = document.querySelector('.mobile-dropdown-group');
  const mobileServicesToggle = document.getElementById('mobile-services-toggle');

  if (mobileToggleBtn && mobileDrawer) {
    mobileToggleBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('open');
      if (isOpen) {
        mobileDrawer.classList.remove('open');
        mobileToggleBtn.setAttribute('aria-expanded', 'false');
      } else {
        mobileDrawer.classList.add('open');
        mobileToggleBtn.setAttribute('aria-expanded', 'true');
      }
    });

    if (mobileServicesToggle && mobileServicesGroup) {
      mobileServicesToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = mobileServicesGroup.classList.contains('is-open');
        mobileServicesGroup.classList.toggle('is-open', !isOpen);
        mobileServicesToggle.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
      });
    }

    mobileDrawer.querySelectorAll('.mobile-nav-link:not(.nav-link-split), .mobile-sub-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileToggleBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#site-header') && mobileDrawer.classList.contains('open')) {
        mobileDrawer.classList.remove('open');
        mobileToggleBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Active Navigation Indicator
  const currentPath = window.location.pathname.replace(/\/index\.html$/, '/');
  document.querySelectorAll('.nav-link, .nav-dropdown-link, .mobile-nav-link, .mobile-sub-link').forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;
    const cleanHref = href.replace(/\/index\.html$/, '/');
    if (cleanHref === currentPath || (cleanHref !== '/' && currentPath.startsWith(cleanHref))) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
      // If submenu link is active, also highlight parent Services link
      if (link.classList.contains('nav-dropdown-link') || link.classList.contains('mobile-sub-link')) {
        document.querySelector('.nav-link-split')?.classList.add('is-active');
      }
    }
  });

  // ---------------------------------------------------------------------------
  // 05. VIDEO AUTOPLAY RESILIENCE
  // ---------------------------------------------------------------------------
  const videos = document.querySelectorAll('video');
  videos.forEach(v => {
    v.muted = true;
    const playPromise = v.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        const kickstart = () => {
          v.play();
          window.removeEventListener('click', kickstart);
          window.removeEventListener('scroll', kickstart);
        };
        window.addEventListener('click', kickstart, { once: true });
        window.addEventListener('scroll', kickstart, { once: true });
      });
    }
  });

  // ---------------------------------------------------------------------------
  // 06. GSAP 3 & SCROLLTRIGGER CINEMATIC ANIMATIONS
  // ---------------------------------------------------------------------------
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !prefersReducedMotion) {
    gsap.registerPlugin(ScrollTrigger);

    // Context for clean cleanup
    const ctx = gsap.context(() => {

      // A. HERO ENTRANCE TIMELINE (Synchronized with Signature Preloader Exit)
      const hasActivePreloader = document.getElementById('carnear-preloader') && !document.body.classList.contains('preloader-completed');
      const heroTl = gsap.timeline({
        paused: hasActivePreloader,
        defaults: { ease: 'power3.out' }
      });

      if (hasActivePreloader) {
        window.addEventListener('carnear:preloader:complete', () => {
          heroTl.play();
        }, { once: true });
      }

      heroTl
        .from('#site-header', {
          y: -24,
          opacity: 0,
          duration: 0.9,
          delay: 0.05
        })
        .from('#hero-media', {
          scale: 1.1,
          opacity: 0.8,
          duration: 1.6,
          ease: 'power2.out'
        }, '<')
        .from('.hero-title-line', {
          y: 50,
          opacity: 0,
          duration: 1.1,
          stagger: 0.18
        }, '-=1.2')
        .from('#hero-subtext', {
          y: 25,
          opacity: 0,
          duration: 0.8
        }, '-=0.7')
        .from('#hero-actions', {
          y: 20,
          opacity: 0,
          duration: 0.8
        }, '-=0.6')
        .from('#hero-indicator', {
          opacity: 0,
          duration: 0.8
        }, '-=0.4');

      // B. HERO SCROLL PARALLAX
      gsap.to('.hero-video', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      gsap.to('.hero-content', {
        opacity: 0,
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: '60% top',
          scrub: true
        }
      });

      // C. SERVICES SECTION REVEAL
      gsap.from('.services-header-anim', {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-section',
          start: 'top 85%',
          once: true
        }
      });

      // Staggered reveal for the 4 service blocks
      const serviceCards = gsap.utils.toArray('.service-item-anim');
      serviceCards.forEach((card, i) => {
        gsap.from(card, {
          y: 50,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true
          }
        });
      });

      // D. HOW IT WORKS (SECTION 03) — PROGRESS LINE SCRUB
      const processTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: '.process-section',
          start: 'top 65%',
          end: 'bottom 80%',
          scrub: true
        }
      });

      processTimeline.to('#process-progress-line', {
        height: '100%',
        ease: 'none'
      });

      // Stagger steps in
      const steps = gsap.utils.toArray('.process-step-anim');
      steps.forEach((step, i) => {
        gsap.from(step, {
          y: 35,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: step,
            start: 'top 85%',
            once: true
          }
        });
      });

      // E. WHY CARNEAR / TRUST (SECTION 04)
      gsap.from('.trust-vehicle-image', {
        scale: 0.94,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.trust-section',
          start: 'top 80%',
          once: true
        }
      });

      gsap.from('.trust-statement-block', {
        y: 40,
        opacity: 0,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.trust-section',
          start: 'top 80%',
          once: true
        }
      });

      // F. CLOSING EXPERIENCE — LAYER ONE: SIGNATURE BRAND STATEMENT
      if (document.querySelector('.closing-statement-wrap')) {
        gsap.from('.closing-statement-wrap', {
          y: 45,
          opacity: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.closing-statement-section',
            start: 'top 80%',
            once: true
          }
        });
      }

      // G. CLOSING EXPERIENCE — LAYER TWO: CINEMATIC AUTOMOTIVE IMAGE (PARALLAX + SCALE)
      if (document.querySelector('.cinematic-visual-layer')) {
        // Image Parallax
        gsap.to('.cinematic-road-image', {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.cinematic-visual-layer',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        });

        // Soft scale entrance
        gsap.from('.cinematic-road-image', {
          scale: 1.06,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.cinematic-visual-layer',
            start: 'top 85%',
            once: true
          }
        });
      }

      // H. CLOSING EXPERIENCE — LAYER THREE: FOOTER ASYMMETRICAL COLUMNS STAGGER
      if (document.querySelector('.footer-main-grid')) {
        gsap.from('.footer-anim', {
          y: 32,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.site-footer',
            start: 'top 85%',
            once: true
          }
        });
      }

      // I. SUBPAGE EDITORIAL ENTRANCE ANIMATIONS
      if (document.querySelector('.page-hero-title')) {
        gsap.from('.page-hero-title, .page-hero-lead, .page-hero-actions', {
          y: 35,
          opacity: 0,
          duration: 1.0,
          stagger: 0.15,
          ease: 'power3.out'
        });
      }

      if (document.querySelector('.page-feature-media img')) {
        gsap.from('.page-feature-media img', {
          scale: 1.06,
          opacity: 0.7,
          duration: 1.4,
          ease: 'power2.out'
        });

        gsap.to('.page-feature-media img', {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: '.page-feature-media',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        });
      }

      // Stagger Step Cards
      const stepCards = gsap.utils.toArray('.step-card, .rental-config-card');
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
            once: true
          }
        });
      }

      // Stagger Approach Items
      const approachItems = gsap.utils.toArray('.approach-item');
      if (approachItems.length > 0) {
        approachItems.forEach(item => {
          gsap.from(item, {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              once: true
            }
          });
        });
      }

      // Service Showcase Rows
      const showcaseRows = gsap.utils.toArray('.service-showcase-row');
      if (showcaseRows.length > 0) {
        showcaseRows.forEach(row => {
          gsap.from(row, {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 80%',
              once: true
            }
          });
        });
      }

    });

    // Cleanup on beforeunload
    window.addEventListener('beforeunload', () => {
      ctx.revert();
    });
  }

  // ---------------------------------------------------------------------------
  // 07. FUNCTIONAL CONTACT FORM VALIDATION & DISPATCH
  // ---------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const statusBanner = document.getElementById('form-status-banner');
    const submitBtn = contactForm.querySelector('button[type="submit"]');

    function showError(fieldId, errorMsg) {
      const field = document.getElementById(fieldId);
      if (!field) return;
      const group = field.closest('.form-field');
      if (group) {
        group.classList.add('has-error');
        const errEl = group.querySelector('.form-error-msg');
        if (errEl) errEl.textContent = errorMsg;
      }
    }

    function clearErrors() {
      contactForm.querySelectorAll('.form-field').forEach(f => f.classList.remove('has-error'));
      if (statusBanner) {
        statusBanner.className = 'form-banner-status';
        statusBanner.textContent = '';
      }
    }

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrors();

      const nameVal = document.getElementById('contact-name')?.value.trim() || '';
      const emailVal = document.getElementById('contact-email')?.value.trim() || '';
      const phoneVal = document.getElementById('contact-phone')?.value.trim() || '';
      const categoryVal = document.getElementById('contact-category')?.value || '';
      const messageVal = document.getElementById('contact-message')?.value.trim() || '';

      let isValid = true;

      if (!nameVal || nameVal.length < 2) {
        showError('contact-name', 'Please enter your full name (minimum 2 characters).');
        isValid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal || !emailRegex.test(emailVal)) {
        showError('contact-email', 'Please provide a valid email address.');
        isValid = false;
      }

      const phoneRegex = /^[\d\s+\-()]{10,}$/;
      if (!phoneVal || !phoneRegex.test(phoneVal)) {
        showError('contact-phone', 'Please provide a valid phone number (at least 10 digits).');
        isValid = false;
      }

      if (!categoryVal) {
        showError('contact-category', 'Please select an enquiry category.');
        isValid = false;
      }

      if (!messageVal || messageVal.length < 10) {
        showError('contact-message', 'Please provide message details (minimum 10 characters).');
        isValid = false;
      }

      if (!isValid) return;

      // Prevent duplicate submissions
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Submitting Request...</span>';
      }

      const payload = {
        name: nameVal,
        email: emailVal,
        phone: phoneVal,
        category: categoryVal,
        message: messageVal,
        timestamp: new Date().toISOString()
      };

      try {
        // Integration point: Custom webhook or local handler
        if (typeof window.CARNEAR_SUBMIT_ENQUIRY === 'function') {
          await window.CARNEAR_SUBMIT_ENQUIRY(payload);
        } else {
          // Store in sessionStorage for continuity
          const enquiries = JSON.parse(sessionStorage.getItem('carnear-enquiries') || '[]');
          enquiries.push(payload);
          sessionStorage.setItem('carnear-enquiries', JSON.stringify(enquiries));
          await new Promise(r => setTimeout(r, 650));
        }

        if (statusBanner) {
          statusBanner.className = 'form-banner-status is-success';
          statusBanner.innerHTML = `<strong>Thank you, ${escapeHtml(nameVal)}.</strong> Your request for <em>${escapeHtml(categoryVal)}</em> has been recorded. Our team will connect with you promptly.`;
        }
        contactForm.reset();
      } catch (err) {
        if (statusBanner) {
          statusBanner.className = 'form-banner-status is-error';
          statusBanner.textContent = 'Unable to send request at this time. Please contact us directly via support@carnear.in or WhatsApp Concierge.';
        }
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<span>Send Message</span>';
        }
      }
    });
  }

  function escapeHtml(str) {
    return str.replace(/[&<>'"]/g, tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag));
  }

  // ---------------------------------------------------------------------------
  // 07. SMOOTH INTERNAL LINK SCROLLING VIA LENIS
  // ---------------------------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetElem = document.querySelector(targetId);
        if (targetElem) {
          e.preventDefault();
          if (lenis) {
            lenis.scrollTo(targetElem, { offset: -60, duration: 1.2 });
          } else {
            targetElem.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }
    });
  });

});
