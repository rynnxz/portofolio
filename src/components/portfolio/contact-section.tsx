'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { BrandMark } from '@/components/ui/brand-mark';
import { MechanicalPlate } from '@/components/ui/mechanical-plate';
import { UI_COPY, useLanguage } from '@/lib/i18n/language-context';
import type { ProfileRecord, SocialLinkRecord } from '@/types/cms';

interface ContactSectionProps {
  profile: ProfileRecord;
  socialLinks: SocialLinkRecord[];
}

export function ContactSection({ profile, socialLinks }: ContactSectionProps) {
  const { locale } = useLanguage();
  const copy = UI_COPY[locale].contact;

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{ id: string; timestamp: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender_name: senderName,
          sender_email: senderEmail,
          subject,
          message,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data.error || copy.errFallback);
      } else {
        setReceipt(data.receipt);
        setSenderName('');
        setSenderEmail('');
        setSubject('');
        setMessage('');
      }
    } catch {
      setErrorMsg(copy.errNetwork);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative mx-auto max-w-7xl border-t border-[var(--border-subtle)] px-4 py-12 sm:px-6 sm:py-16 md:py-24"
    >
      <div className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-gold">
            {copy.eyebrow}
          </p>
          <h2
            id="contact-heading"
            className="mt-1.5 font-serif text-3xl font-bold tracking-tight text-foreground sm:mt-2 sm:text-5xl"
          >
            {copy.heading}
          </h2>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-muted">
          {copy.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
        <MechanicalPlate
          serialCode={copy.channelsCode}
          label={copy.channelsLabel}
          variant="elevated"
          className="lg:col-span-5"
        >
          <div className="p-5 sm:p-8">
            <h3 className="font-serif text-xl font-bold text-foreground sm:text-2xl">
              {copy.channelsTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {copy.channelsSub}
            </p>

            <ul className="mt-6 space-y-3">
              {socialLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                    rel={
                      link.url.startsWith('mailto:')
                        ? undefined
                        : 'noopener noreferrer'
                    }
                    className="flex min-h-[52px] items-center justify-between gap-2 rounded-machined border border-[var(--border-subtle)] bg-background px-4 py-3 transition hover:border-gold"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-xs uppercase text-gold">
                        {link.label}
                      </div>
                      <div className="truncate text-sm font-medium text-foreground">
                        {link.handle || link.url}
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-muted">
                      {copy.openChannel}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </MechanicalPlate>

        <MechanicalPlate
          serialCode={copy.formCode}
          label={copy.formPlateLabel}
          variant="brass"
          className="lg:col-span-7"
        >
          <div className="p-5 sm:p-8">
            <h3 className="font-serif text-xl font-bold text-foreground sm:text-2xl">
              {copy.formTitle}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {copy.formSub}
            </p>

            {receipt ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-machined border border-gold bg-background p-5 sm:p-6"
              >
                <div className="font-mono text-xs uppercase text-gold">
                  {copy.receiptEyebrow}
                  {receipt.id}
                </div>
                <p className="mt-2 font-serif text-xl font-bold text-foreground">
                  {copy.receiptTitle}
                </p>
                <p className="mt-1 font-mono text-xs text-muted">
                  {copy.receiptTimePrefix}
                  {new Date(receipt.timestamp).toLocaleString()}
                </p>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="mt-4 inline-flex min-h-[44px] items-center rounded-machined border border-gold bg-gold px-4 py-2 font-mono text-xs font-semibold text-obsidian"
                >
                  {copy.sendAnotherBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                {errorMsg && (
                  <div
                    role="alert"
                    className="rounded-machined border border-copper bg-copper px-4 py-3 font-mono text-xs text-ivory"
                  >
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-sender-name"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      {copy.nameLabel}
                    </label>
                    <input
                      id="contact-sender-name"
                      name="sender_name"
                      type="text"
                      required
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={copy.namePlaceholder}
                      className="mt-1.5 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted/60 focus:border-gold"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-sender-email"
                      className="block font-mono text-xs uppercase text-foreground"
                    >
                      {copy.emailLabel}
                    </label>
                    <input
                      id="contact-sender-email"
                      name="sender_email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder={copy.emailPlaceholder}
                      className="mt-1.5 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted/60 focus:border-gold"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs uppercase text-foreground"
                  >
                    {copy.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={copy.subjectPlaceholder}
                    className="mt-1.5 min-h-[44px] w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted/60 focus:border-gold"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase text-foreground"
                  >
                    {copy.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={copy.messagePlaceholder}
                    className="mt-1.5 w-full rounded-machined border border-[var(--border-subtle)] bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:border-gold"
                  />
                </div>

                <div className="flex flex-col justify-between gap-3 pt-2 sm:flex-row sm:items-center">
                  <span className="text-xs text-muted">
                    {copy.securityNote}
                  </span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] w-full items-center justify-center rounded-machined border border-gold bg-gold px-6 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-obsidian transition hover:bg-gold-bright disabled:opacity-60 sm:w-auto"
                  >
                    {submitting ? copy.submittingBtn : copy.submitBtn}
                  </button>
                </div>
              </form>
            )}
          </div>
        </MechanicalPlate>
      </div>

      <footer className="mt-16 border-t border-[var(--border-subtle)] pt-8 sm:mt-20">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <BrandMark size={32} />
            <div>
              <p className="font-serif text-lg font-bold text-foreground">
                {profile.display_name}
              </p>
              <p className="text-xs text-muted">
                {copy.footerTagline}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-5 font-mono text-xs">
            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center text-gold hover:underline"
            >
              {copy.backToTop}
            </a>
            <Link
              href="/llms.txt"
              className="inline-flex min-h-[44px] items-center text-muted hover:text-foreground"
            >
              llms.txt
            </Link>
            <Link
              href="/admin"
              className="inline-flex min-h-[44px] items-center text-muted hover:text-foreground"
            >
              {copy.adminLink}
            </Link>
          </div>
        </div>
      </footer>
    </section>
  );
}
