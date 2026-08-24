'use client';

import type { ComponentType } from 'react';
import { useTranslations } from 'next-intl';
import {
  AwsIcon,
  Css3Icon,
  DockerIcon,
  FirebaseIcon,
  FlutterIcon,
  GitHubLightIcon,
  Html5Icon,
  JavaScriptIcon,
  NextjsIcon,
  NodejsIcon,
  ReactIcon,
  ReduxIcon,
  SupabaseIcon,
  TailwindIcon,
  TypeScriptIcon,
  VercelLightIcon,
} from '@/common/icons';
import { Eyebrow } from '@/common/ui/Eyebrow';
import { revealSlide } from '@/common/reveal';
import styles from './TechStackCarousel.module.css';

type StackIconProps = { width?: number; height?: number; className?: string };
type StackIcon = ComponentType<StackIconProps>;
type TechKey =
  | 'html5'
  | 'css3'
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'nextjs'
  | 'flutter'
  | 'nodejs'
  | 'tailwind'
  | 'redux'
  | 'supabase'
  | 'firebase'
  | 'vercel'
  | 'aws'
  | 'docker'
  | 'github';
type TechStackEntry = { key: TechKey; Icon: StackIcon; iconSize?: number };

const DEFAULT_ICON_SIZE = 24;
const TECH_STACK: TechStackEntry[] = [
  { key: 'html5', Icon: Html5Icon, iconSize: 22 },
  { key: 'css3', Icon: Css3Icon, iconSize: 22 },
  { key: 'javascript', Icon: JavaScriptIcon, iconSize: 20 },
  { key: 'typescript', Icon: TypeScriptIcon, iconSize: 20 },
  { key: 'react', Icon: ReactIcon },
  { key: 'nextjs', Icon: NextjsIcon },
  { key: 'flutter', Icon: FlutterIcon, iconSize: 20 },
  { key: 'nodejs', Icon: NodejsIcon },
  { key: 'tailwind', Icon: TailwindIcon },
  { key: 'redux', Icon: ReduxIcon },
  { key: 'supabase', Icon: SupabaseIcon, iconSize: 20 },
  { key: 'firebase', Icon: FirebaseIcon, iconSize: 20 },
  { key: 'vercel', Icon: VercelLightIcon, iconSize: 20 },
  { key: 'aws', Icon: AwsIcon },
  { key: 'docker', Icon: DockerIcon },
  { key: 'github', Icon: GitHubLightIcon },
];

export default function TechStackCarousel() {
  const t = useTranslations('HomePage.TechStackCarousel');
  const techNames = TECH_STACK.map(({ key }) => t(`technologies.${key}`));

  return (
    <div className='mt-8 pb-16 md:mt-16'>
      <div role='region' aria-labelledby='tech-stack-heading'>
        <Eyebrow id='tech-stack-heading' className='reveal-slide mb-4 text-center sm:text-left' style={{ ...revealSlide('left', 0), color: 'var(--v2-accent)', fontFamily: 'var(--v2-font-mono)', fontSize: 'var(--v2-fs-label)', letterSpacing: 'var(--v2-tracking-label)', lineHeight: 'var(--v2-lh-label)' }}>
          {t('heading')}
        </Eyebrow>
        <p className='sr-only'>{t('srOnlyDescription', { list: techNames.join(', ') })}</p>
        <div
          className='reveal-slide overflow-hidden border py-3'
          style={{ ...revealSlide('left', 1), borderColor: 'var(--v2-border)', backgroundColor: 'var(--v2-bg-elevated)', borderRadius: 0 }}>
          <div className={styles.viewport} aria-hidden='true'>
            <div className={styles.track}>
              {[...TECH_STACK, ...TECH_STACK].map(({ key, Icon, iconSize }, i) => {
                const size = iconSize ?? DEFAULT_ICON_SIZE;
                const name = t(`technologies.${key}`);
                return (
                  <div
                    key={`${key}-${i}`}
                    className='flex shrink-0 items-center gap-2 rounded-full px-3 py-2 sm:px-4'
                    style={{ border: '1px solid var(--v2-border)', backgroundColor: 'rgba(255,255,255,0.03)' }}>
                    <span className='flex items-center justify-center leading-none' style={{ color: 'var(--v2-text-primary)' }} aria-hidden>
                      <Icon width={size} height={size} />
                    </span>
                    <span className='text-xs font-medium whitespace-nowrap sm:text-sm' style={{ color: 'var(--v2-text-primary)', fontFamily: 'var(--v2-font-mono)' }}>{name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
