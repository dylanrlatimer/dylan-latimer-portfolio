interface MoneyIconProps {
  width?: number;
  height?: number;
  className?: string;
}

export default function MoneyIcon({ width = 24, height = 24, className }: MoneyIconProps) {
  return (
    <svg xmlns='http://www.w3.org/2000/svg' width={width} height={height} viewBox='0 0 48 48' className={className}>
      <path
        fill='#ffffff'
        fillRule='evenodd'
        d='M26 8a2 2 0 1 0-4 0v2a8 8 0 1 0 0 16v8a4.002 4.002 0 0 1-3.773-2.666a2 2 0 0 0-3.771 1.332A8.003 8.003 0 0 0 22 38v2a2 2 0 1 0 4 0v-2a8 8 0 1 0 0-16v-8a4.002 4.002 0 0 1 3.773 2.666a2 2 0 0 0 3.771-1.332A8.003 8.003 0 0 0 26 10V8Zm-4 6a4 4 0 0 0 0 8v-8Zm4 12v8a4 4 0 0 0 0-8Z'
        clipRule='evenodd'
      />
    </svg>
  );
}
