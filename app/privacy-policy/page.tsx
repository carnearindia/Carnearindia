import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy — CARNEAR',
  description: 'How CARNEAR collects, uses, and protects your personal and vehicle information.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <main>
        <section className="page-hero-section">
          <div className="container">
            <div className="page-hero-wrap">
              <div className="page-breadcrumbs">
                <Link href="/">Home</Link>
                <span className="breadcrumb-sep">/</span>
                <span>Privacy Policy</span>
              </div>
              <h1 className="page-hero-title">
                Privacy <span className="title-dimmed">Policy.</span>
              </h1>
              <p className="page-hero-lead">
                Last updated: December 2026. CARNEAR respects your privacy and is committed to protecting the personal and vehicle information you share with us.
              </p>
            </div>
          </div>
        </section>

        <section className="editorial-section">
          <div className="container" style={{ maxWidth: '860px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div>
                <h2 className="editorial-heading" style={{ fontSize: '22px', marginBottom: '12px' }}>
                  1. Information We Collect
                </h2>
                <p className="editorial-body">
                  When you submit an enquiry, book a vehicle inspection, reserve a rental, enroll in driving lessons, or request roadside assistance, we collect details such as your name, phone number, email address, location coordinates (for roadside dispatch), and vehicle information (make, model, registration, and condition notes).
                </p>
              </div>

              <div>
                <h2 className="editorial-heading" style={{ fontSize: '22px', marginBottom: '12px' }}>
                  2. How We Use Your Information
                </h2>
                <p className="editorial-body">
                  We use your information strictly to coordinate the automotive service you requested, communicate updates via email, phone, or WhatsApp, verify vehicle ownership and documentation, and improve service reliability and safety.
                </p>
              </div>

              <div>
                <h2 className="editorial-heading" style={{ fontSize: '22px', marginBottom: '12px' }}>
                  3. Data Sharing &amp; Security
                </h2>
                <p className="editorial-body">
                  CARNEAR never sells your personal data. Information is shared only with vetted service partners (certified inspection engineers, licensed driving instructors, chauffeurs, or roadside recovery technicians) to fulfill your active request.
                </p>
              </div>

              <div>
                <h2 className="editorial-heading" style={{ fontSize: '22px', marginBottom: '12px' }}>
                  4. Your Rights &amp; Contact
                </h2>
                <p className="editorial-body">
                  You may request access, correction, or deletion of your personal data at any time by writing to{' '}
                  <a href="mailto:info@carnear.in" style={{ color: 'var(--accent)', textDecoration: 'underline' }}>
                    info@carnear.in
                  </a>{' '}
                  or messaging us on WhatsApp at +91 75693 71439.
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
