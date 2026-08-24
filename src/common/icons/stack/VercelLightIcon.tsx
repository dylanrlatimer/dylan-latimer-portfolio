interface VercelLightIconProps {
  width?: number;
  height?: number;
  className?: string;
}

export default function VercelLightIcon({ width = 24, height = 24, className }: VercelLightIconProps) {
  return (
    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 86' width={width} height={height} className={className}>
      <path d='m50 0 50 85.887H0Zm0 0' stroke='none' fillRule='nonzero' fill='currentColor' fillOpacity='1' />
    </svg>
  );
}
