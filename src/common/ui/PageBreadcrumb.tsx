'use client';

import type { CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ChevronRightIcon } from '@/common/icons';
import { cn } from '@/utils/cn';
import styles from './PageBreadcrumb.module.css';

export type PageBreadcrumbItem = {
  label: string;
  href?: string;
};

export type PageBreadcrumbProps = {
  items: PageBreadcrumbItem[];
  className?: string;
  style?: CSSProperties;
};

export function PageBreadcrumb({ items, className, style }: PageBreadcrumbProps) {
  const t = useTranslations('Common');

  return (
    <nav className={cn(styles.root, className)} style={style} aria-label={t('breadcrumbAriaLabel')}>
      <ol className={styles.list}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className={styles.item}>
              {index > 0 ? <ChevronRightIcon className={styles.separator} width={13} height={13} strokeWidth={2.75} /> : null}
              {item.href && !isLast ? (
                <Link href={item.href} className={styles.link}>
                  {item.label}
                </Link>
              ) : (
                <span className={styles.current} aria-current={isLast ? 'page' : undefined}>
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
