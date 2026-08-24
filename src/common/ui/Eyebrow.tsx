import * as React from 'react';
import { cn } from '@/utils/cn';

export type EyebrowProps = React.ComponentPropsWithoutRef<'p'>;

const Eyebrow = React.forwardRef<HTMLParagraphElement, EyebrowProps>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('m-0 mb-(--space-3) [font-size:var(--fs-sm)] font-medium uppercase tracking-[0.05em] text-(--accent)', className)}
    {...props}
  />
));

Eyebrow.displayName = 'Eyebrow';

export { Eyebrow };
