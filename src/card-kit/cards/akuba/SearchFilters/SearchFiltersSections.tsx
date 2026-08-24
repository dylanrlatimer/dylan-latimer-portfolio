'use client';

import { useCardKitCard, type CardKitTranslator } from '@/card-kit/i18n/useCardKitCard';
import {
  getAvailability,
  getCategories,
  getMarkets,
  getOriginOptions,
  getSelectedOrigin,
  getSortOptions,
  PRICE,
  type FilterAvailability,
  type FilterCategory,
  type FilterMarket,
  type FilterOrigin,
  type FilterSortOption,
} from './mockData';
import styles from './SearchFiltersCard3D.module.css';

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 24 24' fill='none' aria-hidden>
      <path d='M18 6 6 18M6 6l12 12' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='m3.5 8.25 3 3 6-6' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function CheckboxMock({ checked }: { checked: boolean }) {
  return <span className={checked ? styles.checkboxChecked : styles.checkbox}>{checked ? <CheckIcon className={styles.checkboxIcon} /> : null}</span>;
}

function CategoryPanel({ t, categories }: { t: CardKitTranslator; categories: FilterCategory[] }) {
  return (
    <section className={styles.panel}>
      <h3 className={styles.sectionTitle}>{t('SearchFiltersSections.CategoryPanel.sectionTitle')}</h3>
      <div className={styles.borderedList}>
        {categories.map((category) => (
          <div key={category.id} className={category.selected ? styles.listRowSelected : styles.listRow}>
            <span className={styles.listRowLabel}>{category.name}</span>
            {category.selected ? <CheckIcon className={styles.listRowCheck} /> : null}
          </div>
        ))}
      </div>
    </section>
  );
}

function PricePanel({ t }: { t: CardKitTranslator }) {
  return (
    <section className={styles.panel}>
      <h3 className={styles.sectionTitle}>{t('SearchFiltersSections.PricePanel.sectionTitle')}</h3>
      <div className={styles.priceRow}>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>{t('SearchFiltersSections.PricePanel.minPriceLabel')}</label>
          <div className={styles.inputMock}>
            <span className={styles.inputPlaceholder}>{t('SearchFiltersSections.PricePanel.minPricePlaceholder')}</span>
          </div>
        </div>
        <div className={styles.fieldGroup}>
          <label className={styles.fieldLabel}>{t('SearchFiltersSections.PricePanel.maxPriceLabel')}</label>
          <div className={styles.inputMock}>
            <span className={styles.inputPlaceholder}>{t('SearchFiltersSections.PricePanel.maxPricePlaceholder')}</span>
          </div>
        </div>
      </div>
      <div className={styles.fieldGroup}>
        <label className={styles.fieldLabel}>{t('SearchFiltersSections.PricePanel.pricingTypeLabel')}</label>
        <div className={styles.checkboxRows}>
          <div className={styles.checkboxRow}>
            <CheckboxMock checked={PRICE.fixedPrice} />
            <span>{t('SearchFiltersSections.PricePanel.fixedPrice')}</span>
          </div>
          <div className={styles.checkboxRow}>
            <CheckboxMock checked={PRICE.contactForPrice} />
            <span>{t('SearchFiltersSections.PricePanel.contactForPrice')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function AvailabilityPanel({ t, availability }: { t: CardKitTranslator; availability: FilterAvailability[] }) {
  return (
    <section className={styles.panel}>
      <h3 className={styles.sectionTitle}>{t('SearchFiltersSections.AvailabilityPanel.sectionTitle')}</h3>
      <div className={styles.checkboxRows}>
        {availability.map((item) => (
          <div key={item.id} className={styles.checkboxRow}>
            <CheckboxMock checked={item.checked} />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function OriginPanel({
  t,
  selectedOrigin,
  originOptions,
}: {
  t: CardKitTranslator;
  selectedOrigin: ReturnType<typeof getSelectedOrigin>;
  originOptions: FilterOrigin[];
}) {
  return (
    <section className={styles.panel}>
      <h3 className={styles.sectionTitle}>{t('SearchFiltersSections.OriginPanel.sectionTitle')}</h3>
      <div className={styles.borderedList}>
        <div className={styles.selectedOrigin}>
          <span className={styles.originSelectedLabel}>
            <span className={styles.flag}>{selectedOrigin.flag}</span>
            <span>{selectedOrigin.name}</span>
          </span>
          <span className={styles.originClear}>
            <CloseIcon className={styles.originClearIcon} />
          </span>
        </div>
        <div className={styles.originSearch}>
          <div className={styles.inputMock}>
            <span className={styles.inputPlaceholder}>{t('SearchFiltersSections.OriginPanel.searchPlaceholder')}</span>
          </div>
        </div>
        <div className={styles.originList}>
          {originOptions.map((country) => (
            <div key={country.code} className={country.selected ? styles.listRowSelected : styles.listRow}>
              <span className={styles.originOptionLabel}>
                <span className={styles.flag}>{country.flag}</span>
                <span>{country.name}</span>
              </span>
              {country.selected ? <CheckIcon className={styles.listRowCheck} /> : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MarketPanel({ t, markets }: { t: CardKitTranslator; markets: FilterMarket[] }) {
  return (
    <section className={styles.panel}>
      <h3 className={styles.sectionTitle}>{t('SearchFiltersSections.MarketPanel.sectionTitle')}</h3>
      <div className={styles.borderedList}>
        {markets.map((market) => (
          <div key={market.id} className={market.selected ? styles.listRowSelected : styles.listRow}>
            <span className={styles.listRowLabel}>{market.name}</span>
            {market.selected ? <CheckIcon className={styles.listRowCheck} /> : null}
          </div>
        ))}
      </div>
    </section>
  );
}

function SortPanel({ t, sortOptions }: { t: CardKitTranslator; sortOptions: FilterSortOption[] }) {
  return (
    <section className={styles.panel}>
      <h3 className={styles.sectionTitle}>{t('SearchFiltersSections.SortPanel.sectionTitle')}</h3>
      <div className={styles.sortPills}>
        {sortOptions.map((option) => (
          <div key={option.id} className={option.selected ? styles.sortPillActive : styles.sortPill}>
            {option.label}
          </div>
        ))}
      </div>
    </section>
  );
}

export function SearchFiltersModalMock() {
  const t = useCardKitCard('akuba', 'search-filters');
  const categories = getCategories(t);
  const availability = getAvailability(t);
  const selectedOrigin = getSelectedOrigin(t);
  const originOptions = getOriginOptions(t);
  const markets = getMarkets(t);
  const sortOptions = getSortOptions(t);

  return (
    <div className={styles.shell} aria-hidden>
      <header className={styles.header}>
        <h2 className={styles.headerTitle}>{t('SearchFiltersSections.SearchFiltersModalMock.headerTitle')}</h2>
        <button type='button' className={styles.closeButton} tabIndex={-1} aria-hidden>
          <CloseIcon className={styles.closeIcon} />
        </button>
      </header>

      <div className={styles.body}>
        <div className={styles.grid}>
          <CategoryPanel t={t} categories={categories} />
          <PricePanel t={t} />
          <AvailabilityPanel t={t} availability={availability} />
          <OriginPanel t={t} selectedOrigin={selectedOrigin} originOptions={originOptions} />
          <MarketPanel t={t} markets={markets} />
          <SortPanel t={t} sortOptions={sortOptions} />
        </div>
      </div>

      <footer className={styles.footer}>
        <span className={styles.footerButtonSecondary}>{t('SearchFiltersSections.SearchFiltersModalMock.footerReset')}</span>
        <span className={styles.footerButtonPrimary}>{t('SearchFiltersSections.SearchFiltersModalMock.footerSave')}</span>
      </footer>
    </div>
  );
}
