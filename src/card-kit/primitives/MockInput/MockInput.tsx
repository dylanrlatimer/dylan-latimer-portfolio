import styles from './MockInput.module.css';

export type MockInputProps = {
  label: string;
  value: string;
  muted?: boolean;
};

export function MockInput({ label, value, muted = false }: MockInputProps) {
  return (
    <label className={styles.field} aria-hidden>
      <span className={styles.label}>{label}</span>
      <div className={`${styles.inputMock} ${muted ? styles.inputMuted : ''}`}>{value}</div>
    </label>
  );
}
