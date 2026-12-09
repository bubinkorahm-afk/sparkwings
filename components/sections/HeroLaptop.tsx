import { getTranslations } from 'next-intl/server';
import { Check } from 'lucide-react';
import { SparkwingsLogo } from '@/components/ui/SparkwingsLogo';

/**
 * Decorative laptop mockup for the hero: a mini Sparkwings dashboard drawn in CSS.
 * Exposed to assistive tech as one image with a text label. No numbers on the chart — never invent figures.
 */
export async function HeroLaptop() {
  const t = await getTranslations('hero.laptop');
  const bars = [34, 48, 42, 58, 66, 61, 78, 88];

  return (
    <div role="img" aria-label={t('alt')} className="relative">
      {/* Screen */}
      <div className="relative mx-auto w-[92%] rounded-t-[18px] border border-white/15 bg-[#05080f] p-2 shadow-[0_40px_120px_-30px_var(--accent-1)] md:p-3">
        <div className="relative aspect-[16/10] overflow-hidden rounded-[10px] bg-[radial-gradient(120%_90%_at_80%_100%,rgba(30,91,255,0.35),transparent_60%),linear-gradient(180deg,#0b1430,#070b18)] text-start">
          {/* Mini nav */}
          <div className="flex items-center justify-between border-b border-white/10 px-[4%] py-[2.2%]">
            <SparkwingsLogo variant="wordmark" height={14} />
            <div className="hidden gap-[1.6vw] text-[clamp(6px,0.8vw,10px)] text-white/60 sm:flex lg:gap-5">
              {(['nav1', 'nav2', 'nav3', 'nav4'] as const).map(k => (
                <span key={k}>{t(k)}</span>
              ))}
            </div>
            <span className="rounded-full bg-white px-[1.4vw] py-[0.4vw] text-[clamp(6px,0.75vw,10px)] font-bold text-[#0a0f1e] lg:px-3 lg:py-1">{t('navCta')}</span>
          </div>

          <div className="grid h-[78%] grid-cols-[1.1fr_1fr] items-center gap-[4%] px-[5%]">
            {/* Mini hero copy */}
            <div>
              <p className="font-display text-[clamp(11px,2.3vw,30px)] leading-[1.1] font-semibold text-white">{t('title')}</p>
              <p className="mt-[3%] text-[clamp(6px,0.9vw,12px)] text-white/60">{t('sub')}</p>
              <div className="mt-[6%] flex items-center gap-[4%]">
                <span className="rounded-full px-[6%] py-[2.5%] text-[clamp(6px,0.8vw,11px)] font-bold text-white" style={{ background: 'var(--grad-brand)' }}>
                  {t('cta')}
                </span>
                <span className="text-[clamp(6px,0.8vw,11px)] text-white/70">{t('cta2')} →</span>
              </div>
            </div>

            {/* Mini chart card */}
            <div className="rounded-[clamp(6px,1vw,14px)] border border-white/15 bg-white/[0.06] p-[6%] backdrop-blur">
              <div className="flex items-center justify-between">
                <span className="text-[clamp(6px,0.85vw,11px)] font-semibold text-white">{t('chartTitle')}</span>
                <span className="flex items-center gap-1 rounded-full bg-emerald-400/15 px-[5%] py-[1.5%] text-[clamp(5px,0.7vw,10px)] font-bold text-emerald-300">
                  <Check size={10} strokeWidth={3} aria-hidden="true" />
                  {t('cleared')}
                </span>
              </div>
              <div className="mt-[8%] flex h-[clamp(36px,8vw,110px)] items-end gap-[5%]">
                {bars.map((h, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-t-[3px]"
                    style={{ height: `${h}%`, background: i === bars.length - 1 ? 'var(--accent-2)' : 'linear-gradient(180deg,var(--accent-1),rgba(30,91,255,0.35))' }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Works-with strip */}
          <div className="absolute inset-x-[5%] bottom-[4%] flex items-center gap-[4%] rounded-[clamp(5px,0.8vw,10px)] border border-white/10 bg-white/[0.04] px-[3%] py-[1.6%] text-[clamp(6px,0.8vw,11px)] text-white/70">
            <span className="text-white/50">{t('worksWith')}</span>
            <span className="font-semibold text-white">Odoo</span>
            <span className="font-semibold text-white">ZATCA</span>
            <span className="font-semibold text-white">Google Workspace</span>
            <span className="hidden font-semibold text-white sm:inline">Node.js</span>
          </div>
        </div>
      </div>
      {/* Base */}
      <div className="relative mx-auto h-[clamp(10px,1.6vw,18px)] w-full rounded-b-[18px] bg-gradient-to-b from-[#c9ced8] to-[#7d8494]">
        <span className="absolute start-1/2 top-0 h-[40%] w-[14%] -translate-x-1/2 rounded-b-[8px] bg-[#9aa1ae] rtl:translate-x-1/2" />
      </div>
      <div className="mx-auto h-4 w-[80%] rounded-[50%] bg-black/50 blur-md" />
    </div>
  );
}
