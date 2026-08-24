'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { createPortal } from 'react-dom';
import styles from './ErrorToast.module.css';

interface ErrorToastProps {
  error: unknown;
  duration?: number;
  onClose?: () => void;
}

function extractMessage(error: unknown, fallback: string): string {
  if (typeof error === 'string') return error;
  if (error instanceof Error) return error.message;
  return fallback;
}

export default function ErrorToast({ error, duration = 4000, onClose }: ErrorToastProps) {
  const tCommon = useTranslations('Common');
  const tErrors = useTranslations('Errors');
  const [shouldRender, setShouldRender] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!error) return;

    setShouldRender(true);
    requestAnimationFrame(() => setVisible(true));

    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => {
        setShouldRender(false);
        onClose?.();
      }, 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [error, duration, onClose]);

  if (!shouldRender) return null;

  const toastRoot = document.getElementById('toast-root');
  if (!toastRoot) return null;

  return createPortal(
    <div className={`${styles.toast} ${visible ? styles.visible : ''}`} role='alert'>
      {`${tCommon('errorToastPrefix')} ${extractMessage(error, tErrors('generic'))}`}
    </div>,
    toastRoot,
  );
}
