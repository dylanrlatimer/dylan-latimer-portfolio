'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { ChevronLeftIcon } from '@/common/icons';
import { revealSlide } from '@/common/reveal';
import type { PortfolioProject } from '@/features/projects/lib/projects';
import styles from './ProjectCard.module.css';

type Props = {
  project: PortfolioProject;
  revealIndex: number;
  revealDirection: 'left' | 'right';
  priority?: boolean;
};

export default function ProjectCard({ project, revealIndex, revealDirection, priority = false }: Props) {
  const tCard = useTranslations('ProjectsPage.Card');
  const tProject = useTranslations(`ProjectsPage.Projects.${project.id}`);

  const title = tProject('title');
  const version = project.id === 'equivox' ? tProject('version') : undefined;
  const label = version ? `${title} ${version}` : title;

  return (
    <li className={styles.item}>
      <Link
        href={project.href}
        className={`${styles.card} reveal-slide`}
        style={revealSlide(revealDirection, revealIndex)}
        aria-label={tCard('viewOverviewAriaLabel', { label })}>
        <div className={styles.coverFrame}>
          <Image
            src={project.coverImage}
            alt={tProject('coverAlt')}
            fill
            sizes='(max-width: 768px) 100vw, 50vw'
            className={styles.coverImage}
            priority={priority}
          />
        </div>

        <div className={styles.body}>
          <div className={styles.meta}>
            <span className={styles.tagline}>{tProject('tagline')}</span>
            <span className={styles.count}>{tCard('systemsCount', { count: project.systemCount })}</span>
          </div>

          <h2 className={styles.title}>
            {title}
            {version ? <span className={styles.version}> {version}</span> : null}
          </h2>

          <p className={styles.summary}>{tProject('summary')}</p>

          <span className={styles.cta}>
            <span className={styles.ctaLabel}>{tCard('viewOverview')}</span>
            <ChevronLeftIcon className={styles.chevron} width={18} height={18} aria-hidden />
          </span>
        </div>
      </Link>
    </li>
  );
}
