import type { SVGAttributes } from 'react';

export interface ExternalLinkIconProps extends Pick<SVGAttributes<SVGSVGElement>, 'className' | 'style'> {
  width?: number;
  height?: number;
}

export default function ExternalLinkIcon({ width = 16, height = 16, className, style }: ExternalLinkIconProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      viewBox='0 0 666 680'
      fill='none'
      className={className}
      style={style}
      aria-hidden
      focusable='false'>
      <path
        fill='currentColor'
        d='M501 107L167 443l70 71l335-335l62 61c17 17 32 12 32-14V45c0-16-14-31-31-31H454c-26 0-32 15-15 32zm37 465V345h76v253c0 45-37 82-82 82H82c-45 0-82-37-82-82V147c0-45 37-82 82-81h277v76H108c-16 0-31 15-31 31v399c0 16 15 31 31 31h399c16 0 31-15 31-31z'
      />
    </svg>
  );
}
