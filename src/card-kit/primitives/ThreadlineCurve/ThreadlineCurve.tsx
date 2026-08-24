export function ThreadlineCurve() {
  const curveWidth = 43;
  const curveHeight = 20;

  const startX = -12;
  const startY = 24;

  const endX = startX - curveWidth;
  const endY = startY - curveHeight;

  const cp1X = startX - 21;
  const cp1Y = startY;

  const cp2X = endX;
  const cp2Y = endY + 22;

  const pathD = `M ${startX} ${startY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${endX} ${endY}`;

  return (
    <svg className='pointer-events-none absolute inset-0 z-0 size-full overflow-visible' viewBox='0 0 48 48' aria-hidden>
      <path d={pathD} stroke='#2a2a2c' strokeWidth='6' fill='none' />
    </svg>
  );
}
