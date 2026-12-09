'use client';

import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

export type QuizQuestion = { key: string; q: string; options: { value: string; label: string }[] };

/**
 * Accessible multi-step quiz: one radio group per step, progress bar, Back/Next.
 * Focus moves to each new question heading so screen-reader and keyboard users keep their place.
 */
export function Quiz({
  questions,
  labels,
  onComplete,
  renderResult,
}: {
  questions: QuizQuestion[];
  labels: { stepOf: string; back: string; next: string; seeResults: string; restart: string };
  onComplete?: (answers: Record<string, string>) => void;
  renderResult: (answers: Record<string, string>) => React.ReactNode;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  const total = questions.length;
  const current = questions[step];
  const value = answers[current?.key];
  const focusHeading = () => requestAnimationFrame(() => headingRef.current?.focus());

  const go = (n: number) => {
    setStep(n);
    focusHeading();
  };
  const next = () => {
    if (!value) return;
    if (step < total - 1) go(step + 1);
    else {
      setDone(true);
      onComplete?.(answers);
      focusHeading();
    }
  };
  const restart = () => {
    setAnswers({});
    setDone(false);
    go(0);
  };

  if (done) {
    return (
      <div>
        <h2 ref={headingRef} tabIndex={-1} className="sr-only">
          {labels.seeResults}
        </h2>
        {renderResult(answers)}
        <button type="button" onClick={restart} className="mt-8 inline-flex min-h-12 items-center gap-2 text-[13px] font-bold uppercase tracking-[1px] text-muted hover:text-fg">
          <RotateCcw size={16} aria-hidden="true" /> {labels.restart}
        </button>
      </div>
    );
  }

  const progress = ((step + (value ? 1 : 0)) / total) * 100;

  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        next();
      }}
    >
      <div className="flex items-center justify-between gap-4 text-[13px] text-muted">
        <span>{labels.stepOf.replace('{n}', String(step + 1)).replace('{total}', String(total))}</span>
      </div>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={step + (value ? 1 : 0)}
        aria-label={labels.stepOf.replace('{n}', String(step + 1)).replace('{total}', String(total))}
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"
      >
        <div className="h-full rounded-full transition-[width] duration-500" style={{ width: `${progress}%`, background: 'var(--grad-brand)' }} />
      </div>

      <fieldset className="mt-8">
        <legend className="w-full">
          <h2 ref={headingRef} tabIndex={-1} className="font-display text-[clamp(22px,2.6vw,30px)] leading-snug font-medium text-fg outline-none">
            {current.q}
          </h2>
        </legend>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {current.options.map(o => {
            const checked = value === o.value;
            return (
              <label
                key={o.value}
                className={cn(
                  'flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border px-5 py-3 text-[16px] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent-2',
                  checked ? 'border-accent-2 bg-accent-2/10 text-fg' : 'border-white/15 text-fg hover:border-white/40',
                )}
              >
                <input
                  type="radio"
                  name={current.key}
                  value={o.value}
                  checked={checked}
                  onChange={() => setAnswers(a => ({ ...a, [current.key]: o.value }))}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2', checked ? 'border-accent-2' : 'border-white/30')}
                >
                  {checked && <span className="h-2.5 w-2.5 rounded-full bg-accent-2" />}
                </span>
                {o.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8 flex items-center justify-between gap-3">
        {step > 0 ? (
          <button type="button" onClick={() => go(step - 1)} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-5 text-[12px] font-bold uppercase tracking-[1px] text-fg hover:border-white/50">
            <ArrowLeft size={16} aria-hidden="true" className="rtl:-scale-x-100" /> {labels.back}
          </button>
        ) : (
          <span />
        )}
        <button
          type="submit"
          disabled={!value}
          className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-[12px] font-bold uppercase tracking-[1px] text-bg disabled:opacity-40"
        >
          {step < total - 1 ? labels.next : labels.seeResults}
          <ArrowRight size={16} aria-hidden="true" className="rtl:-scale-x-100" />
        </button>
      </div>
    </form>
  );
}
