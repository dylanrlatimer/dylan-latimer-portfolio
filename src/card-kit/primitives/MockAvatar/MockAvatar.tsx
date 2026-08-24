export type MockAvatarProps = {
  userId: string;
  size?: number;
  className?: string;
};

function gradientFromUserId(uuid: string): string {
  const clean = uuid.replace(/-/g, '');

  if (clean.length < 12) {
    return 'linear-gradient(135deg, #9ca3af, #6b7280)';
  }

  const r1 = parseInt(clean.substring(0, 2), 16) % 256;
  const g1 = parseInt(clean.substring(2, 4), 16) % 256;
  const b1 = parseInt(clean.substring(4, 6), 16) % 256;

  const r2 = parseInt(clean.substring(6, 8), 16) % 256;
  const g2 = parseInt(clean.substring(8, 10), 16) % 256;
  const b2 = parseInt(clean.substring(10, 12), 16) % 256;

  const color1 = ensureBrightness([r1, g1, b1]);
  const color2 = ensureBrightness([r2, g2, b2]);

  const angle = parseInt(clean.substring(12, 16) || '0', 16) % 360;

  return `linear-gradient(${angle}deg, rgb(${color1.join(',')}), rgb(${color2.join(',')}))`;
}

function ensureBrightness([r, g, b]: [number, number, number]): [number, number, number] {
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;

  if (brightness < 80) {
    const maxChannel = Math.max(r, g, b);
    const boost = 80 - brightness;

    if (maxChannel === r) return [Math.min(255, r + boost), g, b];
    if (maxChannel === g) return [r, Math.min(255, g + boost), b];
    return [r, g, Math.min(255, b + boost)];
  }

  return [r, g, b];
}

export function MockAvatar({ userId, size = 40, className }: MockAvatarProps) {
  return (
    <div
      style={{ width: size, height: size, borderRadius: '50%', background: gradientFromUserId(userId) }}
      className={className}
      aria-hidden='true'
    />
  );
}
