'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { LocaleSelect } from '@/common/ui/LocaleSelect';
import { cn } from '@/utils/cn';
import { FooterSectionLink } from './FooterSectionLink';

const GITHUB_HREF = 'https://github.com/dylanrlatimer';
const LINKEDIN_HREF = 'https://www.linkedin.com/in/dylan-latimer-5806b82a5/';

const SITE_LINKS = [
  { key: 'home', kind: 'route', href: '/' },
  { key: 'stack', kind: 'section', sectionId: 'hero-stack', scrollOptions: { block: 'center' } as ScrollIntoViewOptions },
  { key: 'projects', kind: 'route', href: '/projects' },
  { key: 'contact', kind: 'section', sectionId: 'contact' },
] as const;

const WORK_LINKS = [
  { key: 'equivox', href: '/equivox/v1' },
  { key: 'akuba', href: '/akuba' },
] as const;

const sectionHeadingClass =
  'font-[family-name:var(--v2-font-mono)] text-[length:var(--v2-fs-label)] font-semibold uppercase tracking-[length:var(--v2-tracking-label)] text-(--v2-text-primary) leading-[var(--v2-lh-label)]';

const columnClass = 'flex flex-col gap-2.5';

const linkClass =
  'font-[family-name:var(--v2-font-mono)] text-[length:var(--v2-fs-body)] font-normal text-(--v2-text-secondary) transition-colors hover:text-(--v2-text-primary) no-underline';

const socialLinkClass =
  'text-(--v2-text-secondary) opacity-70 transition-[color,opacity] hover:text-(--v2-text-primary) hover:opacity-100';

function GitHubIcon() {
  return (
    <svg width={16} height={16} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path
        d='M10 14.6668V12.0002C10.0928 11.165 9.85329 10.3269 9.33334 9.66683C11.3333 9.66683 13.3333 8.3335 13.3333 6.00016C13.3867 5.16683 13.1533 4.34683 12.6667 3.66683C12.8533 2.90016 12.8533 2.10016 12.6667 1.3335C12.6667 1.3335 12 1.3335 10.6667 2.3335C8.90667 2.00016 7.09334 2.00016 5.33334 2.3335C4 1.3335 3.33334 1.3335 3.33334 1.3335C3.13334 2.10016 3.13334 2.90016 3.33334 3.66683C2.84792 4.34409 2.61232 5.16869 2.66667 6.00016C2.66667 8.3335 4.66667 9.66683 6.66667 9.66683C6.40667 9.9935 6.21334 10.3668 6.1 10.7668C5.98667 11.1668 5.95334 11.5868 6 12.0002V14.6668'
        stroke='currentColor'
        strokeWidth='1.33333'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M5.99998 11.9998C2.99331 13.3332 2.66665 10.6665 1.33331 10.6665'
        stroke='currentColor'
        strokeWidth='1.33333'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width={16} height={16} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path
        d='M10.6666 5.3335C12.8743 5.3335 14.6666 7.12584 14.6666 9.3335V14.0002H12V9.3335C12 8.59761 11.4025 8.00016 10.6666 8.00016C9.93074 8.00016 9.33329 8.59761 9.33329 9.3335V14.0002H6.66663V9.3335C6.66663 7.12584 8.45897 5.3335 10.6666 5.3335V5.3335'
        stroke='currentColor'
        strokeWidth='1.33333'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path d='M1.33337 6H4.00004V6V14V14H1.33337V14V6V6V6' stroke='currentColor' strokeWidth='1.33333' strokeLinecap='round' strokeLinejoin='round' />
      <path
        d='M1.33337 2.66683C1.33337 3.40272 1.93082 4.00016 2.66671 4.00016C3.40259 4.00016 4.00004 3.40272 4.00004 2.66683C4.00004 1.93094 3.40259 1.3335 2.66671 1.3335C1.93082 1.3335 1.33337 1.93094 1.33337 2.66683H1.33337'
        stroke='currentColor'
        strokeWidth='1.33333'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}

type InfoBlockProps = {
  className?: string;
};

function InfoBlock({ className }: InfoBlockProps) {
  const t = useTranslations('Footer');
  const tSocial = useTranslations('Common.social');

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <p
        style={{ fontFamily: 'var(--v2-font-mono)', fontSize: 'var(--v2-fs-body-sm)', lineHeight: '1.6', color: 'var(--v2-text-secondary)', margin: 0 }}>
        {t('copyright', { year: new Date().getFullYear() })}
        <br />
        {t('rightsReserved')}
      </p>
      <div className='flex items-center gap-4'>
        <a href={GITHUB_HREF} target='_blank' rel='noopener noreferrer' aria-label={tSocial('githubAriaLabel')} className={socialLinkClass}>
          <GitHubIcon />
        </a>
        <a href={LINKEDIN_HREF} target='_blank' rel='noopener noreferrer' aria-label={tSocial('linkedinAriaLabel')} className={socialLinkClass}>
          <LinkedInIcon />
        </a>
      </div>
    </div>
  );
}

export default function Footer() {
  const t = useTranslations('Footer');
  const navRowStart = 'max-md:row-start-2';
  const languageRowStart = 'max-md:row-start-3';

  return (
    <footer style={{ borderTop: '1px solid var(--v2-border)' }} className='w-full shrink-0'>
      <div className='mx-auto max-w-(--maxw-page) px-4 py-12 sm:px-6 sm:py-16'>
        <div className='md:grid md:grid-cols-4 md:gap-x-6 md:gap-y-10 lg:grid lg:grid-cols-4 lg:gap-6'>
          <div className='grid w-full grid-cols-[1fr_max-content_1fr_max-content_1fr] gap-y-10 md:contents'>
            {/* Info — mobile */}
            <div className='contents md:hidden'>
              <div className={cn(columnClass, 'col-span-3 col-start-2 row-start-1')}>
                <h3 className={sectionHeadingClass}>{t('info')}</h3>
                <InfoBlock />
              </div>
            </div>

            {/* Info — md+ */}
            <div className={cn(columnClass, 'hidden md:col-auto md:flex')}>
              <h3 className={sectionHeadingClass}>{t('info')}</h3>
              <InfoBlock />
            </div>

            {/* Site */}
            <div className={cn(columnClass, 'max-md:col-start-2 md:contents', navRowStart)}>
              <div className={columnClass}>
                <h3 className={sectionHeadingClass}>{t('site')}</h3>
                <ul className='flex flex-col gap-2.5'>
                  {SITE_LINKS.map((link) => (
                    <li key={link.key}>
                      {link.kind === 'route' ? (
                        <Link href={link.href} className={linkClass}>
                          {t(link.key)}
                        </Link>
                      ) : (
                        <FooterSectionLink
                          sectionId={link.sectionId}
                          className={linkClass}
                          scrollOptions={'scrollOptions' in link ? link.scrollOptions : undefined}>
                          {t(link.key)}
                        </FooterSectionLink>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Case studies */}
            <div className={cn(columnClass, 'max-md:col-start-4 max-md:self-start md:col-auto lg:col-auto', navRowStart)}>
              <h3 className={sectionHeadingClass}>{t('work')}</h3>
              <ul className='flex flex-col gap-2.5'>
                {WORK_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {t(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Language */}
            <div
              className={cn(
                columnClass,
                'max-md:col-span-3 max-md:col-start-2',
                languageRowStart,
                'md:col-span-4 md:col-start-1 md:row-start-2 lg:col-span-1 lg:col-start-auto lg:row-start-auto',
              )}>
              <h3 className={sectionHeadingClass}>{t('language')}</h3>
              <LocaleSelect placement='top' />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
