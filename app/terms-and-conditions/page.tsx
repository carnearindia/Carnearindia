import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Terms and Conditions — CARNEAR',
  description: 'Terms and conditions governing CARNEAR automotive services, rentals, inspections, driving school, and roadside assistance.',
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <main>
        <section className="page-hero-section">
          <div className="container">
            <div className="page-hero-wrap">
              <div className="page-breadcrumbs">
                <Link href="/">Home</Link>
                <span className="breadcrumb-sep">/</span>
                <span>Terms and Conditions</span>
              </div>
              <h1 className="page-hero-title">
                Terms &amp; <span className="title-dimmed">Conditions.</span>
              </h1>
              <p className="page-hero-lead">
                Last updated: December 2026. By accessing or booking any service through CARNEAR, you agree to the terms outlined below.
              </p>
            </div>
          </div>
        </section>

        <section className="editorial-section">
          <div className="container" style={{ maxWidth: '860px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div>
                <h2 className="editorial-heading" style={{ fontSize: '22px', marginBottom: '12px' }}>
                  1. Scope of Services
                </h2>
                <p className="editorial-body">
                  CARNEAR provides automotive coordination across four core verticals: Buy / Sell vehicle inspection and valuation, Self-Drive &amp; Chauffeur Rentals, Structured 10-Day Driving Education, and 24/7 Roadside Assistance. Service availability may vary by city and operating zone.
                </p>
              </div>

              <div>
                <h2 className="editorial-heading" style={{ fontSize: '22px', marginBottom: '12px' }}>
                  2. Eligibility &amp; Documentation
                </h2>
                <p className="editorial-body">
                  Clients booking self-drive rentals or driving lessons must hold valid government-issued identification and, where applicable, a valid driving license or learner&apos;s permit in accordance with Indian Motor Vehicles regulations. Vehicle sellers must provide authentic registration, insurance, and ownership records.
                </p>
              </div>

              <div>
                <h2 className="editorial-heading" style={{ fontSize: '22px', marginBottom: '12px' }}>
                  3. Pricing, Bookings &amp; Cancellations
                </h2>
                <p className="editorial-body">
                  All service quotes, deposits, and curriculum fees (including the 10-day driving program) are communicated transparently prior to confirmation. Rescheduling or cancellation requests should be made in advance through our support channels.
                </p>
              </div>

              <div>
                <h2 className="editorial-heading" style={{ fontSize: '22px', marginBottom: '12px' }}>
                  4. Contact &amp; Support
                </h2>
                <p className="editorial-body">
                  For questions regarding these terms or any active service booking, contact us at{' '}
                  <a href="mailto:info@carnear.in" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
                    info@carnear.in
                  </a>{' '}
                  or via WhatsApp at +91 75693 71439.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer showClosingStatement={false} />
    </>
  );
}
