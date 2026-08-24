import type { SVGAttributes } from 'react';

export interface MenuHamburgerIconProps extends Pick<SVGAttributes<SVGSVGElement>, 'className' | 'style'> {
  width?: number;
  height?: number;
}

export default function MenuHamburgerIcon({ width = 24, height = 24, className, style }: MenuHamburgerIconProps) {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      width={width}
      height={height}
      viewBox='0 0 24 24'
      className={className}
      style={style}
      fill='currentColor'
      aria-hidden
      focusable='false'>
      <rect x='0' y='5' width='24' height='2' />
      <rect x='0' y='11' width='24' height='2' />
      <rect x='0' y='17' width='24' height='2' />
    </svg>
  );
}
