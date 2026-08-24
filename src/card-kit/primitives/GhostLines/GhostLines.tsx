import type { CSSProperties } from 'react';
import styles from './GhostLines.module.css';

export type GhostLinesProps = {
  widths: string[];
  /** Stagger index offset when multiple ghost stacks animate in sequence. */
  priorGhostLineCount?: number;
  className?: string;
  lineClassName?: string;
  stackStyle?: CSSProperties;
  lineStyle?: CSSProperties;
};

export function GhostLines({
  widths,
  priorGhostLineCount = 0,
  className,
  lineClassName,
  stackStyle,
  lineStyle,
}: GhostLinesProps) {
  const stackClass = [styles.stack, className].filter(Boolean).join(' ');

  return (
    <div className={stackClass} style={stackStyle} aria-hidden>
      {widths.map((w, i) => (
        <div
          key={i}
          className={[styles.line, lineClassName].filter(Boolean).join(' ')}
          style={{ '--target-width': w, '--index': priorGhostLineCount + i + 1, ...lineStyle } as CSSProperties}
        />
      ))}
    </div>
  );
}
