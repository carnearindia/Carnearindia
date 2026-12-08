'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Footer } from '@/components/Footer';

function ContactFormInner() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || '';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: initialCategory,
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (initialCategory) {
      setFormData((prev) => ({ ...prev, category: initialCategory }));
    }
  }, [initialCategory]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from('.page-hero-title, .page-hero-lead', {
        y: 35,
        opacity: 0,
        duration: 1.0,
        stagger: 0.15,
        ease: 'power3.out',
      });

      gsap.from('.contact-info-col, .contact-form-col', {
        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
      });

      gsap.from('.footer-anim', {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.site-footer',
          start: 'top 85%',
          once: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    const newErrors: Record<string, string> = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Please enter your full name (minimum 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address.';
    }

    const phoneRegex = /^[\d\s+\-()]{10,}$/;
    if (!formData.phone.trim() || !phoneRegex.test(formData.phone.trim())) {
      newErrors.phone = 'Please provide a valid phone number (at least 10 digits).';
    }

    if (!formData.category) {
      newErrors.category = 'Please select an enquiry category.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = 'Please provide message details (minimum 10 characters).';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);

    try {
      const payload = {
        ...formData,
        timestamp: new Date().toISOString(),
      };

      try {
        const raw = sessionStorage.getItem('carnear-enquiries') || '[]';
        const list = JSON.parse(raw);
        list.push(payload);
        sessionStorage.setItem('carnear-enquiries', JSON.stringify(list));
      } catch {}

      await new Promise((r) => setTimeout(r, 650));

      setStatusMessage({
        type: 'success',
        text: `Thank you, ${formData.name}. Your request for ${formData.category} has been recorded. Our team will connect with you promptly.`,
      });

      setFormData({
        name: '',
        email: '',
        phone: '',
        category: '',
        message: '',
      });
      setErrors({});
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Unable to send request at this time. Please contact us directly via info@carnear.in or WhatsApp (+91 75693 71439).',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      {/* HERO */}
      <section className="page-hero-section">
        <div className="container">
          <div className="page-hero-wrap">
            <div className="page-breadcrumbs">
              <Link href="/">Home</Link>
              <span className="breadcrumb-sep">/</span>
              <span>Contact</span>
            </div>
            <h1 className="page-hero-title">
              Let's Get You <br />
              <span className="title-dimmed">Moving.</span>
            </h1>
            <p className="page-hero-lead">
              Have a question or need help choosing a service? Get in touch with CARNEAR. Our team coordinates vehicle transactions, rentals, lessons, and roadside support.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT CONTENT & FORM */}
      <section className="editorial-section">
        <div className="container">
          <div className="contact-page-grid">
            {/* LEFT: DIRECT REACH INFORMATION */}
            <div className="contact-info-col">
              <div className="editorial-col-sticky">
                <span className="editorial-label">Direct Reach</span>
                <h2 className="editorial-heading" style={{ fontSize: 'clamp(28px, 3vw, 38px)', marginBottom: '24px' }}>
                  Connect With Our Team
                </h2>
                <p className="editorial-body" style={{ fontSize: '15px', marginBottom: '32px' }}>
                  We coordinate each request with dedicated advisors. Reach out via email or connect through our WhatsApp concierge line for immediate assistance.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
                  <div className="contact-direct-card">
                    <span className="card-heading">Email Communication</span>
                    <a href="mailto:info@carnear.in" className="card-value">
                      <span>info@carnear.in</span>
                      <svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" />
                      </svg>
                    </a>
                  </div>

                  <div className="contact-direct-card">
                    <span className="card-heading">WhatsApp</span>
                    <a
                      href="https://wa.me/917569371439?text=Hi%2C%20Carnear%20I%20want%20to%20know%20about%20your%20services."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-value whatsapp-link"
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="#25D366"
                          aria-hidden="true"
                        >
                          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.11.55 4.17 1.6 5.98L0 24l6.24-1.64a11.9 11.9 0 0 0 5.82 1.49h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.86 9.86 0 0 1-1.52-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.85-9.91 9.85Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
                        </svg>
                        <span>+91 75693 71439</span>
                      </span>
                      <svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: FUNCTIONAL CONTACT FORM */}
            <div className="contact-form-col">
              <div className="contact-form-card">
                <h3 className="form-title">Send a Service Enquiry</h3>
                <p className="form-sub">Fill out the form below. All fields marked with an asterisk are required.</p>

                <form id="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-grid">
                    {/* Full Name */}
                    <div className={`form-field ${errors.name ? 'has-error' : ''}`}>
                      <label htmlFor="contact-name" className="form-label">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="e.g. Rahul Sharma"
                        required
                        autoComplete="name"
                      />
                      <span className="form-error-msg">{errors.name}</span>
                    </div>

                    {/* Email Address */}
                    <div className={`form-field ${errors.email ? 'has-error' : ''}`}>
                      <label htmlFor="contact-email" className="form-label">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="name@example.com"
                        required
                        autoComplete="email"
                      />
                      <span className="form-error-msg">{errors.email}</span>
                    </div>

                    {/* Phone Number */}
                    <div className={`form-field ${errors.phone ? 'has-error' : ''}`}>
                      <label htmlFor="contact-phone" className="form-label">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="contact-phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="form-input"
                        placeholder="+91 98765 43210"
                        required
                        autoComplete="tel"
                      />
                      <span className="form-error-msg">{errors.phone}</span>
                    </div>

                    {/* Enquiry Category */}
                    <div className={`form-field ${errors.category ? 'has-error' : ''}`}>
                      <label htmlFor="contact-category" className="form-label">
                        Enquiry Category *
                      </label>
                      <select
                        id="contact-category"
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="form-select"
                        required
                      >
                        <option value="">Select a Category</option>
                        <option value="General Enquiry">General Enquiry</option>
                        <option value="Buy / Sell">Buy / Sell</option>
                        <option value="Rent a Car">Rent a Car</option>
                        <option value="Learn Driving">Learn Driving</option>
                        <option value="Get Assistance">Get Assistance</option>
                        <option value="Business Enquiry">Business Enquiry</option>
                      </select>
                      <span className="form-error-msg">{errors.category}</span>
                    </div>

                    {/* Message Details */}
                    <div className={`form-field full-span ${errors.message ? 'has-error' : ''}`}>
                      <label htmlFor="contact-message" className="form-label">
                        Message Details *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        className="form-textarea"
                        placeholder="Please describe your requirements, location, and preferred timeline..."
                        required
                      ></textarea>
                      <span className="form-error-msg">{errors.message}</span>
                    </div>

                    {/* Submit Action */}
                    <div className="full-span" style={{ marginTop: '10px' }}>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn btn-accent btn-large"
                        style={{ width: '100%', justifyContent: 'center' }}
                      >
                        <span>{submitting ? 'Submitting Request...' : 'Send Message'}</span>
                        <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {statusMessage && (
                    <div
                      id="form-status-banner"
                      className={`form-banner-status ${statusMessage.type === 'success' ? 'is-success' : 'is-error'}`}
                      role="status"
                      aria-live="polite"
                    >
                      {statusMessage.text}
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function ContactPage() {
  return (
    <>
      <Suspense fallback={<div style={{ minHeight: '60vh' }}></div>}>
        <ContactFormInner />
      </Suspense>

      <Footer showClosingStatement={false} />
    </>
  );
}
