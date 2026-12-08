import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <main>
        <div className="error-page-container">
          <div className="error-code">404</div>
          <h1 className="error-title">Route Not Found</h1>
          <p className="error-text">
            The destination you are looking for has moved or does not exist within the CARNEAR ecosystem.
          </p>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/" className="btn btn-accent">
              <span>Return to Homepage</span>
            </Link>
            <Link href="/services" className="closing-secondary-link">
              <span>Explore Services</span>
              <span className="link-arrow">→</span>
            </Link>
          </div>
        </div>
      </main>

      <footer className="site-footer" id="site-footer">
        <div className="footer-container">
          <div className="footer-bottom-row" style={{ borderTop: 'none', paddingTop: 0 }}>
            <p className="footer-copy">© 2026 CARNEAR. All rights reserved.</p>
            <div className="footer-legal-links">
              <Link href="/privacy-policy">Privacy Policy</Link>
              <span className="footer-dot">•</span>
              <Link href="/terms-and-conditions">Terms and Conditions</Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
