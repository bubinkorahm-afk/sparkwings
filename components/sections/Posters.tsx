import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { Container, Section } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { Arrow } from '@/components/ui/Button';
import { SectionTitle, bodyCls } from '@/components/ui/SectionTitle';
import { cn } from '@/lib/utils';

/** Product posters (public/images/posters). `href` links the caption to a product page; omit if there is none. */
const posters = [
  { key: 'overview', src: '/images/posters/sparkwings-products.jpg', width: 1200, height: 1800, href: '/products' },
  { key: 'sliceflow', src: '/images/posters/sliceflow-pos.jpg', width: 1200, height: 1607 },
  { key: 'vehicleKsa', src: '/images/posters/vehicle-service-center-ksa.jpg', width: 1200, height: 1789, href: '/products/vehicle-service-center' },
  { key: 'vehicleIndia', src: '/images/posters/vehicle-service-center-india.jpg', width: 1200, height: 1607, href: '/products/vehicle-service-center' },
] as const;

export async function Posters() {
  const t = await getTranslations('posters');

  return (
    <Section aria-labelledby="posters-title">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <SectionTitle id="posters-title">{t('title')}</SectionTitle>
          <p className={cn(bodyCls, 'mt-5')}>{t('intro')}</p>
        </Reveal>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {posters.map((p, i) => (
            <li key={p.key}>
              <Reveal delay={i * 0.06} className="flex h-full flex-col">
                <a
                  href={p.src}
                  target="_blank"
                  rel="noopener"
                  className="group block overflow-hidden rounded-[20px] border border-white/10 bg-surface transition-colors hover:border-white/25"
                >
                  <Image
                    src={p.src}
                    width={p.width}
                    height={p.height}
                    alt={t(`items.${p.key}.alt`)}
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
                    className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <span className="sr-only">{t('openFull')}</span>
                </a>
                <div className="mt-4 px-1">
                  {'href' in p ? (
                    <Link href={p.href} className="inline-flex items-center gap-1.5 text-[16px] font-medium text-fg hover:underline underline-offset-4">
                      {t(`items.${p.key}.title`)}
                      <Arrow size={13} />
                    </Link>
                  ) : (
                    <p className="text-[16px] font-medium text-fg">{t(`items.${p.key}.title`)}</p>
                  )}
                  <p className="mt-1 text-[14px] text-muted">{t(`items.${p.key}.caption`)}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
