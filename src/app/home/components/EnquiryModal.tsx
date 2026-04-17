'use client';
import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'date' | 'lookbook';
}

type Step = 1 | 2 | 3 | 4;

export default function EnquiryModal({ isOpen, onClose, mode }: EnquiryModalProps) {
  const [step, setStep] = useState<Step>(1);
  const [formData, setFormData] = useState({
    date: '',
    eventType: '',
    guestCount: 80,
    name: '',
    email: '',
    lookbookEmail: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setStep(1);
      setSubmitted(false);
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const eventTypes = ['Wedding', 'Corporate Retreat', 'Milestone Birthday', 'Anniversary', 'Other Celebration'];

  return (
    <div
      className={`modal-backdrop fixed inset-0 z-[100] flex items-center justify-center px-4 ${isOpen ? 'open' : ''}`}
      style={{ background: 'rgba(31,41,55,0.85)', backdropFilter: 'blur(10px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="modal-panel w-full max-w-lg rounded-[1.5rem] overflow-hidden"
        style={{ background: 'var(--cream)', boxShadow: '0 32px 80px rgba(31,41,55,0.45)' }}
      >
        {/* Header */}
        <div
          className="px-7 py-5 flex items-center justify-between border-b"
          style={{ borderColor: 'rgba(55,48,163,0.1)', background: 'var(--indigo)' }}
        >
          <div>
            <p
              className="text-xs font-medium tracking-widest uppercase mb-0.5"
              style={{ color: 'rgba(244,63,94,0.7)' }}
            >
              {mode === 'lookbook' ? 'Aether Inspiration' : 'Aether Collection'}
            </p>
            <h3
              className="font-serif-display text-xl"
              style={{ color: '#FAFAF9' }}
            >
              {mode === 'lookbook' ? 'Download Our Guide' : 'Reserve Your Date'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200"
            style={{
              background: 'rgba(250,250,249,0.1)',
              color: 'rgba(250,250,249,0.6)',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(250,250,249,0.2)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(250,250,249,0.1)';
            }}
          >
            <Icon name="XMarkIcon" size={16} variant="outline" />
          </button>
        </div>

        {/* Body */}
        <div className="px-7 py-7">
          {submitted ? (
            /* Success state */
            <div className="text-center py-6">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: 'rgba(55,48,163,0.1)' }}
              >
                <Icon name="CheckIcon" size={24} variant="outline" className="text-indigo" />
              </div>
              <h4
                className="font-serif-display text-2xl mb-2"
                style={{ color: 'var(--indigo)' }}
              >
                {mode === 'lookbook' ? 'On its way.' : 'We will be in touch.'}
              </h4>
              <p
                className="text-sm font-light leading-relaxed"
                style={{ color: 'var(--charcoal-light)' }}
              >
                {mode === 'lookbook' ? 'Your Inspiration Guide is heading to your inbox. Expect something memorable.' : 'We have received your enquiry and will respond within one business day. Something exceptional is being arranged.'}
              </p>
              <button
                onClick={onClose}
                className="mt-6 shimmer-btn text-charcoal font-semibold text-xs tracking-widest uppercase px-7 py-3 rounded-full"
              >
                Close
              </button>
            </div>
          ) : mode === 'lookbook' ? (
            /* Lookbook form */
            <form onSubmit={handleSubmit} className="space-y-4">
              <p
                className="text-sm font-light leading-relaxed mb-5"
                style={{ color: 'var(--charcoal-light)' }}
              >
                Still envisioning your occasion? Our Inspiration Guide captures
                every season here — yours with just an email.
              </p>
              <div>
                <label
                  className="block text-xs font-medium tracking-wider uppercase mb-2"
                  style={{ color: 'var(--charcoal-mid)' }}
                >
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.lookbookEmail}
                  onChange={(e) =>
                    setFormData({ ...formData, lookbookEmail: e.target.value })
                  }
                  placeholder="hello@yourname.com"
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                  style={{
                    background: 'var(--cream-dim)',
                    border: '1px solid rgba(55,48,163,0.12)',
                    color: 'var(--charcoal)',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(244,63,94,0.4)';
                    e.currentTarget.style.boxShadow = '0 0 0 3px rgba(244,63,94,0.08)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(55,48,163,0.12)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>
              <button
                type="submit"
                className="w-full shimmer-btn text-charcoal font-semibold text-xs tracking-widest uppercase py-3.5 rounded-full mt-2 hover:shadow-[0_0_24px_rgba(244,63,94,0.3)] transition-shadow duration-300"
              >
                Send Me the Guide
              </button>
              <p
                className="text-xs text-center font-light"
                style={{ color: 'rgba(55,48,163,0.4)' }}
              >
                No spam. Unsubscribe anytime.
              </p>
            </form>
          ) : (
            /* Multi-step date form */
            <form onSubmit={step === 4 ? handleSubmit : (e) => e.preventDefault()}>
              {/* Progress */}
              <div className="flex items-center gap-2 mb-7">
                {([1, 2, 3, 4] as Step[]).map((s) => (
                  <div
                    key={s}
                    className="h-1 flex-1 rounded-full transition-all duration-400"
                    style={{
                      background:
                        s <= step ? 'var(--coral)' : 'var(--cream-deep)',
                    }}
                  />
                ))}
              </div>

              {/* Step 1: Date */}
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <p
                      className="font-serif-display text-2xl mb-1"
                      style={{ color: 'var(--indigo)' }}
                    >
                      When is your occasion?
                    </p>
                    <p
                      className="text-sm font-light mb-5"
                      style={{ color: 'var(--charcoal-light)' }}
                    >
                      Select a date and we will check availability immediately.
                    </p>
                  </div>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                    style={{
                      background: 'var(--cream-dim)',
                      border: '1px solid rgba(55,48,163,0.12)',
                      color: 'var(--charcoal)',
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(244,63,94,0.4)';
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(55,48,163,0.12)';
                    }}
                  />
                  <button
                    type="button"
                    disabled={!formData.date}
                    onClick={() => setStep(2)}
                    className="w-full shimmer-btn text-charcoal font-semibold text-xs tracking-widest uppercase py-3.5 rounded-full disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-[0_0_20px_rgba(244,63,94,0.3)] transition-all duration-300"
                  >
                    Check Availability →
                  </button>
                </div>
              )}

              {/* Step 2: Event type */}
              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <p
                      className="font-serif-display text-2xl mb-1"
                      style={{ color: 'var(--indigo)' }}
                    >
                      What are you celebrating?
                    </p>
                    <p
                      className="text-sm font-light mb-5"
                      style={{ color: 'var(--charcoal-light)' }}
                    >
                      Each occasion receives dedicated attention.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5">
                    {eventTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => {
                          setFormData({ ...formData, eventType: type });
                          setStep(3);
                        }}
                        className="text-left px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 flex items-center justify-between group"
                        style={{
                          background:
                            formData.eventType === type
                              ? 'rgba(55,48,163,0.08)'
                              : 'var(--cream-dim)',
                          border: `1px solid ${
                            formData.eventType === type
                              ? 'rgba(244,63,94,0.35)'
                              : 'rgba(55,48,163,0.08)'
                          }`,
                          color: 'var(--charcoal)',
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.borderColor =
                            'rgba(244,63,94,0.3)';
                          (e.currentTarget as HTMLButtonElement).style.background =
                            'rgba(55,48,163,0.05)';
                        }}
                        onMouseLeave={(e) => {
                          if (formData.eventType !== type) {
                            (e.currentTarget as HTMLButtonElement).style.borderColor =
                              'rgba(55,48,163,0.08)';
                            (e.currentTarget as HTMLButtonElement).style.background =
                              'var(--cream-dim)';
                          }
                        }}
                      >
                        {type}
                        <Icon
                          name="ChevronRightIcon"
                          size={14}
                          variant="outline"
                          className="opacity-30 group-hover:opacity-60 transition-opacity"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Guest count */}
              {step === 3 && (
                <div className="space-y-5">
                  <div>
                    <p
                      className="font-serif-display text-2xl mb-1"
                      style={{ color: 'var(--indigo)' }}
                    >
                      How many guests?
                    </p>
                    <p
                      className="text-sm font-light mb-5"
                      style={{ color: 'var(--charcoal-light)' }}
                    >
                      Our space accommodates up to 180. Intimate celebrations
                      of 20 are equally remarkable.
                    </p>
                  </div>
                  <div
                    className="text-center py-4 rounded-xl"
                    style={{ background: 'var(--cream-dim)' }}
                  >
                    <p
                      className="font-serif-display text-5xl"
                      style={{ color: 'var(--indigo)' }}
                    >
                      {formData.guestCount}
                    </p>
                    <p
                      className="text-xs font-medium tracking-widest uppercase mt-1"
                      style={{ color: 'var(--charcoal-light)' }}
                    >
                      guests
                    </p>
                  </div>
                  <input
                    type="range"
                    className="coral-slider"
                    min={20}
                    max={200}
                    step={5}
                    value={formData.guestCount}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        guestCount: parseInt(e.target.value),
                      })
                    }
                  />
                  <div
                    className="flex justify-between text-xs font-light"
                    style={{ color: 'var(--charcoal-light)' }}
                  >
                    <span>20 guests</span>
                    <span>200 guests</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep(4)}
                    className="w-full shimmer-btn text-charcoal font-semibold text-xs tracking-widest uppercase py-3.5 rounded-full hover:shadow-[0_0_20px_rgba(244,63,94,0.3)] transition-all duration-300"
                  >
                    Continue →
                  </button>
                </div>
              )}

              {/* Step 4: Contact */}
              {step === 4 && (
                <div className="space-y-4">
                  <div>
                    <p
                      className="font-serif-display text-2xl mb-1"
                      style={{ color: 'var(--indigo)' }}
                    >
                      Almost there.
                    </p>
                    <p
                      className="text-sm font-light mb-5"
                      style={{ color: 'var(--charcoal-light)' }}
                    >
                      We will confirm your date and share everything you need
                      to begin envisioning your occasion.
                    </p>
                  </div>
                  {[
                    { key: 'name', label: 'Your Name', type: 'text', placeholder: 'Your full name' },
                    { key: 'email', label: 'Email Address', type: 'email', placeholder: 'hello@yourname.com' },
                  ].map((field) => (
                    <div key={field.key}>
                      <label
                        className="block text-xs font-medium tracking-wider uppercase mb-2"
                        style={{ color: 'var(--charcoal-mid)' }}
                      >
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        required
                        placeholder={field.placeholder}
                        value={formData[field.key as 'name' | 'email']}
                        onChange={(e) =>
                          setFormData({ ...formData, [field.key]: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200"
                        style={{
                          background: 'var(--cream-dim)',
                          border: '1px solid rgba(55,48,163,0.12)',
                          color: 'var(--charcoal)',
                        }}
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(244,63,94,0.4)';
                          e.currentTarget.style.boxShadow = '0 0 0 3px rgba(244,63,94,0.08)';
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(55,48,163,0.12)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                  ))}
                  {/* Summary */}
                  <div
                    className="rounded-xl p-4 text-xs space-y-1"
                    style={{
                      background: 'rgba(55,48,163,0.04)',
                      border: '1px solid rgba(55,48,163,0.08)',
                    }}
                  >
                    <div
                      className="flex justify-between"
                      style={{ color: 'var(--charcoal-light)' }}
                    >
                      <span>Date</span>
                      <span className="font-medium" style={{ color: 'var(--charcoal)' }}>
                        {formData.date || '—'}
                      </span>
                    </div>
                    <div
                      className="flex justify-between"
                      style={{ color: 'var(--charcoal-light)' }}
                    >
                      <span>Event</span>
                      <span className="font-medium" style={{ color: 'var(--charcoal)' }}>
                        {formData.eventType || '—'}
                      </span>
                    </div>
                    <div
                      className="flex justify-between"
                      style={{ color: 'var(--charcoal-light)' }}
                    >
                      <span>Guests</span>
                      <span className="font-medium" style={{ color: 'var(--charcoal)' }}>
                        {formData.guestCount}
                      </span>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full shimmer-btn text-charcoal font-semibold text-xs tracking-widest uppercase py-3.5 rounded-full hover:shadow-[0_0_24px_rgba(244,63,94,0.35)] transition-all duration-300"
                  >
                    Send My Enquiry
                  </button>
                  <p
                    className="text-xs text-center font-light"
                    style={{ color: 'rgba(55,48,163,0.4)' }}
                  >
                    We respond within one business day. No commitment needed.
                  </p>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}