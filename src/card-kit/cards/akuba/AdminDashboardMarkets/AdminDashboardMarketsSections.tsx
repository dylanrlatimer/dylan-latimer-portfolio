'use client';

import { type RefObject } from 'react';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { ANIMATION_OPTIONS, getBuilderMeta, getFormFields, getListingCount, getMockMarkets } from './mockData';
import { useAdminFormBuilderAnimation } from '../_shared/useAdminFormBuilderAnimation';
import styles from './AdminDashboardMarketsCard3D.module.css';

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

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M8 14s4.5-3.2 4.5-7A4.5 4.5 0 1 0 3.5 7C3.5 10.8 8 14 8 14Z' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
      <circle cx='8' cy='7' r='1.6' stroke='currentColor' strokeWidth='1.2' />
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
      <div className={styles.input}>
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

function ToggleCard({
  title,
  hint,
  isOn,
}: {
  title: string;
  hint: string;
  isOn: boolean;
}) {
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

export function MarketListPanelMock() {
  const t = useCardKitCard('akuba', 'admin-markets');
  const markets = getMockMarkets(t);
  const listingCount = getListingCount(t);

  return (
    <aside className={styles.listPanel}>
      <div className={styles.listHeader}>
        <div className={styles.listHeaderTop}>
          <div>
            <h2 className={styles.listTitle}>{t('AdminDashboardMarketsSections.MarketListPanelMock.listTitle')}</h2>
            <p className={styles.listCount}>{listingCount}</p>
          </div>
          <span className={styles.addButton}>
            <PlusIcon className={styles.addButtonIcon} />
            {t('AdminDashboardMarketsSections.MarketListPanelMock.addButton')}
          </span>
        </div>
        <div className={styles.searchWrap}>
          <SearchIcon className={styles.searchIcon} />
          <span className={styles.searchInput}>{t('AdminDashboardMarketsSections.MarketListPanelMock.searchPlaceholder')}</span>
        </div>
      </div>

      <ul className={styles.itemList}>
        {markets.map((market) => (
          <li key={market.id}>
            <div className={styles.listItem}>
              <div className={styles.listIconBox}>
                <MapPinIcon className={styles.listIconSvg} />
              </div>
              <div className={styles.listBody}>
                <p className={styles.listItemTitle}>{market.name}</p>
                <p className={styles.listItemSlug}>{market.slug}</p>
                <div className={styles.listItemMeta}>
                  <span className={market.isActive ? styles.statusDotActive : styles.statusDotInactive} />
                  <span>
                    {market.isActive
                      ? t('AdminDashboardMarketsSections.MarketListPanelMock.activeStatus')
                      : t('AdminDashboardMarketsSections.MarketListPanelMock.inactiveStatus')}
                  </span>
                  {market.isDefault ? (
                    <>
                      <span className={styles.metaSep}>·</span>
                      <span>{t('AdminDashboardMarketsSections.MarketListPanelMock.defaultLabel')}</span>
                    </>
                  ) : null}
                  <span className={styles.metaSep}>·</span>
                  <span>
                    {market.sellerCount} {t('AdminDashboardMarketsSections.MarketListPanelMock.sellersSuffix')}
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

function MarketBuilderForm({
  animation,
  formFields,
}: {
  animation: ReturnType<typeof useAdminFormBuilderAnimation>;
  formFields: ReturnType<typeof getFormFields>;
}) {
  const t = useCardKitCard('akuba', 'admin-markets');
  const optionalLabel = t('AdminDashboardMarketsSections.MarketBuilderForm.optional');
  const requiredMark = t('AdminDashboardMarketsSections.MarketBuilderForm.required');
  const getValue = (id: string) => {
    const completed = animation.completedValues[id];
    if (typeof completed === 'string') return completed;
    const isTyping = animation.activeFieldId === id && completed === undefined;
    return isTyping ? animation.typedValue : '';
  };

  const isTyping = (id: string) => animation.activeFieldId === id && animation.completedValues[id] === undefined;

  const visibilityOn = animation.toggleValues.isActive ?? false;
  const defaultOn = animation.toggleValues.isDefault ?? false;
  const defaultField = formFields.find((field) => field.id === 'isDefault' && field.kind === 'toggle');

  return (
    <div className={`${styles.builderForm} ${animation.formVisible ? styles.builderFormVisible : styles.builderFormHidden}`}>
      <div className={styles.formCard}>
        <section className={styles.formSection}>
          <h3 className={styles.sectionTitle}>{t('AdminDashboardMarketsSections.MarketBuilderForm.namesTitle')}</h3>
          <div className={styles.sectionStack}>
            <MockField
              label={t('AdminDashboardMarketsSections.MarketBuilderForm.nameEnLabel')}
              value={getValue('nameEn')}
              placeholder={t('AdminDashboardMarketsSections.MarketBuilderForm.nameEnPlaceholder')}
              isTyping={isTyping('nameEn')}
              required
              requiredMark={requiredMark}
            />
            <MockField
              label={t('AdminDashboardMarketsSections.MarketBuilderForm.nameFrLabel')}
              value={getValue('nameFr')}
              placeholder={t('AdminDashboardMarketsSections.MarketBuilderForm.nameFrPlaceholder')}
              isTyping={isTyping('nameFr')}
              required
              requiredMark={requiredMark}
            />
          </div>
        </section>

        <section className={`${styles.formSection} ${styles.formSectionDivider}`}>
          <h3 className={styles.sectionTitle}>{t('AdminDashboardMarketsSections.MarketBuilderForm.detailsTitle')}</h3>
          <div className={styles.sectionStack}>
            <MockField
              label={t('AdminDashboardMarketsSections.MarketBuilderForm.slugLabel')}
              value={getValue('slug')}
              placeholder={t('AdminDashboardMarketsSections.MarketBuilderForm.slugPlaceholder')}
              isTyping={isTyping('slug')}
              required
              requiredMark={requiredMark}
              hint={t('AdminDashboardMarketsSections.MarketBuilderForm.slugHint')}
            />
            <MockField
              label={t('AdminDashboardMarketsSections.MarketBuilderForm.regionLabel')}
              value={getValue('regionLabel')}
              placeholder={t('AdminDashboardMarketsSections.MarketBuilderForm.regionPlaceholder')}
              isTyping={isTyping('regionLabel')}
              optional
              optionalLabel={optionalLabel}
              hint={t('AdminDashboardMarketsSections.MarketBuilderForm.regionHint')}
            />
          </div>
        </section>

        <section className={`${styles.formSection} ${styles.formSectionDivider}`}>
          <div className={styles.toggleStack}>
            <ToggleCard
              title={t('AdminDashboardMarketsSections.MarketBuilderForm.visibilityTitle')}
              hint={
                visibilityOn
                  ? t('AdminDashboardMarketsSections.MarketBuilderForm.visibilityOn')
                  : t('AdminDashboardMarketsSections.MarketBuilderForm.visibilityOff')
              }
              isOn={visibilityOn}
            />
            <ToggleCard
              title={t('AdminDashboardMarketsSections.MarketBuilderForm.defaultMarketTitle')}
              hint={
                defaultField?.kind === 'toggle'
                  ? defaultOn
                    ? defaultField.hintOn
                    : defaultField.hintOff
                  : t('AdminDashboardMarketsSections.MarketBuilderForm.defaultMarketHint')
              }
              isOn={defaultOn}
            />
          </div>
        </section>
      </div>
    </div>
  );
}

export function MarketBuilderPanelMock({ scrollRef }: { scrollRef: RefObject<HTMLDivElement | null> }) {
  const t = useCardKitCard('akuba', 'admin-markets');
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
        <MarketBuilderForm animation={animation} formFields={formFields} />
      </div>

      <div className={styles.builderFooter}>
        <div className={styles.builderFooterInner}>
          <span className={styles.cancelButton}>{t('AdminDashboardMarketsSections.MarketBuilderPanelMock.cancel')}</span>
          <span className={styles.createButton}>{t('AdminDashboardMarketsSections.MarketBuilderPanelMock.create')}</span>
        </div>
      </div>
    </div>
  );
}
