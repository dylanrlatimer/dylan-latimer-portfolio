'use client';

import { useCardKitCard } from '@/card-kit/i18n/useCardKitCard';
import { OAuthIcon } from '../../../icons/equivox';
import styles from './AuthSignUpCard3D.module.css';

function MockInput({ label, value, muted = false }: { label: string; value: string; muted?: boolean }) {
  return (
    <label className={styles.field} aria-hidden>
      <span className={styles.label}>{label}</span>
      <div className={`${styles.inputMock} ${muted ? styles.inputMuted : ''}`}>{value}</div>
    </label>
  );
}

export function AuthSignUpFormMock() {
  const t = useCardKitCard('equivox', 'auth-sign-up');
  const tosLinks = t.raw('AuthSignUpSections.AuthSignUpFormMock.tosLinks') as string[];

  return (
    <>
      <header className={styles.header}>
        <h3 className={styles.title}>{t('AuthSignUpSections.AuthSignUpFormMock.title')}</h3>
        <p className={styles.subtitle}>{t('AuthSignUpSections.AuthSignUpFormMock.subtitle')}</p>

        <div className={styles.tabs}>
          <button type='button' className={styles.tab}>
            {t('AuthSignUpSections.AuthSignUpFormMock.tabs.logIn')}
          </button>
          <button type='button' className={`${styles.tab} ${styles.tabActive}`}>
            {t('AuthSignUpSections.AuthSignUpFormMock.tabs.signUp')}
          </button>
        </div>
      </header>

      <div className={styles.oauthStack}>
        <button type='button' className={`btn ${styles.btnOAuth}`}>
          <OAuthIcon className={styles.oauthIcon} />
          <span>{t('AuthSignUpSections.AuthSignUpFormMock.oauthButton')}</span>
        </button>

        <div className={styles.divider}>
          <span className={styles.dividerLine} />
          <span className={styles.dividerText}>{t('AuthSignUpSections.AuthSignUpFormMock.divider')}</span>
          <span className={styles.dividerLine} />
        </div>
      </div>

      <div className={styles.form}>
        <MockInput label={t('AuthSignUpSections.AuthSignUpFormMock.fields.email.label')} value={t('AuthSignUpSections.AuthSignUpFormMock.fields.email.value')} muted />
        <MockInput label={t('AuthSignUpSections.AuthSignUpFormMock.fields.username.label')} value={t('AuthSignUpSections.AuthSignUpFormMock.fields.username.value')} />
        <MockInput label={t('AuthSignUpSections.AuthSignUpFormMock.fields.password.label')} value={t('AuthSignUpSections.AuthSignUpFormMock.fields.password.value')} muted />

        <button type='button' className={`btn btnGradient ${styles.submitButton}`}>
          <span className={`btnGradientInner ${styles.submitButtonInner}`}>{t('AuthSignUpSections.AuthSignUpFormMock.submitButton')}</span>
        </button>

        <p className={styles.tosNote}>
          {t('AuthSignUpSections.AuthSignUpFormMock.tosNote')}{' '}
          <span className={styles.tosLink}>{tosLinks[0]}</span>{' '}
          {t('AuthSignUpSections.AuthSignUpFormMock.tosConjunction')}{' '}
          <span className={styles.tosLink}>{tosLinks[1]}</span>.
        </p>
      </div>
    </>
  );
}
