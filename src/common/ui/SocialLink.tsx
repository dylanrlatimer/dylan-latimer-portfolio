import * as React from 'react';
import { cn } from '@/utils/cn';

export type SocialLinkProps = Omit<React.ComponentPropsWithoutRef<'a'>, 'children'> & {
  icon: React.ReactNode;
  children: React.ReactNode;
};

const SocialLink = React.forwardRef<HTMLAnchorElement, SocialLinkProps>(
  ({ className, icon, children, target = '_blank', rel = 'noopener noreferrer', ...props }, ref) => (
    <a
      ref={ref}
      target={target}
      rel={rel}
      className={cn(
        'inline-flex items-center gap-(--space-2) border-0 bg-transparent p-0 [font-size:var(--fs-sm)] font-medium no-underline transition-colors duration-200',
        'text-(--muted) hover:text-(--accent)',
        className,
      )}
      {...props}>
      <span className='block shrink-0 -translate-y-0.25 [&_svg]:block'>{icon}</span>
      {children}
    </a>
  ),
);

SocialLink.displayName = 'SocialLink';

export { SocialLink };
