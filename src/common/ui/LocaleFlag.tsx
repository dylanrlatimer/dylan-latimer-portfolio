import { type AppLocale, LOCALE_FLAGS } from '@/i18n/locales';
import { cn } from '@/utils/cn';
import styles from './LocaleFlag.module.css';

const SIZES = {
  sm: 14,
  md: 16,
} as const;

type LocaleFlagProps = {
  locale: AppLocale;
  size?: keyof typeof SIZES;
  className?: string;
};

export default function LocaleFlag({ locale, size = 'md', className }: LocaleFlagProps) {
  const px = SIZES[size];

  return (
    <span className={cn(styles.flag, size === 'sm' ? styles.flag_sm : styles.flag_md, className)} aria-hidden>
      <img src={LOCALE_FLAGS[locale]} alt='' width={px} height={px} className={styles.flagImage} />
    </span>
  );
}
