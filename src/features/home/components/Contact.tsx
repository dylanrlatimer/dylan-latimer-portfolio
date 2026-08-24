'use client';

import type { CSSProperties } from 'react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useContactForm } from '../hooks/useContactForm';
import ErrorToast from '@/common/ui/ErrorToast';
import { RevealSection, revealSlide } from '@/common/reveal';
import { CheckIcon } from '@/common/icons';
import { MainColumn } from '@/common/ui/MainColumn';
import { cn } from '@/utils/cn';
import styles from './Contact.module.css';

const contactRevealStyle = { '--sr-stagger-step': '0.06s' } as CSSProperties;

const TIMELINE_OPTIONS = ['asap', 'this_month', 'this_quarter', 'flexible'] as const;

export default function Contact() {
  const t = useTranslations('HomePage.Contact');
  const { handleSubmit, isLoading, error, isSuccess } = useContactForm();
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const [contactFormReady, setContactFormReady] = useState(false);

  useLayoutEffect(() => {
    setContactFormReady(true);
  }, []);

  useEffect(() => {
    if (!isSuccess) return;
    successHeadingRef.current?.focus({ preventScroll: true });
  }, [isSuccess]);

  return (
    <section id='contact' className={styles.section} aria-labelledby='contact-heading'>
      <MainColumn>
        <RevealSection className='relative' threshold={0} style={contactRevealStyle}>
          <div className='w-full'>
            <h2 id='contact-heading' className={`reveal-slide ${styles.heading}`} style={revealSlide('left', 0)}>
              {t('heading')}
            </h2>

            {isSuccess ? (
              <div
                className={cn('reveal-slide mx-auto mb-6 flex max-w-lg flex-col items-center gap-4 px-6 py-10 text-center', styles.successBox)}
                style={revealSlide('up', 0)}
                role='status'
                aria-live='polite'>
                <div className={cn('flex size-14 items-center justify-center md:size-16', styles.successIcon)} aria-hidden>
                  <CheckIcon width={32} height={32} className='max-md:size-10' color='currentColor' />
                </div>
                <h3 ref={successHeadingRef} tabIndex={-1} className={cn(styles.successHeading)}>
                  {t('successHeading')}
                </h3>
                <p className={styles.successCopy}>{t('successCopy')}</p>
              </div>
            ) : !contactFormReady ? (
              <div className='relative mx-auto min-h-88 w-full max-w-150 max-md:max-w-full' aria-busy='true' aria-label={t('formAriaLabel')}>
                <span className='sr-only'>{t('loadingSrOnly')}</span>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={`reveal-slide ${styles.fieldGroup}`} style={revealSlide('left', 0)}>
                  <label htmlFor='name' className={styles.label}>
                    {t('fields.name.label')}
                  </label>
                  <input type='text' id='name' name='name' autoComplete='name' required className={styles.input} />
                </div>

                <div className={`reveal-slide ${styles.fieldGroup}`} style={revealSlide('left', 1)}>
                  <label htmlFor='email' className={styles.label}>
                    {t('fields.email.label')}
                  </label>
                  <input type='email' id='email' name='email' autoComplete='email' required className={styles.input} />
                </div>

                <div className={`reveal-slide ${styles.fieldGroup}`} style={revealSlide('left', 2)}>
                  <label htmlFor='company' className={styles.label}>
                    {t('fields.company.label')}{' '}
                    <span className={styles.labelOptional}>{t('fields.company.optional')}</span>
                  </label>
                  <input type='text' id='company' name='company' autoComplete='organization' className={styles.input} />
                </div>

                <div className={`reveal-slide ${styles.fieldGroup}`} style={revealSlide('left', 3)}>
                  <label htmlFor='project' className={styles.label}>
                    {t('fields.project.label')}
                  </label>
                  <textarea id='project' name='project' rows={4} autoComplete='off' required className={styles.textarea} />
                </div>

                <div className={`reveal-slide ${styles.fieldGroup}`} style={revealSlide('left', 4)}>
                  <label htmlFor='timeline' className={styles.label}>
                    {t('fields.timeline.label')}
                  </label>
                  <select id='timeline' name='timeline' autoComplete='off' required className={styles.select}>
                    <option value=''>{t('fields.timeline.placeholder')}</option>
                    {TIMELINE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {t(`fields.timeline.options.${option}`)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className='reveal-slide w-full' style={revealSlide('left', 5)}>
                  <button type='submit' className={styles.submitBtn} disabled={isLoading}>
                    {isLoading ? t('submitting') : t('submit')}
                  </button>
                </div>

                <ErrorToast error={error} />
              </form>
            )}
          </div>
        </RevealSection>
      </MainColumn>
    </section>
  );
}
