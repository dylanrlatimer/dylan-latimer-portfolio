import * as React from 'react';
import { cn } from '@/utils/cn';

export type EquivoxTimelineProseParagraphProps = React.ComponentPropsWithoutRef<'p'>;

const EquivoxTimelineProseParagraph = React.forwardRef<HTMLParagraphElement, EquivoxTimelineProseParagraphProps>(({ className, ...props }, ref) => (
  <p ref={ref} className={cn('m-0 mb-4 leading-relaxed', className)} {...props} />
));

EquivoxTimelineProseParagraph.displayName = 'EquivoxTimelineProseParagraph';

export { EquivoxTimelineProseParagraph };
