type IconProps = {
  width?: number;
  height?: number;
  className?: string;
};

export function MsftLogoIcon({ width = 24, height = 24, className }: IconProps) {
  return (
    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 23 23' width={width} height={height} className={className} aria-hidden>
      <rect x='0' y='0' width='11' height='11' fill='#F25022' />
      <rect x='12' y='0' width='11' height='11' fill='#7FBA00' />
      <rect x='0' y='12' width='11' height='11' fill='#00A4EF' />
      <rect x='12' y='12' width='11' height='11' fill='#FFB900' />
    </svg>
  );
}
