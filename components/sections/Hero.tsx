import { getLocale, getTranslations } from 'next-intl/server';
import { Boxes, FileCheck, Globe, LayoutDashboard } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Container } from '@/components/ui/Container';
import { GlowBlob } from '@/components/ui/GlowBlob';
import { Button } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { OdooPartnerBadge } from '@/components/ui/OdooPartnerBadge';
import { bodyCls } from '@/components/ui/SectionTitle';
import { HeroLaptop } from '@/components/sections/HeroLaptop';
import { whatsappUrl } from '@/lib/site';
import { cn } from '@/lib/utils';

const tiles = [
  { key: 'odoo', href: '/solutions/odoo-erp', Icon: LayoutDashboard },
  { key: 'zatca', href: '/solutions/zatca-e-invoicing', Icon: FileCheck, featured: true },
  { key: 'products', href: '/products', Icon: Boxes },
  { key: 'web', href: '/solutions/website-development', Icon: Globe },
] as const;

export async function Hero() {
  const t = await getTranslations('hero');
  const locale = await getLocale();

  return (
    <section className="relative overflow-hidden pt-[116px] pb-16 lg:pt-[140px] lg:pb-24">
      <GlowBlob color="a" size={720} opacity={0.5} style={{ top: 260, insetInlineStart: '50%', transform: 'translateX(-50%)' }} />
      <GlowBlob color="b" size={420} opacity={0.3} style={{ top: -160, insetInlineEnd: '-10%' }} />

      <Container className="relative z-10 text-center">
        {/* Eyebrow between thin rules */}
        <p className="flex items-center justify-center gap-4 text-[15px] font-medium text-accent-2 italic md:text-[18px]">
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-transparent to-accent-2/70 md:w-16 rtl:bg-gradient-to-l" />
          {t('eyebrow')}
          <span aria-hidden="true" className="h-px w-10 bg-gradient-to-l from-transparent to-accent-2/70 md:w-16 rtl:bg-gradient-to-r" />
        </p>

        <h1 className="font-display mt-5 leading-[1.05] font-semibold">
          <span className="gradient-text-white block text-[clamp(38px,6.4vw,88px)] tracking-[-1px] md:tracking-[-2px]">{t('line1')}</span>
          <span className="gradient-text mt-2 block pb-[0.08em] text-[clamp(26px,4.2vw,60px)] tracking-[-0.5px] md:tracking-[-1px]">{t('line2')}</span>
        </h1>

        <p className={cn(bodyCls, 'mx-auto mt-5 max-w-xl')}>{t('desc')}</p>
        <span aria-hidden="true" className="mx-auto mt-6 block h-[3px] w-16 rounded-full" style={{ background: 'var(--grad-brand)' }} />

        {/* Laptop mockup */}
        <div className="relative mx-auto mt-12 max-w-[880px] lg:mt-14">
          <HeroLaptop />
        </div>

        {/* Service tiles */}
        <ul className="mx-auto mt-12 grid max-w-[880px] grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {tiles.map(({ key, href, Icon, ...rest }) => {
            const featured = 'featured' in rest && rest.featured;
            return (
              <li key={key}>
                <Link
                  href={href}
                  className={cn(
                    'group flex h-full flex-col items-center gap-3 rounded-[20px] border px-4 py-6 text-center transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1',
                    featured
                      ? 'border-accent-1/60 bg-accent-1/25 shadow-[0_10px_40px_-12px_var(--accent-1)] hover:bg-accent-1/35'
                      : 'glass hover:border-white/30',
                  )}
                >
                  <span
                    className={cn(
                      'flex h-12 w-12 items-center justify-center rounded-2xl',
                      featured ? 'bg-white/15 text-white' : 'bg-accent-1/15 text-accent-2',
                    )}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <span className="text-[15px] font-semibold text-fg">{t(`tiles.${key}`)}</span>
                  <span aria-hidden="true" className="flex gap-1">
                    {[0, 1, 2].map(i => (
                      <span key={i} className={cn('h-1.5 w-1.5 rounded-full', featured ? 'bg-white/70' : 'bg-accent-2/70')} />
                    ))}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Credentials bar */}
        <div className="glass mx-auto mt-6 flex max-w-[880px] flex-col items-stretch gap-4 rounded-[24px] p-4 md:flex-row md:items-center md:gap-0 md:p-3 md:ps-6">
          <dl className="grid flex-1 grid-cols-3 divide-x divide-white/10 rtl:divide-x-reverse">
            <div className="flex flex-col items-center gap-1 px-2">
              <dt className="sr-only">{t('stat1Label')}</dt>
              <dd>
                <OdooPartnerBadge width={84} alt={`${t('stat1Value')} ${t('stat1Label')}`} />
              </dd>
              <dd className="text-[11px] leading-tight text-muted md:text-[12px]">{t('stat1Label')}</dd>
            </div>
            <div className="flex flex-col items-center gap-1 px-2">
              <dt className="order-2 text-[11px] leading-tight text-muted md:text-[12px]">{t('stat2Label')}</dt>
              <dd className="font-display order-1 text-[22px] font-semibold text-fg md:text-[26px]">{t('stat2Value')}</dd>
            </div>
            <div className="flex flex-col items-center gap-1 px-2">
              <dt className="order-2 text-[11px] leading-tight text-muted md:text-[12px]">{t('stat3Label')}</dt>
              <dd className="font-display order-1 text-[22px] font-semibold text-fg md:text-[26px]">{t('stat3Value')}</dd>
            </div>
          </dl>
          <div className="flex items-center justify-center gap-3 md:ps-4">
            <Button href="#consultation" size="lg" arrow track="demo_click">
              {t('cta')}
            </Button>
            <a
              href={whatsappUrl(locale === 'ar' ? 'sa' : 'in')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('whatsapp')}
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/30 text-fg transition-colors hover:border-white/60 hover:bg-white/5"
            >
              <WhatsAppIcon size={22} />
            </a>
          </div>
        </div>

        {/* Tagline strip */}
        <p className="mt-10 flex items-center justify-center gap-3 text-[13px] font-medium tracking-[3px] text-muted uppercase md:text-[15px]">
          <span aria-hidden="true" className="h-px w-8 bg-accent-2/60" />
          {t('tagline')}
          <span aria-hidden="true" className="h-px w-8 bg-accent-2/60" />
        </p>
      </Container>
    </section>
  );
}
