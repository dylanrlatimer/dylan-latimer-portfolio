interface RightArrowProps {
  width?: number;
  height?: number;
  className?: string;
}

export default function RightArrow({ width = 24, height = 24, className }: RightArrowProps) {
  return (
    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width={width} height={height} className={className} aria-hidden>
      <path
        fill='currentColor'
        d='M16.707 18.707a1 1 0 0 1-1.414-1.414L19.586 13H2a1 1 0 0 1 0-2h17.586l-4.293-4.293a1 1 0 1 1 1.414-1.414l6 6a1 1 0 0 1 0 1.414l-6 6z'
      />
    </svg>
  );
}
