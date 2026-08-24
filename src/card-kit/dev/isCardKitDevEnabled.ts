export function isCardKitDevEnabled(): boolean {
  return process.env.NODE_ENV === 'development';
}
