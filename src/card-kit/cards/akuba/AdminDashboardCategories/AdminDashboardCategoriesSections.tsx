'use client';

import { type RefObject } from 'react';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { ANIMATION_OPTIONS, COVER_GRADIENT, getBuilderMeta, getFormFields, getListingCount, getMockCategories } from './mockData';
import { useAdminFormBuilderAnimation } from '../_shared/useAdminFormBuilderAnimation';
import styles from './AdminDashboardCategoriesCard3D.module.css';

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M8 4v8M4 8h8' stroke='currentColor' strokeWidth='1.4' strokeLinecap='round' />
    </svg>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <circle cx='7' cy='7' r='4.2' stroke='currentColor' strokeWidth='1.2' />
      <path d='m10.2 10.2 3.3 3.3' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='m4.5 4.5 7 7M11.5 4.5l-7 7' stroke='currentColor' strokeWidth='1.3' strokeLinecap='round' />
    </svg>
  );
}

function TagsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path
        d='M3.5 8.5 7.2 4.8a1.5 1.5 0 0 1 2.1 0l3.7 3.7a1.5 1.5 0 0 1 0 2.1L9.3 14.3a1.5 1.5 0 0 1-2.1 0L3.5 10.6a1.5 1.5 0 0 1 0-2.1Z'
        stroke='currentColor'
        strokeWidth='1.1'
        strokeLinejoin='round'
      />
      <circle cx='10.8' cy='5.2' r='0.75' fill='currentColor' />
    </svg>
  );
}

function ImagePlusIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <rect x='2.5' y='3' width='11' height='10' rx='1.5' stroke='currentColor' strokeWidth='1.2' />
      <circle cx='6' cy='6.5' r='1.2' stroke='currentColor' strokeWidth='1.1' />
      <path d='M2.5 11 5.8 8.2 8.2 10.2 11.2 7.5 13.5 9.5' stroke='currentColor' strokeWidth='1.1' strokeLinejoin='round' />
      <path d='M11 5.5v3M9.5 7h3' stroke='currentColor' strokeWidth='1.1' strokeLinecap='round' />
    </svg>
  );
}

function MockField({
  label,
  value,
  placeholder,
  isTyping,
  required,
  optional,
  multiline = false,
  hint,
  requiredMark,
  optionalLabel,
}: {
  label: string;
  value: string;
  placeholder?: string;
  isTyping?: boolean;
  required?: boolean;
  optional?: boolean;
  multiline?: boolean;
  hint?: string;
  requiredMark?: string;
  optionalLabel?: string;
}) {
  const showCaret = isTyping && value.length > 0;
  const isEmpty = value.length === 0;

  return (
    <div className={styles.field}>
      <span className={styles.fieldLabel}>
        {label}
        {optional ? <span className={styles.optional}>{optionalLabel}</span> : required ? <span className={styles.required}>{requiredMark}</span> : null}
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
      {hint ? <span className={styles.fieldHint}>{hint}</span> : null}
    </div>
  );
}

function ToggleCard({ title, hint, isOn }: { title: string; hint: string; isOn: boolean }) {
  return (
    <div className={styles.toggleCard}>
      <div>
        <h3 className={styles.toggleTitle}>{title}</h3>
        <p className={styles.toggleHint}>{hint}</p>
      </div>
      <span className={isOn ? styles.toggleOn : styles.toggleOff} aria-hidden>
        <span className={styles.toggleKnob} />
      </span>
    </div>
  );
}

export function CategoryListPanelMock() {
  const t = useCardKitCard('akuba', 'admin-categories');
  const categories = getMockCategories(t);
  const listingCount = getListingCount(t);

  return (
    <aside className={styles.listPanel}>
      <div className={styles.listHeader}>
        <div className={styles.listHeaderTop}>
          <div>
            <h2 className={styles.listTitle}>{t('AdminDashboardCategoriesSections.CategoryListPanelMock.listTitle')}</h2>
            <p className={styles.listCount}>{listingCount}</p>
          </div>
          <span className={styles.addButton}>
            <PlusIcon className={styles.addButtonIcon} />
            {t('AdminDashboardCategoriesSections.CategoryListPanelMock.addButton')}
          </span>
        </div>
        <div className={styles.searchWrap}>
          <SearchIcon className={styles.searchIcon} />
          <span className={styles.searchInput}>{t('AdminDashboardCategoriesSections.CategoryListPanelMock.searchPlaceholder')}</span>
        </div>
      </div>

      <ul className={styles.itemList}>
        {categories.map((category) => (
          <li key={category.id}>
            <div className={styles.listItem}>
              {category.imageGradient ? (
                <div className={styles.listThumb} style={{ background: category.imageGradient }} />
              ) : (
                <div className={styles.listThumbIcon}>
                  <TagsIcon className={styles.listThumbSvg} />
                </div>
              )}
              <div className={styles.listBody}>
                <p className={styles.listItemTitle}>{category.name}</p>
                <p className={styles.listItemSlug}>{category.slug}</p>
                <div className={styles.listItemMeta}>
                  <span className={category.isActive ? styles.statusDotActive : styles.statusDotInactive} />
                  <span>
                    {category.isActive
                      ? t('AdminDashboardCategoriesSections.CategoryListPanelMock.activeStatus')
                      : t('AdminDashboardCategoriesSections.CategoryListPanelMock.inactiveStatus')}
                  </span>
                  <span className={styles.metaSep}>·</span>
                  <span>
                    {category.productCount} {t('AdminDashboardCategoriesSections.CategoryListPanelMock.productsSuffix')}
                  </span>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function CategoryBuilderForm({
  animation,
  formFields,
}: {
  animation: ReturnType<typeof useAdminFormBuilderAnimation>;
  formFields: ReturnType<typeof getFormFields>;
}) {
  const t = useCardKitCard('akuba', 'admin-categories');
  const optionalLabel = t('AdminDashboardCategoriesSections.CategoryBuilderForm.optional');
  const requiredMark = t('AdminDashboardCategoriesSections.CategoryBuilderForm.required');
  const getValue = (id: string) => {
    const completed = animation.completedValues[id];
    if (typeof completed === 'string') return completed;
    const isTyping = animation.activeFieldId === id && completed === undefined;
    return isTyping ? animation.typedValue : '';
  };

  const isTyping = (id: string) => animation.activeFieldId === id && animation.completedValues[id] === undefined;

  const visibilityOn = animation.toggleValues.isActive ?? false;
  const visibilityField = formFields.find((field) => field.id === 'isActive' && field.kind === 'toggle');
  const visibilityHint =
    visibilityOn && visibilityField?.kind === 'toggle' ? visibilityField.hintOn : visibilityField?.kind === 'toggle' ? visibilityField.hintOff : '';

  return (
    <div className={`${styles.builderForm} ${animation.formVisible ? styles.builderFormVisible : styles.builderFormHidden}`}>
      <section className={styles.appearanceCard}>
        <div className={styles.appearanceHeader}>
          <h3 className={styles.sectionTitle}>{t('AdminDashboardCategoriesSections.CategoryBuilderForm.coverImageTitle')}</h3>
          <p className={styles.sectionHint}>{t('AdminDashboardCategoriesSections.CategoryBuilderForm.coverImageHint')}</p>
        </div>
        <div
          className={`${styles.coverDropzone} ${animation.coverFilled ? styles.coverDropzoneFilled : ''}`}
          style={animation.coverFilled ? { background: COVER_GRADIENT } : undefined}>
          {!animation.coverFilled ? (
            <>
              <ImagePlusIcon className={styles.coverDropIcon} />
              <span className={styles.coverDropLabel}>{t('AdminDashboardCategoriesSections.CategoryBuilderForm.coverDropLabel')}</span>
            </>
          ) : null}
        </div>
      </section>

      <div className={styles.formCard}>
        <section className={styles.formSection}>
          <h3 className={styles.sectionTitle}>{t('AdminDashboardCategoriesSections.CategoryBuilderForm.namesTitle')}</h3>
          <div className={styles.sectionStack}>
            <MockField
              label={t('AdminDashboardCategoriesSections.CategoryBuilderForm.nameEnLabel')}
              value={getValue('nameEn')}
              placeholder={t('AdminDashboardCategoriesSections.CategoryBuilderForm.nameEnPlaceholder')}
              isTyping={isTyping('nameEn')}
              required
              requiredMark={requiredMark}
            />
            <MockField
              label={t('AdminDashboardCategoriesSections.CategoryBuilderForm.nameFrLabel')}
              value={getValue('nameFr')}
              placeholder={t('AdminDashboardCategoriesSections.CategoryBuilderForm.nameFrPlaceholder')}
              isTyping={isTyping('nameFr')}
              required
              requiredMark={requiredMark}
            />
          </div>
        </section>

        <section className={`${styles.formSection} ${styles.formSectionDivider}`}>
          <h3 className={styles.sectionTitle}>{t('AdminDashboardCategoriesSections.CategoryBuilderForm.descriptionsTitle')}</h3>
          <div className={styles.sectionStack}>
            <MockField
              label={t('AdminDashboardCategoriesSections.CategoryBuilderForm.descriptionEnLabel')}
              value={getValue('descriptionEn')}
              placeholder={t('AdminDashboardCategoriesSections.CategoryBuilderForm.descriptionEnPlaceholder')}
              isTyping={isTyping('descriptionEn')}
              required
              requiredMark={requiredMark}
              multiline
            />
            <MockField
              label={t('AdminDashboardCategoriesSections.CategoryBuilderForm.descriptionFrLabel')}
              value={getValue('descriptionFr')}
              placeholder={t('AdminDashboardCategoriesSections.CategoryBuilderForm.descriptionFrPlaceholder')}
              isTyping={isTyping('descriptionFr')}
              required
              requiredMark={requiredMark}
              multiline
            />
          </div>
        </section>

        <section className={`${styles.formSection} ${styles.formSectionDivider}`}>
          <h3 className={styles.sectionTitle}>{t('AdminDashboardCategoriesSections.CategoryBuilderForm.urlTitle')}</h3>
          <div className={styles.sectionStack}>
            <MockField
              label={t('AdminDashboardCategoriesSections.CategoryBuilderForm.slugLabel')}
              value={getValue('slug')}
              placeholder={t('AdminDashboardCategoriesSections.CategoryBuilderForm.slugPlaceholder')}
              isTyping={isTyping('slug')}
              required
              requiredMark={requiredMark}
              hint={t('AdminDashboardCategoriesSections.CategoryBuilderForm.slugHint')}
            />
          </div>
        </section>

        <section className={`${styles.formSection} ${styles.formSectionDivider}`}>
          <ToggleCard title={t('AdminDashboardCategoriesSections.CategoryBuilderForm.visibilityTitle')} hint={visibilityHint} isOn={visibilityOn} />
        </section>
      </div>
    </div>
  );
}

export function CategoryBuilderPanelMock({ scrollRef }: { scrollRef: RefObject<HTMLDivElement | null> }) {
  const t = useCardKitCard('akuba', 'admin-categories');
  const formFields = getFormFields(t);
  const animation = useAdminFormBuilderAnimation(scrollRef, formFields, ANIMATION_OPTIONS);
  const builderMeta = getBuilderMeta(t);

  return (
    <div className={styles.builderPanel}>
      <div className={styles.builderHeader}>
        <div className={styles.builderHeaderInner}>
          <div>
            <h2 className={styles.builderTitle}>{builderMeta.title}</h2>
            <p className={styles.builderSubtitle}>{builderMeta.subtitle}</p>
          </div>
          <span className={styles.closeButton} aria-hidden>
            <CloseIcon className={styles.closeIcon} />
          </span>
        </div>
      </div>

      <div className={styles.builderScroll} ref={scrollRef}>
        <CategoryBuilderForm animation={animation} formFields={formFields} />
      </div>

      <div className={styles.builderFooter}>
        <div className={styles.builderFooterInner}>
          <span className={styles.cancelButton}>{t('AdminDashboardCategoriesSections.CategoryBuilderPanelMock.cancel')}</span>
          <span className={styles.createButton}>{t('AdminDashboardCategoriesSections.CategoryBuilderPanelMock.create')}</span>
        </div>
      </div>
    </div>
  );
}
