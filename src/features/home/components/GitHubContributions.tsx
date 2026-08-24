'use client';

import { useState, useEffect, type ReactNode } from 'react';
import { useTranslations } from 'next-intl';
import { ActivityCalendar } from 'react-activity-calendar';
import 'react-activity-calendar/tooltips.css';
import { Eyebrow } from '@/common/ui/Eyebrow';
import { revealSlide } from '@/common/reveal';
import { cn } from '@/utils/cn';
import { useContributions } from '../hooks/useContributions';
import { YEAR_OPTIONS, CONTRIBUTION_THEME, placeholderData } from '../lib/contributions';
import type { Year } from '../lib/contributions';
import styles from './GitHubContributions.module.css';

// TODO: Should cache these better, getting some {error: "other side closed"} errors occaisionally.

function yearLabelKey(value: Year): string {
  return value === 'last' ? 'last' : String(value);
}

function ContributionYearButton({ label, selected, onClick }: { label: string; selected: boolean; onClick: () => void }) {
  return (
    <button
      type='button'
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'focus-visible:outline-accent min-h-11 min-w-0 flex-1 cursor-pointer appearance-none rounded-none border px-2 py-2 text-center text-xs font-medium whitespace-nowrap transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-0 sm:flex-none sm:px-3',
      )}
      style={{
        fontFamily: 'var(--v2-font-mono)',
        fontSize: 'var(--v2-fs-label)',
        letterSpacing: 'var(--v2-tracking-label)',
        borderColor: selected ? 'var(--v2-accent)' : 'var(--v2-border)',
        backgroundColor: selected ? 'var(--v2-contribution-1)' : 'transparent',
        color: selected ? 'var(--v2-accent)' : 'var(--v2-text-secondary)',
      }}>
      {label}
    </button>
  );
}

function GitHubContributionsShell({ chart, year, onYearChange }: { chart: ReactNode; year: Year; onYearChange: (y: Year) => void }) {
  const t = useTranslations('HomePage.GitHub');

  return (
    <div className='pb-12 sm:pb-24'>
      <Eyebrow id='github-activity-heading' className='reveal-slide mb-4 text-center sm:text-left' style={{ ...revealSlide('left', 0), color: 'var(--v2-accent)', fontFamily: 'var(--v2-font-mono)', fontSize: 'var(--v2-fs-label)', letterSpacing: 'var(--v2-tracking-label)', lineHeight: 'var(--v2-lh-label)' }}>
        {t('heading')}
      </Eyebrow>
      <div
        className='reveal-slide overflow-hidden border p-4 sm:p-6'
        style={{ ...revealSlide('left', 1), borderColor: 'var(--v2-border)', backgroundColor: 'var(--v2-bg-elevated)', borderRadius: 0 }}>
        <div className='flex flex-col gap-4 sm:flex-row sm:items-start'>
          <div className='min-w-0 flex-1'>
            <div className='-my-1 py-1'>{chart}</div>
          </div>
          <div
            className='flex flex-wrap justify-center gap-2 pt-0 sm:shrink-0 sm:flex-col sm:flex-nowrap sm:justify-start sm:pt-0.5'
            role='group'
            aria-label={t('yearGroupAriaLabel')}>
            {YEAR_OPTIONS.map(({ value }) => (
              <ContributionYearButton
                key={String(value)}
                label={t(`years.${yearLabelKey(value)}`)}
                selected={year === value}
                onClick={() => onYearChange(value)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ContributionsCalendar({ year }: { year: Year }) {
  const t = useTranslations('HomePage.GitHub');
  const { data, loading, error } = useContributions(year);

  if (error) {
    return (
      <div className='text-muted-foreground min-h-33 py-4 text-sm' role='alert'>
        {error}
      </div>
    );
  }

  const displayData = loading ? [] : data && data.length > 0 ? data : placeholderData(year);
  const totalCountPattern =
    year === 'last' ? t('totalCountLastYearPattern') : t('totalCountInYearPattern');
  const totalCountLabel = totalCountPattern.replace('COUNT', '{{count}}').replace('YEAR', '{{year}}');

  return (
    <ActivityCalendar
      data={displayData}
      loading={loading}
      theme={CONTRIBUTION_THEME}
      colorScheme='dark'
      blockSize={12}
      blockMargin={4}
      blockRadius={0}
      fontSize={12}
      maxLevel={4}
      className={cn('text-muted-foreground', styles.calendar)}
      labels={{
        totalCount: totalCountLabel,
        legend: { less: t('legend.less'), more: t('legend.more') },
      }}
      tooltips={{
        activity: {
          text: (activity) => t('tooltip', { count: activity.count, date: activity.date }),
        },
      }}
    />
  );
}

export default function GitHubContributions() {
  const [mounted, setMounted] = useState(false);
  const [year, setYear] = useState<Year>('last');

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <GitHubContributionsShell
      year={year}
      onYearChange={setYear}
      chart={mounted ? <ContributionsCalendar year={year} /> : <div className='min-h-33' aria-hidden />}
    />
  );
}
