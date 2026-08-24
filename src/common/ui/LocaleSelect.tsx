'use client';

import { useTranslations } from 'next-intl';
import { routing } from '@/i18n/routing';
import { LOCALE_LABELS } from '@/i18n/locales';
import { ChevronDownIcon } from '@/common/icons';
import LocaleFlag from '@/common/ui/LocaleFlag';
import { useLocaleSelect } from '@/i18n/useLocaleSelect';
import { cn } from '@/utils/cn';
import styles from './LocaleSelect.module.css';

type LocaleSelectProps = {
  className?: string;
  onSelect?: () => void;
  placement?: 'top' | 'bottom';
};

export function LocaleSelect({ className, onSelect, placement = 'bottom' }: LocaleSelectProps) {
  const t = useTranslations('LocaleSwitcher');
  const { locale, open, setOpen, ref, switchTo } = useLocaleSelect();

  return (
    <div ref={ref} className={cn(styles.root, className)}>
      <button
        type='button'
        className={cn(styles.trigger, open && styles.trigger_open)}
        onClick={() => setOpen((value) => !value)}
        aria-haspopup='listbox'
        aria-expanded={open}
        aria-label={t('ariaLabel')}
      >
        <span className={styles.triggerMain}>
          <LocaleFlag locale={locale} size='md' />
          <span>{LOCALE_LABELS[locale]}</span>
        </span>
        <ChevronDownIcon width={14} height={14} className={cn(styles.chevron, open && styles.chevron_open)} />
      </button>

      {open ? (
        <ul
          role='listbox'
          aria-label={t('ariaLabel')}
          className={cn(styles.menu, placement === 'top' ? styles.menu_top : styles.menu_bottom)}
        >
          {routing.locales.map((loc) => {
            const active = loc === locale;

            return (
              <li key={loc} role='option' aria-selected={active}>
                <button
                  type='button'
                  className={cn(styles.option, active && styles.option_active)}
                  onClick={() => {
                    switchTo(loc);
                    onSelect?.();
                  }}
                >
                  <span className={styles.optionMain}>
                    <LocaleFlag locale={loc} size='md' />
                    <span>{LOCALE_LABELS[loc]}</span>
                  </span>
                  {active ? (
                    <svg
                      xmlns='http://www.w3.org/2000/svg'
                      width={14}
                      height={14}
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth={2.5}
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      className={styles.check}
                      aria-hidden
                    >
                      <path d='M20 6 9 17l-5-5' />
                    </svg>
                  ) : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
