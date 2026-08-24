'use client';

import { type RefObject, useRef } from 'react';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import {
  getAvailabilityOptions,
  getBuilderMeta,
  getFormFields,
  getListingCount,
  getMockProducts,
  IMAGE_GRADIENTS,
} from './mockData';
import { useProductBuilderAnimation } from './useProductBuilderAnimation';
import styles from './SellerDashboardProductsCard3D.module.css';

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

function DollarIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M8 2.5v11M10.8 4.8A2.4 2.4 0 0 0 8 3.8 2.4 2.4 0 0 0 5.2 6c0 1.3 1 2 2.8 2.4 1.8.4 2.8 1.1 2.8 2.4A2.4 2.4 0 0 1 8 13.2 2.4 2.4 0 0 1 5.2 11' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M4.8 2.8h1.8c.4 0 .8.3.9.7l.5 2.1c.1.4 0 .8-.3 1.1l-1 .9c.8 1.6 2.1 2.9 3.7 3.7l.9-1c.3-.3.7-.4 1.1-.3l2.1.5c.4.1.7.5.7.9v1.8c0 .5-.4.9-.9.9-4.5 0-8.1-3.6-8.1-8.1 0-.5.4-.9.9-.9Z' stroke='currentColor' strokeWidth='1.1' strokeLinejoin='round' />
    </svg>
  );
}

function PackageIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M2.8 5.2 8 2.5l5.2 2.7v5.6L8 15.5l-5.2-2.7V5.2Z' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
      <path d='M8 8.2v7.3M2.8 5.2 8 8.2l5.2-3' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
    </svg>
  );
}

function AlertIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M8 3.2 13.2 12H2.8L8 3.2Z' stroke='currentColor' strokeWidth='1.2' strokeLinejoin='round' />
      <path d='M8 7v2.2M8 10.8h.01' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' />
    </svg>
  );
}

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <circle cx='8' cy='8' r='5.5' stroke='currentColor' strokeWidth='1.2' />
      <path d='M8 5.2V8l2.2 1.4' stroke='currentColor' strokeWidth='1.2' strokeLinecap='round' strokeLinejoin='round' />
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
  optionalLabel,
}: {
  label: string;
  value: string;
  placeholder?: string;
  isTyping?: boolean;
  required?: boolean;
  optional?: boolean;
  multiline?: boolean;
  optionalLabel?: string;
}) {
  const showCaret = isTyping && value.length > 0;
  const isEmpty = value.length === 0;

  return (
    <div className={styles.field}>
      <span className={styles.fieldLabel}>
        {label}
        {optional ? <span className={styles.optional}>{optionalLabel}</span> : required ? <span className={styles.required}>*</span> : null}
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
    </div>
  );
}

export function ProductListPanelMock() {
  const t = useCardKitCard('akuba', 'seller-dashboard-products');
  const products = getMockProducts(t);
  const listingCount = getListingCount(t);

  return (
    <aside className={styles.listPanel}>
      <div className={styles.listHeader}>
        <div className={styles.listHeaderTop}>
          <div>
            <h2 className={styles.listTitle}>{t('SellerDashboardProductsSections.ProductListPanelMock.listTitle')}</h2>
            <p className={styles.listCount}>{listingCount}</p>
          </div>
          <span className={styles.addButton}>
            <PlusIcon className={styles.addButtonIcon} />
            {t('SellerDashboardProductsSections.ProductListPanelMock.addButton')}
          </span>
        </div>
        <div className={styles.searchWrap}>
          <SearchIcon className={styles.searchIcon} />
          <span className={styles.searchInput}>{t('SellerDashboardProductsSections.ProductListPanelMock.searchPlaceholder')}</span>
        </div>
      </div>

      <ul className={styles.productList}>
        {products.map((product) => (
          <li key={product.id}>
            <div className={styles.listItem}>
              <div className={styles.listThumb} style={{ background: product.imageGradient }} />
              <div className={styles.listBody}>
                <p className={styles.listItemTitle}>{product.title}</p>
                <p className={styles.listItemCategory}>{product.category}</p>
                <div className={styles.listItemMeta}>
                  <span className={styles.statusDotVisible} />
                  <span>{t('SellerDashboardProductsSections.ProductListPanelMock.visibleStatus')}</span>
                  <span className={styles.metaSep}>·</span>
                  <span>${product.price}</span>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function ProductBuilderForm({
  animation,
  imagesSectionRef,
  availabilityOptions,
  optionalLabel,
}: {
  animation: ReturnType<typeof useProductBuilderAnimation>;
  imagesSectionRef: RefObject<HTMLElement | null>;
  availabilityOptions: ReturnType<typeof getAvailabilityOptions>;
  optionalLabel: string;
}) {
  const t = useCardKitCard('akuba', 'seller-dashboard-products');
  const getValue = (id: string) => {
    const completed = animation.completedValues[id];
    if (typeof completed === 'string') return completed;
    const isTyping = animation.activeFieldId === id && completed === undefined;
    return isTyping ? animation.typedValue : '';
  };

  const isTyping = (id: string) => animation.activeFieldId === id && animation.completedValues[id] === undefined;

  return (
    <div className={`${styles.builderForm} ${animation.formVisible ? styles.builderFormVisible : styles.builderFormHidden}`}>
      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>{t('SellerDashboardProductsSections.ProductBuilderForm.productInfoTitle')}</h3>
        <div className={styles.sectionStack}>
          <MockField
            label={t('SellerDashboardProductsSections.ProductBuilderForm.titleLabel')}
            value={getValue('title')}
            placeholder={t('SellerDashboardProductsSections.ProductBuilderForm.titlePlaceholder')}
            isTyping={isTyping('title')}
            required
          />
          <MockField
            label={t('SellerDashboardProductsSections.ProductBuilderForm.categoryLabel')}
            value={getValue('categoryId')}
            placeholder={t('SellerDashboardProductsSections.ProductBuilderForm.categoryPlaceholder')}
            isTyping={isTyping('categoryId')}
            required
          />
        </div>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>{t('SellerDashboardProductsSections.ProductBuilderForm.pricingTitle')}</h3>
        <div className={styles.sectionStack}>
          <div className={styles.priceModeGrid}>
            <div className={`${styles.priceModeCard} ${styles.priceModeCardActive}`}>
              <div className={`${styles.priceModeIcon} ${styles.priceModeIconActive}`}>
                <DollarIcon className={styles.priceModeSvg} />
              </div>
              <div>
                <p className={styles.priceModeLabel}>{t('SellerDashboardProductsSections.ProductBuilderForm.fixedPriceLabel')}</p>
                <p className={styles.priceModeDesc}>{t('SellerDashboardProductsSections.ProductBuilderForm.fixedPriceDesc')}</p>
              </div>
            </div>
            <div className={styles.priceModeCard}>
              <div className={styles.priceModeIcon}>
                <PhoneIcon className={styles.priceModeSvg} />
              </div>
              <div>
                <p className={styles.priceModeLabelMuted}>{t('SellerDashboardProductsSections.ProductBuilderForm.contactForPriceLabel')}</p>
                <p className={styles.priceModeDesc}>{t('SellerDashboardProductsSections.ProductBuilderForm.contactForPriceDesc')}</p>
              </div>
            </div>
          </div>

          <MockField
            label={t('SellerDashboardProductsSections.ProductBuilderForm.priceLabel')}
            value={getValue('priceAmount')}
            placeholder={t('SellerDashboardProductsSections.ProductBuilderForm.pricePlaceholder')}
            isTyping={isTyping('priceAmount')}
            required
          />
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <h3 className={styles.sectionTitle}>{t('SellerDashboardProductsSections.ProductBuilderForm.detailsTitle')}</h3>
          <p className={styles.sectionHint}>{t('SellerDashboardProductsSections.ProductBuilderForm.detailsHint')}</p>
        </div>
        <div className={styles.sectionStack}>
          <MockField
            label={t('SellerDashboardProductsSections.ProductBuilderForm.descriptionLabel')}
            value={getValue('description')}
            placeholder={t('SellerDashboardProductsSections.ProductBuilderForm.descriptionPlaceholder')}
            isTyping={isTyping('description')}
            optional
            optionalLabel={optionalLabel}
            multiline
          />
          <MockField
            label={t('SellerDashboardProductsSections.ProductBuilderForm.originLabel')}
            value={getValue('originCountryCode')}
            placeholder={t('SellerDashboardProductsSections.ProductBuilderForm.originPlaceholder')}
            isTyping={isTyping('originCountryCode')}
            optional
            optionalLabel={optionalLabel}
          />
          <MockField
            label={t('SellerDashboardProductsSections.ProductBuilderForm.sizeLabel')}
            value={getValue('productSize')}
            placeholder={t('SellerDashboardProductsSections.ProductBuilderForm.sizePlaceholder')}
            isTyping={isTyping('productSize')}
            optional
            optionalLabel={optionalLabel}
          />

          <div>
            <span className={styles.fieldLabel}>{t('SellerDashboardProductsSections.ProductBuilderForm.availabilityLabel')}</span>
            <div className={styles.availabilityGrid}>
              {availabilityOptions.map((option) => {
                const active = animation.availabilityStatus === option.id;
                const Icon = option.id === 'available' ? PackageIcon : option.id === 'low_stock' ? AlertIcon : ClockIcon;

                return (
                  <div key={option.id} className={active ? styles.availabilityCardActive : styles.availabilityCard}>
                    <div className={active ? styles.availabilityIconActive : styles.availabilityIcon}>
                      <Icon className={styles.availabilitySvg} />
                    </div>
                    <div>
                      <p className={active ? styles.availabilityLabel : styles.availabilityLabelMuted}>{option.label}</p>
                      <p className={styles.availabilityDesc}>{option.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.section} ref={imagesSectionRef}>
        <div className={styles.sectionHeading}>
          <h3 className={styles.sectionTitle}>{t('SellerDashboardProductsSections.ProductBuilderForm.imagesTitle')}</h3>
          <p className={styles.sectionHint}>{t('SellerDashboardProductsSections.ProductBuilderForm.imagesHint')}</p>
        </div>

        <div className={styles.imageGrid}>
          {IMAGE_GRADIENTS.map((gradient, index) => {
            const filled = index < animation.imageCount;
            const showPrompt = animation.imageCount === 0 && index === 0;

            return (
              <div
                key={gradient}
                className={`${styles.imageTile} ${filled ? '' : styles.imageTileEmpty} ${showPrompt ? styles.imageTilePrompt : ''}`}
                style={filled ? { background: gradient } : undefined}>
                {filled && index === 0 ? <span className={styles.primaryBadge}>{t('SellerDashboardProductsSections.ProductBuilderForm.primaryBadge')}</span> : null}
                {showPrompt ? (
                  <>
                    <ImagePlusIcon className={styles.imageDropIcon} />
                    <span className={styles.imageDropLabel}>{t('SellerDashboardProductsSections.ProductBuilderForm.imageDropLabel')}</span>
                  </>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.visibilityCard}>
          <div>
            <h3 className={styles.visibilityTitle}>{t('SellerDashboardProductsSections.ProductBuilderForm.visibilityTitle')}</h3>
            <p className={styles.visibilityHint}>
              {animation.visibilityOn
                ? t('SellerDashboardProductsSections.ProductBuilderForm.visibilityOn')
                : t('SellerDashboardProductsSections.ProductBuilderForm.visibilityOff')}
            </p>
          </div>
          <span className={animation.visibilityOn ? styles.toggleOn : styles.toggleOff} aria-hidden>
            <span className={styles.toggleKnob} />
          </span>
        </div>
      </section>
    </div>
  );
}

export function ProductBuilderPanelMock({ scrollRef }: { scrollRef: RefObject<HTMLDivElement | null> }) {
  const t = useCardKitCard('akuba', 'seller-dashboard-products');
  const imagesSectionRef = useRef<HTMLElement>(null);
  const formFields = getFormFields(t);
  const animation = useProductBuilderAnimation(scrollRef, imagesSectionRef, formFields);
  const builderMeta = getBuilderMeta(t);
  const availabilityOptions = getAvailabilityOptions(t);
  const optionalLabel = t('SellerDashboardProductsSections.ProductBuilderForm.optional');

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
        <ProductBuilderForm
          animation={animation}
          imagesSectionRef={imagesSectionRef}
          availabilityOptions={availabilityOptions}
          optionalLabel={optionalLabel}
        />
      </div>

      <div className={styles.builderFooter}>
        <div className={styles.builderFooterInner}>
          <span className={styles.cancelButton}>{t('SellerDashboardProductsSections.ProductBuilderPanelMock.cancel')}</span>
          <span className={styles.createButton}>{t('SellerDashboardProductsSections.ProductBuilderPanelMock.createListing')}</span>
        </div>
      </div>
    </div>
  );
}
