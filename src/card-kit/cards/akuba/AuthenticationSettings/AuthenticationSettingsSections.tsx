'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { getSettingsCopy } from './mockData';
import styles from './AuthenticationSettingsCard3D.module.css';

function CameraIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M2.5 5.2h2.1l.8-1.4h4.2l.8 1.4h2.1v7.3H2.5V5.2Z' stroke='currentColor' strokeWidth='1.1' strokeLinejoin='round' />
      <circle cx='8' cy='8.6' r='2' stroke='currentColor' strokeWidth='1.1' />
    </svg>
  );
}

function LogOutIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox='0 0 16 16' fill='none' aria-hidden>
      <path d='M6 2.8H4.3A1.3 1.3 0 0 0 3 4.1v7.8a1.3 1.3 0 0 0 1.3 1.3H6M10.5 11.2 13.5 8.2 10.5 5.2M13.5 8.2H6.2' stroke='currentColor' strokeWidth='1.1' strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}

export function AuthenticationSettingsMock() {
  const t = useCardKitCard('akuba', 'auth-settings');
  const settingsCopy = getSettingsCopy(t);
  const { profile, avatar, password, session } = settingsCopy;

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <h2 className={styles.pageTitle}>{settingsCopy.pageTitle}</h2>
        <p className={styles.pageDescription}>{settingsCopy.pageDescription}</p>
      </header>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>{profile.title}</h3>
          <p className={styles.cardDescription}>{profile.description}</p>
        </div>
        <div className={styles.cardBody}>
          <div className={styles.field}>
            <span className={styles.fieldLabel}>
              {t('AuthenticationSettingsSections.AuthenticationSettingsMock.emailLabel')}
              <span className={styles.readOnly}>{profile.readOnly}</span>
            </span>
            <div className={styles.inputReadOnly}>{profile.email}</div>
            <span className={styles.fieldHint}>{profile.emailHint}</span>
          </div>
          <div className={styles.field}>
            <span className={styles.fieldLabel}>{t('AuthenticationSettingsSections.AuthenticationSettingsMock.displayNameLabel')}</span>
            <div className={styles.input}>{profile.displayName}</div>
          </div>
          <div className={styles.cardFooter}>
            <span className={styles.primaryButton}>{profile.saveChanges}</span>
          </div>
        </div>
      </section>

      <section className={styles.card}>
        <div className={styles.cardHeader}>
          <h3 className={styles.cardTitle}>{avatar.title}</h3>
          <p className={styles.cardDescription}>{avatar.description}</p>
        </div>
        <div className={styles.cardBody}>
          <div className={styles.avatarRow}>
            <div className={styles.avatarWrap}>
              <div className={styles.avatarCircle} style={{ background: avatar.gradient }} />
              <span className={styles.cameraButton}>
                <CameraIcon className={styles.cameraIcon} />
              </span>
            </div>
            <div className={styles.avatarActions}>
              <span className={styles.fieldHint}>{avatar.fileRequirements}</span>
              <span className={styles.fieldHint}>{avatar.providerNote}</span>
              <div className={styles.avatarButtons}>
                <span className={styles.secondaryButton}>{avatar.uploadPhoto}</span>
                <span className={styles.ghostButton}>{avatar.remove}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.rowCard}>
        <div className={styles.rowCopy}>
          <h3 className={styles.cardTitle}>{password.title}</h3>
          <p className={styles.cardDescription}>{password.description}</p>
        </div>
        <span className={styles.secondaryButton}>{password.changePassword}</span>
      </section>

      <section className={styles.rowCard}>
        <div className={styles.rowCopy}>
          <h3 className={styles.cardTitle}>{session.title}</h3>
          <p className={styles.cardDescription}>{session.description}</p>
        </div>
        <span className={styles.destructiveButton}>
          <LogOutIcon className={styles.destructiveIcon} />
          {session.signOut}
        </span>
      </section>
    </div>
  );
}
