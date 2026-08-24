interface WebIconProps {
  width?: number;
  height?: number;
  className?: string;
}

export default function WebIcon({ width = 24, height = 24, className }: WebIconProps) {
  return (
    <svg xmlns='http://www.w3.org/2000/svg' width={width} height={height} viewBox='0 0 48 48' fill='#ffffff' className={className}>
      <g fill='none' stroke='#ffffff' strokeWidth='3'>
        <path strokeLinejoin='round' d='M3 24a21 21 0 1 0 42 0a21 21 0 1 0-42 0' />
        <path strokeLinejoin='round' d='M15 24a9 21 0 1 1 18 0a9 21 0 1 1-18 0' />
        <path strokeLinecap='round' d='M4.5 31h39m-39-14h39' />
      </g>
    </svg>
  );
}
