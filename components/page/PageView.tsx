import { getTranslations } from 'next-intl/server';
import { Check, ChevronRight, ImageIcon, Plus } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Container, Section } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { GlowBlob } from '@/components/ui/GlowBlob';
import { Arrow, Button, PillLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { Sparkle } from '@/components/ui/Sparkle';
import { OdooPartnerBadge } from '@/components/ui/OdooPartnerBadge';
import { Eyebrow, SectionTitle, bodyCls } from '@/components/ui/SectionTitle';
import { CtaPanel } from '@/components/sections/CtaPanel';
import { OdooLaptop } from '@/components/illustrations/OdooLaptop';
import { ZatcaInvoice } from '@/components/illustrations/ZatcaInvoice';
import { RoutewingsPhone } from '@/components/illustrations/RoutewingsPhone';
import { BillingReceipt } from '@/components/illustrations/BillingReceipt';
import { BrowserPhone } from '@/components/illustrations/BrowserPhone';
import { icons } from './icons';
import { jsonLdString } from '@/lib/seo';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';
import type { Block, Cta, Locale, PageContent, VisualKey } from '@/content/pages/types';

const visuals: Record<VisualKey, React.ComponentType<{ label: string }>> = {
  odoo: OdooLaptop,
  zatca: ZatcaInvoice,
  routewings: RoutewingsPhone,
  billing: BillingReceipt,
  web: BrowserPhone,
};

function Visual({ k, label }: { k: VisualKey; label: string }) {
  const V = visuals[k];
  return <V label={label} />;
}

function Ctas({ ctas, className }: { ctas: Cta[]; className?: string }) {
  return (
    <div className={cn('flex flex-wrap items-center gap-3', className)}>
      {ctas.map(c =>
        c.primary ? (
          <Button key={c.href + c.label} href={c.href} external={c.external} size="lg" arrow track={c.href.includes('consultation') || c.href === '/contact' ? 'demo_click' : undefined}>
            {c.label}
          </Button>
        ) : (
          <PillLink key={c.href + c.label} href={c.href} external={c.external}>
            {c.label}
          </PillLink>
        ),
      )}
    </div>
  );
}

function Heading({ title, titleGrad, id, className }: { title: string; titleGrad?: string; id?: string; className?: string }) {
  return (
    <SectionTitle id={id} grad={titleGrad} className={className}>
      {title}
    </SectionTitle>
  );
}

/** Renders an inner page from its content file. `path` is the locale-less URL, e.g. "/solutions/odoo-erp". */
export async function PageView({ content, path, locale }: { content: PageContent; path: string; locale: Locale }) {
  const t = await getTranslations('page');
  const { hero } = content;
  const pageUrl = `${site.url}/${locale}${path}`;

  const crumbs: { label: string; href?: string }[] = [
    { label: t('home'), href: '/' },
    ...(content.crumbs ?? []).map(c => (typeof c === 'string' ? { label: c } : c)),
    { label: content.label },
  ];
  const faq = content.blocks.find((b): b is Extract<Block, { type: 'faq' }> => b.type === 'faq');
  const jsonLd: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.label,
        ...(i === crumbs.length - 1
          ? { item: pageUrl }
          : c.href
            ? { item: `${site.url}/${locale}${c.href === '/' ? '' : c.href}` }
            : {}),
      })),
    },
  ];
  if (faq) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.items.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  if (content.schema?.type === 'CollectionPage') {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: content.schema.name,
      description: content.schema.description,
      url: pageUrl,
      isPartOf: { '@id': `${site.url}/#organization` },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: content.schema.items.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          url: `${site.url}/${locale}${item.path}`,
        })),
      },
    });
  } else if (content.schema) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': content.schema.type,
      name: content.schema.name,
      description: content.schema.description,
      url: pageUrl,
      ...(content.schema.type === 'Product'
        ? { brand: { '@type': 'Brand', name: site.shortName }, category: 'Business software' }
        : { provider: { '@id': `${site.url}/#organization` }, areaServed: ['IN', 'SA'] }),
    });
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />

      {/* ── Hero ── */}
      <section className="relative pt-[124px] pb-16 lg:pt-[150px] lg:pb-24">
        <GlowBlob color="a" size={600} opacity={0.42} style={{ top: -220, insetInlineEnd: '-10%' }} />
        <GlowBlob color="b" size={460} opacity={0.28} style={{ top: 160, insetInlineStart: '-14%' }} />
        <Container className="relative z-10">
          <nav aria-label={t('breadcrumb')} className="mb-10">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-muted">
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  {c.href && i < crumbs.length - 1 ? (
                    <Link href={c.href} className="hover:text-fg">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current={i === crumbs.length - 1 ? 'page' : undefined} className={i === crumbs.length - 1 ? 'text-fg' : undefined}>
                      {c.label}
                    </span>
                  )}
                  {i < crumbs.length - 1 && <ChevronRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />}
                </li>
              ))}
            </ol>
          </nav>

          <div className={cn('grid items-center gap-12', hero.visual && 'lg:grid-cols-[1.05fr_1fr] lg:gap-16')}>
            <div className={cn(!hero.visual && 'mx-auto max-w-3xl text-center')}>
              <p className={cn('glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12px] font-bold uppercase tracking-[1px] text-fg')}>
                <Sparkle size={12} />
                {hero.eyebrow}
              </p>
              <h1 className="font-display mt-6 text-[clamp(36px,5.2vw,72px)] leading-[1.06] font-semibold tracking-[-1px] md:tracking-[-2px]">
                <span className="gradient-text-white">{hero.title}</span>
                {hero.titleGrad && (
                  <>
                    {' '}
                    <span className="gradient-text">{hero.titleGrad}</span>
                  </>
                )}
              </h1>
              <p className={cn(bodyCls, 'mt-6 max-w-xl', !hero.visual && 'mx-auto')}>{hero.intro}</p>
              {hero.odooBadge && (
                <div className={cn('mt-6 flex', !hero.visual && 'justify-center')}>
                  <OdooPartnerBadge width={120} alt="Official Odoo Learning Partner" />
                </div>
              )}
              <Ctas ctas={hero.ctas} className={cn('mt-8', !hero.visual && 'justify-center')} />
            </div>
            {hero.visual && (
              <div className="relative mx-auto w-full max-w-[560px]">
                <Visual k={hero.visual} label={hero.title} />
              </div>
            )}
          </div>
        </Container>
      </section>

      {content.blocks.map((block, i) => (
        <BlockView key={i} block={block} index={i} popular={t('popular')} placeholderNote={t('placeholderNote')} />
      ))}

      {content.form && (
        <CtaPanel
          title={content.form.title}
          titleGrad={content.form.titleGrad}
          body={content.form.body}
          service={content.form.service}
          variant={content.form.variant}
        />
      )}
    </>
  );
}

function BlockView({ block, index, popular, placeholderNote }: { block: Block; index: number; popular: string; placeholderNote: string }) {
  const id = `block-${index}`;

  switch (block.type) {
    case 'features': {
      const cols = { 2: 'md:grid-cols-2', 3: 'md:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }[block.columns ?? 3];
      return (
        <Section id={block.anchor} aria-labelledby={id} className="scroll-mt-24 pt-0 lg:pt-0">
          <Container>
            <Reveal className="mx-auto max-w-3xl text-center">
              {block.eyebrow && <Eyebrow className="mb-4">{block.eyebrow}</Eyebrow>}
              <Heading id={id} title={block.title} titleGrad={block.titleGrad} />
              {block.intro && <p className={cn(bodyCls, 'mt-5')}>{block.intro}</p>}
            </Reveal>
            <ul className={cn('mt-12 grid gap-5 lg:mt-16', cols)}>
              {block.items.map((item, i) => {
                const Icon = icons[item.icon];
                const card = (
                  <GlassCard className={cn('h-full rounded-[22px] p-6 md:p-7', item.href && 'transition-colors group-hover:border-white/25')}>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-2/12 text-accent-2">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <h3 className="font-display mt-5 flex items-center gap-1.5 text-[18px] leading-snug font-medium text-fg">
                      {item.title}
                      {item.href && (
                        <span className="transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                          <Arrow size={15} />
                        </span>
                      )}
                    </h3>
                    <p className="mt-2 text-[15px] leading-[1.6] text-muted">{item.body}</p>
                  </GlassCard>
                );
                return (
                  <li key={item.title}>
                    <Reveal delay={(i % 4) * 0.05} className="h-full">
                      {item.href ? (
                        <Link href={item.href} className="group block h-full rounded-[22px]">
                          {card}
                        </Link>
                      ) : (
                        card
                      )}
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </Container>
        </Section>
      );
    }

    case 'split':
      return (
        <Section aria-labelledby={id} className="pt-0 lg:pt-0">
          <Container>
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              <Reveal className={cn(block.reverse && 'lg:order-2')}>
                {block.eyebrow && <Eyebrow className="mb-4">{block.eyebrow}</Eyebrow>}
                <Heading id={id} title={block.title} titleGrad={block.titleGrad} />
                <p className={cn(bodyCls, 'mt-5')}>{block.body}</p>
                {block.points && <Checks items={block.points} className="mt-7" />}
                {block.cta && <Ctas ctas={[block.cta]} className="mt-9" />}
              </Reveal>
              <Reveal delay={0.1} className={cn('relative', block.reverse && 'lg:order-1')}>
                <GlowBlob color="a" size={400} opacity={0.3} style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} />
                <div className="relative mx-auto max-w-[540px]">
                  <Visual k={block.visual} label={block.title} />
                </div>
              </Reveal>
            </div>
          </Container>
        </Section>
      );

    case 'steps':
      return (
        <Section aria-labelledby={id} className="pt-0 lg:pt-0">
          <Container>
            <Reveal className="text-center">
              {block.eyebrow && <Eyebrow className="mb-4">{block.eyebrow}</Eyebrow>}
              <Heading id={id} title={block.title} titleGrad={block.titleGrad} />
            </Reveal>
            <ol className={cn('mt-12 grid gap-5 lg:mt-16', block.items.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4')}>
              {block.items.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={i * 0.06} className="h-full">
                    <GlassCard className="h-full rounded-[22px] p-6 md:p-7">
                      <span className="font-display gradient-text text-[40px] leading-none font-semibold">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="font-display mt-4 text-[19px] font-medium text-fg">{s.title}</h3>
                      <p className="mt-2 text-[15px] leading-[1.6] text-muted">{s.body}</p>
                    </GlassCard>
                  </Reveal>
                </li>
              ))}
            </ol>
          </Container>
        </Section>
      );

    case 'packages':
      return (
        <Section aria-labelledby={id} className="pt-0 lg:pt-0">
          <Container>
            <Reveal className="mx-auto max-w-3xl text-center">
              <Heading id={id} title={block.title} titleGrad={block.titleGrad} />
              {block.intro && <p className={cn(bodyCls, 'mt-5')}>{block.intro}</p>}
            </Reveal>
            <ul className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3">
              {block.items.map((p, i) => (
                <li key={p.name}>
                  <Reveal delay={i * 0.06} className="h-full">
                    <GlassCard className={cn('flex h-full flex-col rounded-[24px] p-7 md:p-8', p.featured && 'border-accent-2/50')}>
                      {p.featured && <GlowBlob color="a" size={280} opacity={0.4} style={{ top: -140, insetInlineEnd: -100 }} />}
                      <div className="relative flex flex-1 flex-col">
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="font-display text-[22px] font-medium text-fg">{p.name}</h3>
                          {p.featured && (
                            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[1px] text-bg">{popular}</span>
                          )}
                        </div>
                        <p className="font-display mt-4 text-[30px] font-semibold tracking-[-0.5px] text-fg">{p.price}</p>
                        <p className="mt-2 text-[15px] text-muted">{p.for}</p>
                        <Checks items={p.features} className="mt-6 flex-1" small />
                        <div className="mt-8">
                          {p.cta.primary || p.featured ? (
                            <Button href={p.cta.href} arrow className="w-full">
                              {p.cta.label}
                            </Button>
                          ) : (
                            <PillLink href={p.cta.href} className="w-full">
                              {p.cta.label}
                            </PillLink>
                          )}
                        </div>
                      </div>
                    </GlassCard>
                  </Reveal>
                </li>
              ))}
            </ul>
            {block.note && <p className="mt-6 text-center text-[14px] text-muted">{block.note}</p>}
          </Container>
        </Section>
      );

    case 'compare':
      return (
        <Section aria-labelledby={id} className="pt-0 lg:pt-0">
          <Container>
            <Reveal className="mx-auto max-w-3xl text-center">
              <Heading id={id} title={block.title} titleGrad={block.titleGrad} />
              {block.intro && <p className={cn(bodyCls, 'mt-5')}>{block.intro}</p>}
            </Reveal>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16">
              {block.columns.map((c, i) => (
                <Reveal key={c.title} delay={i * 0.08} className="h-full">
                  <GlassCard className="h-full rounded-[24px] p-7 md:p-9">
                    <Eyebrow>{c.label}</Eyebrow>
                    <h3 className="font-display mt-3 text-[24px] font-medium tracking-[-0.5px] text-fg">{c.title}</h3>
                    <Checks items={c.points} className="mt-6" />
                  </GlassCard>
                </Reveal>
              ))}
            </div>
            {block.note && <p className="mx-auto mt-6 max-w-3xl text-center text-[14px] text-muted">{block.note}</p>}
          </Container>
        </Section>
      );

    case 'checklist':
      return (
        <Section aria-labelledby={id} className="pt-0 lg:pt-0">
          <Container>
            <Reveal>
              <GlassCard hover={false} className="rounded-[28px] p-8 md:p-12">
                <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
                  <div>
                    {block.eyebrow && <Eyebrow className="mb-4">{block.eyebrow}</Eyebrow>}
                    <Heading id={id} title={block.title} titleGrad={block.titleGrad} />
                    {block.intro && <p className={cn(bodyCls, 'mt-5')}>{block.intro}</p>}
                  </div>
                  <Checks items={block.items} columns />
                </div>
              </GlassCard>
            </Reveal>
          </Container>
        </Section>
      );

    case 'placeholders':
      return (
        <Section aria-labelledby={id} className="pt-0 lg:pt-0">
          <Container>
            <Reveal className="mx-auto max-w-3xl text-center">
              <Heading id={id} title={block.title} />
              {block.intro && <p className={cn(bodyCls, 'mt-5')}>{block.intro}</p>}
            </Reveal>
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {block.items.map(label => (
                <li key={label}>
                  <figure className="flex aspect-[4/3] flex-col items-center justify-center gap-3 rounded-[22px] border border-dashed border-white/20 bg-white/[0.02] p-6 text-center text-muted">
                    <ImageIcon size={32} strokeWidth={1.25} aria-hidden="true" />
                    <figcaption className="text-[14px]">
                      {label}
                      <span className="sr-only"> — {placeholderNote}</span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      );

    case 'callout':
      return (
        <Section aria-labelledby={id} className="pt-0 lg:pt-0">
          <Container>
            <Reveal>
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-surface p-8 text-center md:p-14">
                <GlowBlob color="b" size={420} opacity={0.35} style={{ top: -200, left: '50%', transform: 'translateX(-50%)' }} />
                <div className="relative">
                  <h2 id={id} className="font-display text-[clamp(26px,3.2vw,42px)] leading-[1.15] font-medium tracking-[-1px] text-fg">
                    {block.title}
                  </h2>
                  <p className={cn(bodyCls, 'mx-auto mt-4 max-w-2xl')}>{block.body}</p>
                  <Ctas ctas={block.ctas} className="mt-8 justify-center" />
                </div>
              </div>
            </Reveal>
          </Container>
        </Section>
      );

    case 'faq':
      return (
        <Section aria-labelledby={id} className="pt-0 lg:pt-0">
          <Container className="max-w-[900px]">
            <Reveal className="text-center">
              <Heading id={id} title={block.title} />
            </Reveal>
            <div className="mt-10 flex flex-col gap-3">
              {block.items.map(item => (
                <details key={item.q} className="group rounded-[20px] border border-white/10 bg-white/[0.03] open:bg-white/[0.05]">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-[16px] font-medium text-fg [&::-webkit-details-marker]:hidden">
                    {item.q}
                    <Plus size={20} aria-hidden="true" className="shrink-0 text-accent-2 transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="px-6 pb-6 text-[15px] leading-[1.7] text-muted">{item.a}</p>
                </details>
              ))}
            </div>
          </Container>
        </Section>
      );
  }
}

function Checks({ items, className, small, columns }: { items: string[]; className?: string; small?: boolean; columns?: boolean }) {
  return (
    <ul className={cn('flex flex-col gap-3', columns && 'sm:grid sm:grid-cols-2 sm:gap-x-6', className)}>
      {items.map(item => (
        <li key={item} className={cn('flex items-start gap-3 text-fg', small ? 'text-[15px]' : 'text-[16px]')}>
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-2/15 text-accent-2">
            <Check size={14} strokeWidth={3} aria-hidden="true" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
