import { getTranslations } from 'next-intl/server';
import { ChevronRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { Container } from '@/components/ui/Container';
import { GlowBlob } from '@/components/ui/GlowBlob';
import { Sparkle } from '@/components/ui/Sparkle';
import { bodyCls } from '@/components/ui/SectionTitle';
import { cn } from '@/lib/utils';

/** Shared shell for the interactive tools: breadcrumb, heading, glass panel around the quiz. */
export async function ToolPage({
  eyebrow,
  title,
  titleGrad,
  intro,
  crumb,
  footnote,
  children,
}: {
  eyebrow: string;
  title: string;
  titleGrad: string;
  intro: string;
  crumb: string;
  footnote?: string;
  children: React.ReactNode;
}) {
  const t = await getTranslations('page');
  return (
    <section className="relative pt-[124px] pb-[100px] lg:pt-[150px] lg:pb-[140px]">
      <GlowBlob color="a" size={560} opacity={0.4} style={{ top: -200, insetInlineEnd: '-10%' }} />
      <GlowBlob color="b" size={440} opacity={0.25} style={{ top: 400, insetInlineStart: '-14%' }} />
      <Container className="relative z-10 max-w-[960px]">
        <nav aria-label={t('breadcrumb')} className="mb-10">
          <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-muted">
            <li className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-fg">
                {t('home')}
              </Link>
              <ChevronRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />
            </li>
            <li aria-current="page" className="text-fg">
              {crumb}
            </li>
          </ol>
        </nav>
        <div className="text-center">
          <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12px] font-bold uppercase tracking-[1px] text-fg">
            <Sparkle size={12} />
            {eyebrow}
          </p>
          <h1 className="font-display mt-6 text-[clamp(36px,5vw,64px)] leading-[1.06] font-semibold tracking-[-1px] md:tracking-[-2px]">
            <span className="gradient-text-white">{title}</span> <span className="gradient-text">{titleGrad}</span>
          </h1>
          <p className={cn(bodyCls, 'mx-auto mt-5 max-w-2xl')}>{intro}</p>
        </div>
        <div className="glass mt-12 rounded-[28px] p-6 md:p-10">{children}</div>
        {footnote && <p className="mx-auto mt-6 max-w-2xl text-center text-[13px] text-muted">{footnote}</p>}
      </Container>
    </section>
  );
}
