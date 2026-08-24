import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/utils/cn';
import styles from './Button.module.css';

const buttonVariants = cva(
  'box-border m-0 inline-flex cursor-pointer items-center justify-center gap-2 rounded-[length:var(--radius-m)] font-semibold tracking-[-0.01em] no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)',
  {
    variants: {
      variant: {
        primary: styles.primary,
        secondary: styles.secondary,
      },
      size: {
        sm: 'px-4 py-2 text-sm leading-[1.2] max-[768px]:min-h-11 max-[768px]:px-5 max-[768px]:py-3',
        md: 'px-8 py-3 text-base leading-[1.2] max-[768px]:min-h-11 max-[768px]:px-5 max-[768px]:py-3',
        lg: 'px-16 py-4 text-base leading-[1.2] max-[768px]:min-h-11 max-[768px]:px-5 max-[768px]:py-3',
      },
      fullWidth: {
        true: 'w-full',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      fullWidth: false,
    },
  },
);

export type ButtonProps = React.ComponentPropsWithoutRef<'button'> & VariantProps<typeof buttonVariants>;

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, fullWidth, type = 'button', ...props }, ref) => (
  <button ref={ref} type={type} className={cn(buttonVariants({ variant, size, fullWidth }), className)} {...props} />
));
Button.displayName = 'Button';

export { Button, buttonVariants };
