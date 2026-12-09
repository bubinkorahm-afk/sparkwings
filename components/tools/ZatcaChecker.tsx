'use client';

import { AlertCircle, ArrowUpRight, CheckCircle2, Info } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Quiz } from './Quiz';
import { LeadForm } from '@/components/sections/LeadForm';
import { GlassCard } from '@/components/ui/GlassCard';
import { zatcaConfig, zatcaOptions, zatcaSteps, type ZatcaCopy } from '@/content/tools';

export function ZatcaChecker({ copy }: { copy: ZatcaCopy }) {
  const questions = zatcaSteps.map(key => ({
    key,
    q: copy.questions[key].q,
    options: (zatcaOptions[key] as readonly string[]).map(v => ({ value: v, label: copy.questions[key].options[v] })),
  }));
  const r = copy.result;

  return (
    <Quiz
      questions={questions}
      labels={copy}
      renderResult={a => {
        const notes = ['ZATCA Readiness Checker answers', ...zatcaSteps.map(k => `${copy.questions[k].q} ${copy.questions[k].options[a[k]]}`)].join('\n');
        const wave = zatcaConfig.bandWave[a.revenue as keyof typeof zatcaConfig.bandWave];
        const registered = a.vat === 'yes';
        const tool = a.tool as keyof typeof r.next;

        return (
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[1px] text-accent-2">{r.eyebrow}</p>

            {registered ? (
              <div className="mt-6 grid gap-5 md:grid-cols-2">
                <GlassCard hover={false} className="rounded-[22px] p-6">
                  <p className="flex items-center gap-2 font-medium text-fg">
                    <CheckCircle2 size={20} className="text-accent-2" aria-hidden="true" /> {r.phase1}
                  </p>
                  <p className="mt-3 text-[15px] text-muted">{r.applies.replace('{date}', zatcaConfig.phase1Effective)}</p>
                </GlassCard>
                <GlassCard hover={false} className="rounded-[22px] p-6">
                  <p className="flex items-center gap-2 font-medium text-fg">
                    <Info size={20} className="text-accent-2" aria-hidden="true" /> {r.phase2}
                  </p>
                  <p className="mt-3 text-[15px] text-muted">{r.yourWave.replace('{wave}', wave)}</p>
                </GlassCard>
              </div>
            ) : (
              <GlassCard hover={false} className="mt-6 rounded-[22px] p-6">
                <p className="flex items-center gap-2 font-medium text-fg">
                  <AlertCircle size={20} className="text-accent-2" aria-hidden="true" /> {(a.vat === 'no' ? r.notRegistered : r.unsure).title}
                </p>
                <p className="mt-3 text-[15px] text-muted">{(a.vat === 'no' ? r.notRegistered : r.unsure).body}</p>
              </GlassCard>
            )}

            <div className="mt-6">
              <h3 className="text-[12px] font-bold uppercase tracking-[1px] text-muted">{r.nextTitle}</h3>
              <ul className="mt-3 flex flex-col gap-2.5">
                <li className="rounded-2xl bg-white/[0.04] p-4 text-[15px] text-fg">{r.next[tool]}</li>
                {a.branches !== '1' && <li className="rounded-2xl bg-white/[0.04] p-4 text-[15px] text-fg">{r.branches}</li>}
              </ul>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
                <Link href="/products/sparkwings-billing" className="inline-flex min-h-11 items-center gap-1.5 text-fg underline-offset-4 hover:underline">
                  Sparkwings Billing <ArrowUpRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />
                </Link>
                <Link href="/solutions/odoo-erp" className="inline-flex min-h-11 items-center gap-1.5 text-fg underline-offset-4 hover:underline">
                  Odoo ERP <ArrowUpRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />
                </Link>
              </div>
            </div>

            <div className="mt-10 rounded-[24px] border border-white/10 bg-surface p-6 md:p-8">
              <h3 className="font-display text-[22px] font-medium text-fg">{r.formTitle}</h3>
              <p className="mt-2 mb-6 text-[15px] text-muted">{r.formBody}</p>
              <LeadForm service="zatca" notes={notes} idPrefix="zatca" />
            </div>
          </div>
        );
      }}
    />
  );
}
