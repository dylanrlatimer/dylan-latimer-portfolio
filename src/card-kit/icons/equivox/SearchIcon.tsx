type IconProps = {
  width?: number;
  height?: number;
  className?: string;
};

export function SearchIcon({ width = 18, height = 18, className }: IconProps) {
  return (
    <svg width={width} height={height} viewBox='0 0 47 47' xmlns='http://www.w3.org/2000/svg' className={className} fill='none' aria-hidden>
      <rect x='25.4558' y='23.3345' width='19' height='3' rx='1.5' transform='rotate(45 25.4558 23.3345)' fill='currentColor' stroke='currentColor' />
      <circle cx='16.9706' cy='16.9706' r='10.5' transform='rotate(45 16.9706 16.9706)' stroke='currentColor' strokeWidth='3' />
    </svg>
  );
}
