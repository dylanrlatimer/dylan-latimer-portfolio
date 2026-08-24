import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';
import styles from './PageShell.module.css';

const pageShellVariants = cva(styles.shell, {
  variants: {
    variant: {
      home: styles.shellHome,
      equivox: styles.shellEquivox,
      akuba: styles.shellAkuba,
    },
  },
  defaultVariants: {
    variant: 'home',
  },
});

export type PageShellProps = React.ComponentPropsWithoutRef<'div'> & VariantProps<typeof pageShellVariants>;

const PageShell = React.forwardRef<HTMLDivElement, PageShellProps>(({ className, variant, ...props }, ref) => (
  <div ref={ref} data-page-shell data-variant={variant ?? 'home'} className={cn(pageShellVariants({ variant }), className)} {...props} />
));

PageShell.displayName = 'PageShell';

export { PageShell, pageShellVariants };
