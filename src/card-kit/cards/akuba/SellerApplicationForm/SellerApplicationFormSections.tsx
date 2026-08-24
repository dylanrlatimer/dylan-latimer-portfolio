'use client';

import { useCardKitCard, type CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';
import { getFormMeta, getSteps, PROFILE_GRADIENT, SAMPLE_IMAGE_GRADIENTS, type FormStep } from './mockData';
import { useSellerApplicationAnimation } from './useSellerApplicationAnimation';
import styles from './SellerApplicationFormCard3D.module.css';

function ApplyProgress({ t, stepIndex, steps }: { t: CardKitTranslator; stepIndex: number; steps: FormStep[] }) {
  const step = steps[stepIndex];

  return (
    <div className={styles.progress}>
      <div className={styles.progressHeader}>
        <span className={styles.progressLabel}>{step.label}</span>
        <span className={styles.progressCount}>
          {t('SellerApplicationFormSections.ApplyProgress.stepPrefix')} {step.id}{' '}
          {t('SellerApplicationFormSections.ApplyProgress.stepConnector')} {steps.length}
        </span>
      </div>
      <div className={styles.progressBars}>
        {steps.map((item, index) => (
          <span key={item.id} className={index < stepIndex ? styles.progressBarDone : index === stepIndex ? styles.progressBarActive : styles.progressBar} />
        ))}
      </div>
    </div>
  );
}

function MockField({
  t,
  label,
  value,
  placeholder,
  isTyping,
  optional,
  multiline = false,
}: {
  t: CardKitTranslator;
  label: string;
  value: string;
  placeholder?: string;
  isTyping?: boolean;
  optional?: boolean;
  multiline?: boolean;
}) {
  const showCaret = isTyping && value.length > 0;
  const isEmpty = value.length === 0;

  return (
    <label className={styles.field}>
      <span className={styles.fieldLabel}>
        {label}
        {optional ? (
          <span className={styles.optional}>{t('SellerApplicationFormSections.MockField.optional')}</span>
        ) : (
          <span className={styles.required}>{t('SellerApplicationFormSections.MockField.required')}</span>
        )}
      </span>
      <div className={`${styles.input} ${multiline ? styles.textarea : ''}`}>
        {isEmpty ? (
          <span className={styles.placeholder}>{placeholder ?? ''}</span>
        ) : (
          <span className={styles.value}>
            {value}
            {showCaret ? <span className={styles.caret} aria-hidden /> : null}
          </span>
        )}
        {isTyping && isEmpty ? <span className={styles.caret} aria-hidden /> : null}
      </div>
    </label>
  );
}

function StepOne({ t, state, steps }: { t: CardKitTranslator; state: ReturnType<typeof useSellerApplicationAnimation>; steps: FormStep[] }) {
  const fields = steps[0].fields;

  return (
    <div className={styles.stepGrid}>
      {fields.map((field) => {
        const completed = state.completedValues[field.id];
        const isTyping = state.activeFieldId === field.id && completed === undefined;
        const value = completed ?? (isTyping ? state.typedValue : '');

        if (field.kind === 'radio' && field.options) {
          return (
            <div key={field.id} className={styles.fieldFullWidth}>
              <span className={styles.fieldLabel}>
                {field.label}
                <span className={styles.required}>{t('SellerApplicationFormSections.MockField.required')}</span>
              </span>
              <div className={styles.radioRowClassic}>
                {field.options.map((option) => (
                  <span key={option} className={value === option ? styles.radioClassicActive : styles.radioClassic}>
                    <span className={value === option ? styles.radioClassicDotActive : styles.radioClassicDot} />
                    {option}
                  </span>
                ))}
              </div>
            </div>
          );
        }

        return (
          <MockField
            key={field.id}
            t={t}
            label={field.label}
            value={value}
            placeholder={field.kind === 'select' ? t('SellerApplicationFormSections.StepOne.provincePlaceholder') : undefined}
            isTyping={isTyping}
          />
        );
      })}
    </div>
  );
}

function StepTwo({ t, state, steps }: { t: CardKitTranslator; state: ReturnType<typeof useSellerApplicationAnimation>; steps: FormStep[] }) {
  const fields = steps[1].fields;
  const businessTypeOptions = t.raw('SellerApplicationFormSections.StepTwo.businessTypeOptions') as string[];

  return (
    <div className={styles.stepStack}>
      {fields.map((field) => {
        const completed = state.completedValues[field.id];
        const isTyping = state.activeFieldId === field.id && completed === undefined;
        const value = completed ?? (isTyping ? state.typedValue : '');

        if (field.kind === 'radio') {
          return (
            <div key={field.id} className={styles.field}>
              <span className={styles.fieldLabel}>
                {field.label}
                <span className={styles.required}>{t('SellerApplicationFormSections.MockField.required')}</span>
              </span>
              <div className={styles.radioRow}>
                {businessTypeOptions.map((option) => (
                  <span key={option} className={value === option ? styles.radioActive : styles.radio}>
                    <span className={value === option ? styles.radioDotActive : styles.radioDot} />
                    {option}
                  </span>
                ))}
              </div>
            </div>
          );
        }

        return (
          <MockField
            key={field.id}
            t={t}
            label={field.label}
            value={value}
            placeholder={
              field.kind === 'select'
                ? t('SellerApplicationFormSections.StepTwo.categoryPlaceholder')
                : t('SellerApplicationFormSections.StepTwo.productsPlaceholder')
            }
            isTyping={isTyping}
            multiline={field.kind === 'textarea'}
          />
        );
      })}
    </div>
  );
}

function StepThree({ t, state, steps }: { t: CardKitTranslator; state: ReturnType<typeof useSellerApplicationAnimation>; steps: FormStep[] }) {
  const socialField = steps[2].fields[2];
  const socialCompleted = state.completedValues[socialField.id];
  const isSocialTyping = state.activeFieldId === socialField.id && socialCompleted === undefined;
  const socialValue = socialCompleted ?? (isSocialTyping ? state.typedValue : '');

  return (
    <div className={styles.stepStack}>
      <div className={styles.field}>
        <span className={styles.fieldLabel}>
          {t('SellerApplicationFormSections.StepThree.profilePhotoLabel')}
          <span className={styles.optional}>{t('SellerApplicationFormSections.StepThree.optional')}</span>
        </span>
        <div className={styles.uploadRow}>
          <div className={`${styles.profileUpload} ${state.profileVisible ? styles.profileUploadFilled : ''}`}>
            {state.profileVisible ? <div className={styles.profilePreview} style={{ background: PROFILE_GRADIENT }} /> : null}
          </div>
          <span className={styles.uploadHint}>
            {state.profileVisible ? t('SellerApplicationFormSections.StepThree.photoAdded') : t('SellerApplicationFormSections.StepThree.uploadHint')}
          </span>
        </div>
      </div>

      <div className={styles.field}>
        <span className={styles.fieldLabel}>
          {t('SellerApplicationFormSections.StepThree.sampleImagesLabel')}
          <span className={styles.required}>{t('SellerApplicationFormSections.StepThree.required')}</span>
        </span>
        <div className={styles.imageGrid}>
          {SAMPLE_IMAGE_GRADIENTS.map((gradient, index) => (
            <div
              key={gradient}
              className={index < state.imageCount ? styles.imageTileFilled : styles.imageTile}
              style={index < state.imageCount ? { background: gradient } : undefined}
            />
          ))}
          <div className={styles.imageTileAdd}>{t('SellerApplicationFormSections.StepThree.addTile')}</div>
        </div>
      </div>

      <MockField
        t={t}
        label={socialField.label}
        value={socialValue}
        placeholder={t('SellerApplicationFormSections.StepThree.socialPlaceholder')}
        isTyping={isSocialTyping}
        optional
      />
    </div>
  );
}

export function SellerApplicationFormMock() {
  const t = useCardKitCard('akuba', 'seller-application-form');
  const steps = getSteps(t);
  const formMeta = getFormMeta(t);
  const state = useSellerApplicationAnimation(steps);
  const step = steps[state.stepIndex];
  const isLastStep = state.stepIndex === steps.length - 1;

  return (
    <div className={styles.page} aria-hidden>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>{formMeta.title}</h1>
        <p className={styles.pageTagline}>{formMeta.tagline}</p>
      </header>

      <div className={styles.formCard}>
        <div className={styles.formTop}>
          <ApplyProgress t={t} stepIndex={state.stepIndex} steps={steps} />
        </div>

        <div key={step.id} className={`${styles.stepPanel} ${state.isTransitioning ? styles.stepPanelExit : styles.stepPanelEnter}`}>
          {step.id === 1 ? <StepOne t={t} state={state} steps={steps} /> : null}
          {step.id === 2 ? <StepTwo t={t} state={state} steps={steps} /> : null}
          {step.id === 3 ? <StepThree t={t} state={state} steps={steps} /> : null}
        </div>

        <div className={styles.formNav}>
          <span className={state.stepIndex === 0 ? styles.navBackHidden : styles.navBack}>
            {t('SellerApplicationFormSections.SellerApplicationFormMock.back')}
          </span>
          <span className={isLastStep ? styles.navSubmit : styles.navContinue}>
            {isLastStep
              ? t('SellerApplicationFormSections.SellerApplicationFormMock.submitApplication')
              : t('SellerApplicationFormSections.SellerApplicationFormMock.continue')}
          </span>
        </div>
      </div>
    </div>
  );
}
