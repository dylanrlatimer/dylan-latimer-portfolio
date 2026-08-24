import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';
import styles from './TopPageSpotlight.module.css';

const topPageSpotlightVariants = cva(styles.root, {
  variants: {
    variant: {
      primary: styles.variantPrimary,
      equivox: styles.variantEquivox,
      akuba: styles.variantAkuba,
    },
  },
  defaultVariants: {
    variant: 'primary',
  },
});

export type TopPageSpotlightProps = React.ComponentPropsWithoutRef<'div'> & VariantProps<typeof topPageSpotlightVariants>;

const TopPageSpotlight = React.forwardRef<HTMLDivElement, TopPageSpotlightProps>(({ className, variant, ...props }, ref) => (
  <div ref={ref} className={cn(topPageSpotlightVariants({ variant }), className)} {...props} aria-hidden={true}>
    <div className={styles.glow} />
    <div className={styles.gridReveal} />
  </div>
));

TopPageSpotlight.displayName = 'TopPageSpotlight';

export { TopPageSpotlight, topPageSpotlightVariants };
