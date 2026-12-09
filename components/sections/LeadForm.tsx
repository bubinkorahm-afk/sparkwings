'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ChevronDown, CircleCheck } from 'lucide-react';
import { usePathname } from '@/i18n/navigation';
import { Button } from '@/components/ui/Button';
import { leadServices, type LeadService } from '@/content/home';
import { track } from '@/lib/analytics';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'invalid' | 'phone' | 'email' | 'limited';

const fieldCls =
  'block w-full min-h-14 rounded-2xl border border-white/15 bg-white/[0.04] px-5 text-[16px] text-fg placeholder:text-muted/70 transition-colors hover:border-white/30 focus:border-accent-2 focus:outline-none focus-visible:outline-none aria-[invalid=true]:border-accent-1';
const labelCls = 'mb-2 block text-[12px] font-bold uppercase tracking-[1px] text-muted';

const PHONE = /^\+?[0-9][0-9\s\-()]{6,19}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const countries = ['india', 'saudi', 'gcc', 'other'] as const;

type Props = {
  /** Preselect the "I need" option */
  service?: LeadService;
  /** "full" adds company, country, email and message (contact page) */
  variant?: 'quick' | 'full';
  /** Extra context sent with the lead (e.g. ERP Fit Finder answers) */
  notes?: string;
  /** Unique prefix when more than one form is on a page */
  idPrefix?: string;
};

/** Lead form → POST /api/lead → database + Odoo CRM. */
export function LeadForm({ service, variant = 'quick', notes, idPrefix = 'lead' }: Props) {
  const t = useTranslations('cta');
  const locale = useLocale();
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>('idle');
  const full = variant === 'full';
  const id = (name: string) => `${idPrefix}-${name}`;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    if (!data.name?.trim() || data.name.trim().length < 2 || !data.whatsapp?.trim() || !data.service) {
      setStatus('invalid');
      return;
    }
    if (!PHONE.test(data.whatsapp.trim())) {
      setStatus('phone');
      return;
    }
    if (data.email && !EMAIL.test(data.email.trim())) {
      setStatus('email');
      return;
    }
    if (data.country) data.country = t(`countries.${data.country as (typeof countries)[number]}`);
    if (notes) data.notes = notes;
    setStatus('sending');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, locale, sourcePage: `/${locale}${pathname === '/' ? '' : pathname}` }),
      });
      if (res.ok) {
        track('lead_submit', { service: data.service, page: pathname });
        setStatus('success');
      } else {
        setStatus(res.status === 429 ? 'limited' : res.status === 422 ? 'invalid' : 'error');
      }
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="flex flex-col items-start justify-center gap-4 rounded-[22px] border border-white/10 bg-white/[0.04] p-8">
        <CircleCheck size={40} className="text-accent-2" aria-hidden="true" />
        <p className="font-display text-[22px] font-medium text-fg">{t('success')}</p>
      </div>
    );
  }

  const message = {
    error: t('error'),
    invalid: t('required'),
    phone: t('phoneInvalid'),
    email: t('emailInvalid'),
    limited: t('rateLimited'),
  }[status as string];

  return (
    <form onSubmit={onSubmit} noValidate className={cn('grid gap-5', full && 'sm:grid-cols-2')}>
      <div>
        <label htmlFor={id('name')} className={labelCls}>
          {t('nameLabel')}
        </label>
        <input id={id('name')} name="name" type="text" autoComplete="name" required maxLength={120} className={fieldCls} />
      </div>

      {full && (
        <div>
          <label htmlFor={id('company')} className={labelCls}>
            {t('companyLabel')} <span className="normal-case tracking-normal font-normal">({t('optional')})</span>
          </label>
          <input id={id('company')} name="company" type="text" autoComplete="organization" maxLength={160} className={fieldCls} />
        </div>
      )}

      <div>
        <label htmlFor={id('wa')} className={labelCls}>
          {t('waLabel')}
        </label>
        <input
          id={id('wa')}
          name="whatsapp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          dir="ltr"
          required
          maxLength={20}
          aria-describedby={id('wa-hint')}
          aria-invalid={status === 'phone'}
          placeholder="+91 / +966"
          className={cn(fieldCls, 'rtl:text-right')}
        />
        <p id={id('wa-hint')} className="mt-2 text-[13px] text-muted">
          {t('waHint')}
        </p>
      </div>

      {full && (
        <div>
          <label htmlFor={id('email')} className={labelCls}>
            {t('emailLabel')} <span className="normal-case tracking-normal font-normal">({t('optional')})</span>
          </label>
          <input
            id={id('email')}
            name="email"
            type="email"
            autoComplete="email"
            dir="ltr"
            maxLength={200}
            aria-invalid={status === 'email'}
            className={cn(fieldCls, 'rtl:text-right')}
          />
        </div>
      )}

      {full && (
        <Select id={id('country')} name="country" label={t('countryLabel')} placeholder={t('countryPlaceholder')}>
          {countries.map(c => (
            <option key={c} value={c} className="bg-surface">
              {t(`countries.${c}`)}
            </option>
          ))}
        </Select>
      )}

      <Select id={id('need')} name="service" label={t('needLabel')} placeholder={t('needPlaceholder')} defaultValue={service} required>
        {leadServices.map(s => (
          <option key={s} value={s} className="bg-surface">
            {t(`needOptions.${s}`)}
          </option>
        ))}
      </Select>

      {full && (
        <div className="sm:col-span-2">
          <label htmlFor={id('message')} className={labelCls}>
            {t('messageLabel')} <span className="normal-case tracking-normal font-normal">({t('optional')})</span>
          </label>
          <textarea id={id('message')} name="message" rows={4} maxLength={2000} className={cn(fieldCls, 'py-4')} />
        </div>
      )}

      {/* Honeypot — hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id('website')}>Website</label>
        <input id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className={cn('mt-2', full && 'sm:col-span-2')}>
        <Button type="submit" size="lg" arrow disabled={status === 'sending'} className="w-full sm:w-auto">
          {status === 'sending' ? t('sending') : t('submit')}
        </Button>
        <p role="alert" className="mt-3 min-h-6 text-[14px] text-accent-1">
          {message}
        </p>
      </div>
    </form>
  );
}

function Select({
  id,
  name,
  label,
  placeholder,
  defaultValue,
  required,
  children,
}: {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  defaultValue?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <div className="relative">
        <select id={id} name={name} required={required} defaultValue={defaultValue ?? ''} className={cn(fieldCls, 'appearance-none pe-12')}>
          <option value="" disabled className="bg-surface">
            {placeholder}
          </option>
          {children}
        </select>
        <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute end-5 top-1/2 -translate-y-1/2 text-muted" />
      </div>
    </div>
  );
}
