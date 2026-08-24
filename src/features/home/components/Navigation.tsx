'use client';

import { createPortal } from 'react-dom';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/i18n/navigation';
import { MenuHamburgerIcon } from '@/common/icons';
import { useScrollToSection } from '@/features/home/hooks/useScrollToSection';
import { useActiveSection, type HomeSectionId } from '@/features/home/hooks/useActiveSection';
import { useMobileMenu } from '@/features/home/hooks/useMobileMenu';
import s from './Navigation.module.css';

type NavItemKey = 'home' | 'stack' | 'projects' | 'contact';

type NavItem =
  | { kind: 'section'; id: HomeSectionId; key: NavItemKey; opts?: ScrollIntoViewOptions }
  | { kind: 'route'; id: HomeSectionId; key: 'projects'; href: string };

const NAV_ITEMS: NavItem[] = [
  { kind: 'section', id: 'hero', key: 'home' },
  { kind: 'section', id: 'hero-stack', key: 'stack', opts: { block: 'center' } },
  { kind: 'route', id: 'projects', key: 'projects', href: '/projects' },
  { kind: 'section', id: 'contact', key: 'contact' },
];

export default function Navigation() {
  const t = useTranslations('Navigation');
  const pathname = usePathname();
  const scrollToSection = useScrollToSection();
  const { active: activeSection, navigateTo } = useActiveSection(pathname);
  const { open: menuOpen, setOpen: setMenuOpen, mounted } = useMobileMenu();

  function onSectionClick(e: React.MouseEvent, id: HomeSectionId, opts?: ScrollIntoViewOptions) {
    e.preventDefault();
    navigateTo(id);
    scrollToSection(id, opts);
    setMenuOpen(false);
  }

  return (
    <nav className={s.nav} aria-label={t('ariaLabel')}>
      {mounted && menuOpen
        ? createPortal(
            <button type='button' className={s.nav__backdrop} onClick={() => setMenuOpen(false)} aria-label={t('closeMenu')} />,
            document.body,
          )
        : null}

      <div className={s.nav__inner}>
        {/* Logo */}
        <a href='#hero' className={s.nav__logo} onClick={(e) => onSectionClick(e, 'hero')} aria-label={t('logoAriaLabel')}>
          <Image src='/images/logo.png' width={32} height={32} className={s.nav__logoMark} alt='' aria-hidden />
          <span className={s.nav__logoText}>Dylan Latimer</span>
        </a>

        {/* Desktop links */}
        <div className={s.nav__links}>
          {NAV_ITEMS.map((item) =>
            item.kind === 'route' ? (
              <Link
                key={item.id}
                href={item.href}
                className={`${s.nav__link} ${activeSection === item.id ? s.nav__link_active : ''}`}
                onClick={() => navigateTo(item.id)}
                aria-label={t(`items.${item.key}.ariaLabel`)}
                aria-current={activeSection === item.id ? 'page' : undefined}>
                {t(`items.${item.key}.label`)}
              </Link>
            ) : (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`${s.nav__link} ${activeSection === item.id ? s.nav__link_active : ''}`}
                onClick={(e) => onSectionClick(e, item.id, item.opts)}
                aria-label={t(`items.${item.key}.ariaLabel`)}
                aria-current={activeSection === item.id ? 'location' : undefined}>
                {t(`items.${item.key}.label`)}
              </a>
            ),
          )}
        </div>

        {/* Available indicator */}
        <div className={s.nav__status} aria-hidden>
          <span className={s.nav__statusDot} />
          <span className={s.nav__statusText}>{t('available')}</span>
        </div>

        {/* Mobile hamburger */}
        <button
          type='button'
          className={s.nav__menuButton}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? t('closeMenu') : t('openMenu')}
          aria-expanded={menuOpen}
          aria-controls='mobile-menu'>
          {menuOpen ? (
            <span className={s.nav__closeIcon} aria-hidden>
              ×
            </span>
          ) : (
            <MenuHamburgerIcon className={s.nav__menuIcon} width={24} height={24} />
          )}
        </button>
      </div>

      {/* Mobile dropdown */}
      <div
        id='mobile-menu'
        className={`${s.nav__mobileDropdown} ${menuOpen ? s.nav__mobileDropdown_open : ''}`}
        aria-hidden={!menuOpen}
        inert={!menuOpen || undefined}>
        <ul className={s.nav__mobileList}>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              {item.kind === 'route' ? (
                <Link
                  href={item.href}
                  className={`${s.nav__mobileLink} ${activeSection === item.id ? s.nav__mobileLink_active : ''}`}
                  onClick={() => {
                    navigateTo(item.id);
                    setMenuOpen(false);
                  }}
                  aria-label={t(`items.${item.key}.ariaLabel`)}
                  aria-current={activeSection === item.id ? 'page' : undefined}>
                  {t(`items.${item.key}.label`)}
                </Link>
              ) : (
                <a
                  href={`#${item.id}`}
                  className={`${s.nav__mobileLink} ${activeSection === item.id ? s.nav__mobileLink_active : ''}`}
                  onClick={(e) => onSectionClick(e, item.id, item.opts)}
                  aria-label={t(`items.${item.key}.ariaLabel`)}
                  aria-current={activeSection === item.id ? 'location' : undefined}>
                  {t(`items.${item.key}.label`)}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
