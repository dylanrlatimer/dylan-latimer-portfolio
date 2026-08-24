import * as React from 'react';
import { cn } from '@/utils/cn';

export type MainColumnProps = React.ComponentPropsWithoutRef<'div'>;

const MainColumn = React.forwardRef<HTMLDivElement, MainColumnProps>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('mx-auto max-w-(--maxw-page) px-(--space-3) sm:px-(--space-4) md:px-(--space-6)', className)} {...props} />
));

MainColumn.displayName = 'MainColumn';

export { MainColumn };
