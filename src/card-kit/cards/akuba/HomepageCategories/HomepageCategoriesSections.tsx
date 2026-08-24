'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { CATEGORIES_PAGINATION, getCategoriesPageTitle, getMockCategories, type MockCategory } from './mockData';
import styles from './HomepageCategoriesCard3D.module.css';

function ChevronRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M6 4l4 4-4 4' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M3.5 8h9M9 4.5 12.5 8 9 11.5' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function ChevronLeftIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M10 4 6 8l4 4' stroke='currentColor' strokeWidth='1.75' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

function PaginationMock() {
  const { currentPage, totalPages } = CATEGORIES_PAGINATION;
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav className={styles.pagination} aria-hidden>
      <span className={styles.paginationButton}>
        <ChevronLeftIcon className={styles.paginationIcon} />
      </span>

      {pages.map((page) => (
        <span key={page} className={page === currentPage ? styles.paginationPageActive : styles.paginationPage}>
          {page}
        </span>
      ))}

      <span className={styles.paginationButton}>
        <ChevronRightIcon className={styles.paginationIcon} />
      </span>
    </nav>
  );
}

function CategoryBreadcrumbMock() {
  const t = useCardKitCard('akuba', 'homepage-categories');

  return (
    <nav className={styles.breadcrumb} aria-hidden>
      <span className={styles.breadcrumbMuted}>{t('HomepageCategoriesSections.CategoryBreadcrumbMock.home')}</span>
      <ChevronRightIcon className={styles.breadcrumbChevron} />
      <span className={styles.breadcrumbCurrent}>{t('HomepageCategoriesSections.CategoryBreadcrumbMock.current')}</span>
    </nav>
  );
}

function MockCategoryCard({ category }: { category: MockCategory }) {
  return (
    <article className={styles.categoryCard}>
      <div className={styles.categoryMedia}>
        <div className={styles.categoryImage} style={{ background: category.imageGradient }} />
        <div className={styles.categoryOverlay} />
        <div className={styles.categoryContent}>
          <h3 className={styles.categoryTitle}>{category.name}</h3>
          <div className={styles.categoryFooter}>
            <p className={styles.categoryDescription}>{category.description}</p>
            <span className={styles.categoryArrow}>
              <ArrowRightIcon className={styles.categoryArrowIcon} />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function CategoriesPageMock() {
  const t = useCardKitCard('akuba', 'homepage-categories');
  const pageTitle = getCategoriesPageTitle(t);
  const categories = getMockCategories(t);

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <CategoryBreadcrumbMock />
        <h1 className={styles.pageTitle}>{pageTitle}</h1>
      </header>

      <div className={styles.grid}>
        {categories.map((category) => (
          <MockCategoryCard key={category.id} category={category} />
        ))}
      </div>

      <PaginationMock />
    </div>
  );
}
