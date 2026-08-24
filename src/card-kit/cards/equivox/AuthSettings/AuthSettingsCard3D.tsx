'use client';

import type { Card3DProps } from '../../../core/contract';
import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { EquivoxShell3D } from '../../../projects/shells';
import { config } from './config';
import styles from './AuthSettingsCard3D.module.css';

export default function AuthSettingsCard3D({ animateIn = true, borderUnlocked = false }: Card3DProps) {
  const t = useCardKitCard('equivox', 'auth-settings');
  const nav = t.raw('AuthSettingsCard3D.nav') as string[];
  const accountSettings = {
    title: t('AuthSettingsCard3D.accountSettings.title'),
    subtitle: t('AuthSettingsCard3D.accountSettings.subtitle'),
    usernameLabel: t('AuthSettingsCard3D.accountSettings.fields.username.label'),
    usernameValue: t('AuthSettingsCard3D.accountSettings.fields.username.value'),
    usernameUpdateButton: t('AuthSettingsCard3D.accountSettings.fields.username.updateButton'),
    emailLabel: t('AuthSettingsCard3D.accountSettings.fields.email.label'),
    emailValue: t('AuthSettingsCard3D.accountSettings.fields.email.value'),
    signOutButton: t('AuthSettingsCard3D.accountSettings.signOutButton'),
    dangerZoneTitle: t('AuthSettingsCard3D.accountSettings.dangerZone.title'),
    deleteAccountTitle: t('AuthSettingsCard3D.accountSettings.dangerZone.deleteAccount.title'),
    deleteAccountDescription: t('AuthSettingsCard3D.accountSettings.dangerZone.deleteAccount.description'),
    deleteAccountButton: t('AuthSettingsCard3D.accountSettings.dangerZone.deleteAccount.button'),
  };

  return (
    <EquivoxShell3D {...config} animateIn={animateIn} borderUnlocked={borderUnlocked}>
      <div className={styles.surface}>
        <div className={styles.layout}>
          <aside className={styles.sidebar}>
            <div className={`${styles.sidebarCard} card`} aria-hidden>
              <h3 className={styles.sidebarTitle}>{t('AuthSettingsCard3D.sidebarTitle')}</h3>
              <ul className={styles.navList}>
                {nav.map((item) => (
                  <li key={item}>
                    <button type='button' className={item === nav[0] ? styles.navItemActive : styles.navItem}>
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <section className={styles.content}>
            <div className={`${styles.settingsCard} card`} aria-hidden>
              <header className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>{accountSettings.title}</h3>
                <p className={styles.cardSubtitle}>{accountSettings.subtitle}</p>
              </header>

              <div className={styles.fieldsSection}>
                <div className={styles.field}>
                  <label className={styles.label}>{accountSettings.usernameLabel}</label>
                  <div className={styles.inputGroup}>
                    <div className={styles.input}>{accountSettings.usernameValue}</div>
                    <button type='button' className={`btn btnGradient ${styles.updateButton}`}>
                      <span className={`btnGradientInner ${styles.updateButtonInner}`}>{accountSettings.usernameUpdateButton}</span>
                    </button>
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>{accountSettings.emailLabel}</label>
                  <div className={styles.inputDisabled}>{accountSettings.emailValue}</div>
                </div>
              </div>

              <div className={styles.actionsSection}>
                <button type='button' className={styles.signOutButton}>
                  {accountSettings.signOutButton}
                </button>
              </div>

              <div className={styles.dangerSection}>
                <h4 className={styles.dangerSectionTitle}>{accountSettings.dangerZoneTitle}</h4>
                <div className={styles.dangerItem}>
                  <div className={styles.dangerCopy}>
                    <h5 className={styles.dangerTitle}>{accountSettings.deleteAccountTitle}</h5>
                    <p className={styles.dangerDescription}>{accountSettings.deleteAccountDescription}</p>
                  </div>
                  <button type='button' className={styles.dangerButton}>
                    {accountSettings.deleteAccountButton}
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </EquivoxShell3D>
  );
}
