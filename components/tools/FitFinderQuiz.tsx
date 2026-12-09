'use client';

import { useTranslations } from 'next-intl';
import { Lightbulb } from 'lucide-react';
import { Quiz } from './Quiz';
import { LeadForm } from '@/components/sections/LeadForm';
import { GlassCard } from '@/components/ui/GlassCard';
import { recommendedApps, odooApps, type Industry, type OdooApp } from '@/content/fit-finder';
import { fitOptions, fitSteps, painApps, sizePackage, type FitCopy } from '@/content/tools';
import { track } from '@/lib/analytics';

export function FitFinderQuiz({ copy }: { copy: FitCopy }) {
  const tf = useTranslations('fitFinder');

  const questions = fitSteps.map(key => ({
    key,
    q: copy.questions[key].q,
    options: (fitOptions[key] as readonly string[]).map(v => ({ value: v, label: copy.questions[key].options[v] })),
  }));

  const evaluate = (a: Record<string, string>) => {
    const apps = new Set<OdooApp>([...recommendedApps[a.industry as Industry], ...painApps[a.pain as keyof typeof painApps]]);
    const ordered = odooApps.filter(x => apps.has(x));
    const pkg = sizePackage[a.size as keyof typeof sizePackage];
    const tips: (keyof FitCopy['result']['tips'])[] = [];
    if (a.country === 'saudi') tips.push('zatca');
    if (a.pain === 'field' || a.industry === 'distribution') tips.push('routewings');
    if (a.country === 'saudi' && a.industry === 'retail' && a.size === '1-5') tips.push('billing');
    if (a.tools === 'excel' || a.tools === 'tally' || a.tools === 'otherErp') tips.push('migration');
    return { apps: ordered, pkg, tips };
  };

  return (
    <Quiz
      questions={questions}
      labels={copy}
      onComplete={a => {
        const r = evaluate(a);
        track('fit_finder_complete', { industry: a.industry, size: a.size, country: a.country, package: r.pkg });
      }}
      renderResult={a => {
        const r = evaluate(a);
        // Answers travel with the lead so the Odoo CRM record has the full context
        const notes = [
          'ERP Fit Finder answers',
          ...fitSteps.map(k => `${copy.questions[k].q} ${copy.questions[k].options[a[k]]}`),
          `Recommended apps: ${r.apps.map(x => tf(`apps.${x}`)).join(', ')}`,
          `Suggested package: ${copy.result.packages[r.pkg].name}`,
        ].join('\n');

        return (
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[1px] text-accent-2">{copy.result.eyebrow}</p>
            <p className="font-display mt-3 text-[clamp(24px,3vw,36px)] font-medium tracking-[-0.5px] text-fg">{copy.result.title}</p>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <GlassCard hover={false} className="rounded-[22px] p-6">
                <h3 className="text-[12px] font-bold uppercase tracking-[1px] text-muted">{copy.result.appsTitle}</h3>
                <ul className="mt-4 grid grid-cols-2 gap-2.5">
                  {r.apps.map(app => (
                    <li key={app} className="flex items-center gap-2.5 rounded-xl border border-accent-2/40 bg-white/[0.04] px-3 py-2.5 text-[15px] text-fg">
                      <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: 'var(--grad-brand)' }} />
                      {tf(`apps.${app}`)}
                    </li>
                  ))}
                </ul>
              </GlassCard>
              <GlassCard hover={false} className="rounded-[22px] p-6">
                <h3 className="text-[12px] font-bold uppercase tracking-[1px] text-muted">{copy.result.packageTitle}</h3>
                <p className="font-display gradient-text mt-4 text-[28px] font-semibold">{copy.result.packages[r.pkg].name}</p>
                <p className="mt-2 text-[15px] text-muted">{copy.result.packages[r.pkg].body}</p>
              </GlassCard>
            </div>

            {r.tips.length > 0 && (
              <div className="mt-5">
                <h3 className="text-[12px] font-bold uppercase tracking-[1px] text-muted">{copy.result.tipsTitle}</h3>
                <ul className="mt-3 flex flex-col gap-2.5">
                  {r.tips.map(tip => (
                    <li key={tip} className="flex items-start gap-3 rounded-2xl bg-white/[0.04] p-4 text-[15px] text-muted">
                      <Lightbulb size={18} className="mt-0.5 shrink-0 text-accent-2" aria-hidden="true" />
                      {copy.result.tips[tip]}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-10 rounded-[24px] border border-white/10 bg-surface p-6 md:p-8">
              <h3 className="font-display text-[22px] font-medium text-fg">{copy.result.formTitle}</h3>
              <p className="mt-2 mb-6 text-[15px] text-muted">{copy.result.formBody}</p>
              <LeadForm service="odoo" notes={notes} idPrefix="fit" />
            </div>
          </div>
        );
      }}
    />
  );
}
