'use client';

import type { CSSProperties } from 'react';
import { useTranslations } from 'next-intl';
import { RevealSection } from '@/common/reveal';
import { MainColumn } from '@/common/ui/MainColumn';
import { PORTFOLIO_PROJECTS } from '@/features/projects/lib/projects';
import ProjectCard from './ProjectCard';
import styles from './ProjectsGrid.module.css';

const gridRevealStyle = { '--sr-stagger-step': '0.12s' } as CSSProperties;

export default function ProjectsGrid() {
  const t = useTranslations('ProjectsPage.Grid');

  return (
    <section className={styles.section} aria-label={t('ariaLabel')}>
      <MainColumn>
        <RevealSection threshold={0.08} style={gridRevealStyle}>
          <ul className={styles.grid}>
            {PORTFOLIO_PROJECTS.map((project, i) => (
              <ProjectCard key={project.id} project={project} revealIndex={i} revealDirection={i % 2 === 0 ? 'left' : 'right'} priority />
            ))}
          </ul>
        </RevealSection>
      </MainColumn>
    </section>
  );
}
