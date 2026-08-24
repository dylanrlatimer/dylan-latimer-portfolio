interface ChevronRightIconProps {
  width?: number;
  height?: number;
  className?: string;
  stroke?: string;
  strokeWidth?: number;
}

export default function ChevronRightIcon({
  width = 16,
  height = 16,
  className,
  stroke = 'currentColor',
  strokeWidth = 2.5,
}: ChevronRightIconProps) {
  return (
    <svg xmlns='http://www.w3.org/2000/svg' width={width} height={height} viewBox='0 0 24 24' fill='none' className={className} aria-hidden>
      <path d='M9 18l6-6-6-6' stroke={stroke} strokeWidth={strokeWidth} strokeLinecap='round' strokeLinejoin='round' />
    </svg>
  );
}
