import * as React from 'react';
import { cn } from '@/utils/cn';

export type EquivoxTimelineProseListProps = React.ComponentPropsWithoutRef<'ul'>;

const EquivoxTimelineProseList = React.forwardRef<HTMLUListElement, EquivoxTimelineProseListProps>(({ className, ...props }, ref) => (
  <ul ref={ref} className={cn('m-0 mb-4 grid list-disc gap-2 pl-[1.2rem] leading-normal', className)} {...props} />
));

EquivoxTimelineProseList.displayName = 'EquivoxTimelineProseList';

export { EquivoxTimelineProseList };
