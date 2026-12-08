'use client';

import React, { useState, useEffect } from 'react';

interface WhatsAppOption {
  id: string;
  label: string;
  sublabel: string;
  message: string;
  accent?: boolean;
}

const WHATSAPP_NUMBER = '917569371439';

const OPTIONS: WhatsAppOption[] = [
  {
    id: 'buy-sell',
    label: 'Buy / Sell',
    sublabel: 'Multi-point inspection & valuation',
    message: 'Hi CARNEAR, I would like to know more about your Buy / Sell service.',
  },
  {
    id: 'rent-a-car',
    label: 'Rent a Car',
    sublabel: 'Self-drive & chauffeur fleets',
    message: 'Hi CARNEAR, I would like to know more about your Rent a Car service.',
  },
  {
    id: 'learn-driving',
    label: 'Learn Driving',
    sublabel: '10-day structured driving course',
    message: 'Hi CARNEAR, I would like to know more about your Learn Driving program.',
  },
  {
    id: 'get-assistance',
    label: 'Get Assistance',
    sublabel: '24/7 roadside mechanic & recovery',
    message: 'Hi CARNEAR, I need help with your 24/7 Roadside Assistance service.',
  },
  {
    id: 'enquiry',
    label: 'General Enquiry',
    sublabel: 'Talk to a CARNEAR advisor',
    message: 'Hi CARNEAR, I want to enquire about your services.',
    accent: true,
  },
];

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const buildWaUrl = (message: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <>
      {/* Full-screen blurred backdrop when open */}
      <div
        className={`wa-backdrop ${isOpen ? 'is-open' : ''}`}
        onClick={() => setIsOpen(false)}
        aria-hidden={!isOpen}
      />

      <div className="wa-widget-root">
        {/* 5-Option Menu */}
        <div
          className={`wa-menu ${isOpen ? 'is-open' : ''}`}
          role="dialog"
          aria-label="CARNEAR WhatsApp Options"
          aria-hidden={!isOpen}
        >
          <div className="wa-menu-header">
            <span className="wa-menu-eyebrow">WhatsApp Concierge</span>
            <p className="wa-menu-title">How can we help you today?</p>
          </div>

          <div className="wa-options-list">
            {OPTIONS.map((opt, idx) => (
              <a
                key={opt.id}
                href={buildWaUrl(opt.message)}
                target="_blank"
                rel="noopener noreferrer"
                className={`wa-option-item ${opt.accent ? 'is-enquiry' : ''}`}
                style={{ transitionDelay: isOpen ? `${idx * 40}ms` : '0ms' }}
                onClick={() => setIsOpen(false)}
              >
                <div className="wa-option-text">
                  <span className="wa-option-label">{opt.label}</span>
                  <span className="wa-option-sub">{opt.sublabel}</span>
                </div>
                <span className="wa-option-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Floating WhatsApp Button */}
        <button
          type="button"
          className={`wa-fab ${isOpen ? 'is-open' : ''}`}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close WhatsApp menu' : 'Open WhatsApp menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.11.55 4.17 1.6 5.98L0 24l6.24-1.64a11.9 11.9 0 0 0 5.82 1.49h.01c6.59 0 11.95-5.36 11.95-11.95 0-3.19-1.24-6.19-3.5-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.7.97.99-3.61-.24-.37a9.86 9.86 0 0 1-1.52-5.25c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.85-9.91 9.85Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
            </svg>
          )}
        </button>
      </div>
    </>
  );
}
