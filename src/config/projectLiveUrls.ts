export const EQUIVOX_LIVE_URL = process.env.NEXT_PUBLIC_EQUIVOX_LIVE_URL!;
export const AKUBA_LIVE_URL = process.env.NEXT_PUBLIC_AKUBA_LIVE_URL!;

export function liveUrlHostname(url: string): string {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
}
