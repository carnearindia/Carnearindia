'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from './ThemeProvider';

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Track scroll position: transparent at top, frosted glass when scrolled
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 25);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
    setMobileSubmenuOpen(false);
  }, [pathname]);

  // Click outside to close desktop dropdown
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Keyboard accessibility
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setDropdownOpen(false);
      triggerRef.current?.focus();
    }
  };

  const isServicesActive = pathname.startsWith('/services');

  return (
    <header
      className={`site-header ${isScrolled ? 'is-scrolled' : 'is-transparent'} ${mobileOpen ? 'drawer-open' : ''}`}
      id="site-header"
    >
      <div className="nav-container">
        {/* Official CARNEAR Brand Logo */}
        <Link href="/" className="brand-link" aria-label="CARNEAR Home">
          <img
            src="/assets/brand/carnear_logo_dark.svg"
            alt="CARNEAR"
            className="brand-logo logo-dark"
            width={136}
            height={42}
            loading="eager"
          />
          <img
            src="/assets/brand/carnear_logo_light.svg"
            alt="CARNEAR"
            className="brand-logo logo-light"
            width={136}
            height={42}
            loading="eager"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="nav-menu" aria-label="Main Navigation">
          <Link
            href="/"
            className={`nav-link ${pathname === '/' ? 'is-active' : ''}`}
            aria-current={pathname === '/' ? 'page' : undefined}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`nav-link ${pathname === '/about' ? 'is-active' : ''}`}
            aria-current={pathname === '/about' ? 'page' : undefined}
          >
            About
          </Link>

          {/* Services Split Nav Item & Dropdown */}
          <div
            className={`nav-item-dropdown ${dropdownOpen ? 'is-open' : ''}`}
            id="services-dropdown"
            ref={dropdownRef}
            onKeyDown={handleKeyDown}
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <div className="nav-item-split">
              <Link
                href="/services"
                className={`nav-link nav-link-split ${isServicesActive ? 'is-active' : ''}`}
              >
                Services
              </Link>
              <button
                type="button"
                className="nav-dropdown-trigger"
                id="services-menu-trigger"
                ref={triggerRef}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                aria-label="Toggle Services submenu"
                title="Explore Services"
                onClick={(e) => {
                  e.stopPropagation();
                  setDropdownOpen((prev) => !prev);
                }}
              >
                <svg
                  className="dropdown-chevron"
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2.5 3.75L5 6.25L7.5 3.75" />
                </svg>
              </button>
            </div>

            <div
              className="nav-dropdown-panel"
              id="services-submenu"
              role="menu"
              aria-labelledby="services-menu-trigger"
            >
              <div className="nav-dropdown-inner">
                <Link
                  href="/services/buy-sell"
                  className={`nav-dropdown-link ${pathname === '/services/buy-sell' ? 'is-active' : ''}`}
                  role="menuitem"
                >
                  <span className="dropdown-link-title">Buy / Sell</span>
                  <span className="dropdown-link-arrow">→</span>
                </Link>
                <Link
                  href="/services/rent-a-car"
                  className={`nav-dropdown-link ${pathname === '/services/rent-a-car' ? 'is-active' : ''}`}
                  role="menuitem"
                >
                  <span className="dropdown-link-title">Rent a Car</span>
                  <span className="dropdown-link-arrow">→</span>
                </Link>
                <Link
                  href="/services/learn-driving"
                  className={`nav-dropdown-link ${pathname === '/services/learn-driving' ? 'is-active' : ''}`}
                  role="menuitem"
                >
                  <span className="dropdown-link-title">Learn Driving</span>
                  <span className="dropdown-link-arrow">→</span>
                </Link>
                <Link
                  href="/services/get-assistance"
                  className={`nav-dropdown-link ${pathname === '/services/get-assistance' ? 'is-active' : ''}`}
                  role="menuitem"
                >
                  <span className="dropdown-link-title">Get Assistance</span>
                  <span className="dropdown-link-arrow">→</span>
                </Link>
              </div>
            </div>
          </div>

          <Link
            href="/contact"
            className={`nav-link ${pathname === '/contact' ? 'is-active' : ''}`}
            aria-current={pathname === '/contact' ? 'page' : undefined}
          >
            Contact
          </Link>
        </nav>

        {/* Nav Actions */}
        <div className="nav-actions">
          {/* Theme Toggle Button */}
          <button
            id="theme-toggle"
            className="theme-toggle-btn"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title="Toggle Theme"
            onClick={toggleTheme}
          >
            <svg
              className="sun-icon"
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="5"></circle>
              <line x1="12" y1="1" x2="12" y2="3"></line>
              <line x1="12" y1="21" x2="12" y2="23"></line>
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
              <line x1="1" y1="12" x2="3" y2="12"></line>
              <line x1="21" y1="12" x2="23" y2="12"></line>
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
              <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
            </svg>
            <svg
              className="moon-icon"
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            </svg>
          </button>

          {/* Interactive Red Wheel CTA Button */}
          <Link
            href="/contact"
            className="nav-wheel-btn"
            aria-label="Get Started"
            title="Get Started"
          >
            <span className="wheel-icon-wrap" aria-hidden="true">
              <svg
                className="wheel-svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* Outer tire */}
                <circle cx="12" cy="12" r="10" strokeWidth="2.2" />
                {/* Inner rim lip */}
                <circle cx="12" cy="12" r="6.8" strokeWidth="1" strokeDasharray="2 1.5" />
                {/* Center hub */}
                <circle cx="12" cy="12" r="2.8" fill="currentColor" />
                {/* 5 aerodynamic wheel spokes */}
                <line x1="12" y1="2" x2="12" y2="9.2" strokeWidth="2" />
                <line x1="21.5" y1="8.9" x2="14.6" y2="11.1" strokeWidth="2" />
                <line x1="17.9" y1="20.1" x2="13.6" y2="14.3" strokeWidth="2" />
                <line x1="6.1" y1="20.1" x2="10.4" y2="14.3" strokeWidth="2" />
                <line x1="2.5" y1="8.9" x2="9.4" y2="11.1" strokeWidth="2" />
              </svg>
            </span>
            <span className="wheel-btn-text">
              <span>Get Started</span>
              <span className="wheel-btn-arrow">→</span>
            </span>
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle"
            className="mobile-toggle-btn"
            aria-label="Toggle Mobile Menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span className="hamburger-bar"></span>
            <span className="hamburger-bar"></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`} id="mobile-drawer">
        <nav className="mobile-nav-links" aria-label="Mobile Navigation">
          <Link
            href="/"
            className={`mobile-nav-link ${pathname === '/' ? 'is-active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`mobile-nav-link ${pathname === '/about' ? 'is-active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            About
          </Link>

          <div className={`mobile-dropdown-group ${mobileSubmenuOpen ? 'is-open' : ''}`}>
            <div className="mobile-split-row">
              <Link
                href="/services"
                className={`mobile-nav-link ${isServicesActive ? 'is-active' : ''}`}
                onClick={() => setMobileOpen(false)}
              >
                Services
              </Link>
              <button
                type="button"
                className="mobile-submenu-toggle"
                id="mobile-services-toggle"
                aria-expanded={mobileSubmenuOpen}
                aria-label="Toggle Services Submenu"
                onClick={(e) => {
                  e.stopPropagation();
                  setMobileSubmenuOpen((prev) => !prev);
                }}
              >
                <svg
                  className="mobile-chevron"
                  width="12"
                  height="12"
                  viewBox="0 0 10 10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M2.5 3.75L5 6.25L7.5 3.75" />
                </svg>
              </button>
            </div>
            <div className="mobile-submenu-list" id="mobile-services-list">
              <Link
                href="/services/buy-sell"
                className="mobile-sub-link"
                onClick={() => setMobileOpen(false)}
              >
                Buy / Sell
              </Link>
              <Link
                href="/services/rent-a-car"
                className="mobile-sub-link"
                onClick={() => setMobileOpen(false)}
              >
                Rent a Car
              </Link>
              <Link
                href="/services/learn-driving"
                className="mobile-sub-link"
                onClick={() => setMobileOpen(false)}
              >
                Learn Driving
              </Link>
              <Link
                href="/services/get-assistance"
                className="mobile-sub-link"
                onClick={() => setMobileOpen(false)}
              >
                Get Assistance
              </Link>
            </div>
          </div>

          <Link
            href="/contact"
            className={`mobile-nav-link ${pathname === '/contact' ? 'is-active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            Contact
          </Link>
        </nav>
        <div className="mobile-drawer-cta">
          <Link href="/contact" className="btn btn-accent btn-block" onClick={() => setMobileOpen(false)}>
            <svg
              className="wheel-svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ marginRight: '8px' }}
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" strokeWidth="2.2" />
              <circle cx="12" cy="12" r="6.8" strokeWidth="1" strokeDasharray="2 1.5" />
              <circle cx="12" cy="12" r="2.8" fill="currentColor" />
              <line x1="12" y1="2" x2="12" y2="9.2" strokeWidth="2" />
              <line x1="21.5" y1="8.9" x2="14.6" y2="11.1" strokeWidth="2" />
              <line x1="17.9" y1="20.1" x2="13.6" y2="14.3" strokeWidth="2" />
              <line x1="6.1" y1="20.1" x2="10.4" y2="14.3" strokeWidth="2" />
              <line x1="2.5" y1="8.9" x2="9.4" y2="11.1" strokeWidth="2" />
            </svg>
            <span>Get Started</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
