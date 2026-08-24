import type { Activity } from 'react-activity-calendar';
import type { Year } from '../lib/contributions';

const GITHUB_USERNAME = 'dylanrlatimer';
const CONTRIBUTIONS_API = 'https://github-contributions-api.jogruber.de/v4/';

type FetchContributionsOptions = {
  formatFetchError: (status: number) => string;
};

export async function fetchContributions(year: Year, { formatFetchError }: FetchContributionsOptions): Promise<Activity[]> {
  const response = await fetch(`${CONTRIBUTIONS_API}${GITHUB_USERNAME}?y=${String(year)}`);
  const data = (await response.json()) as { contributions?: Activity[]; error?: string };
  if (!response.ok) {
    throw new Error(data.error ?? formatFetchError(response.status));
  }
  return data.contributions ?? [];
}
