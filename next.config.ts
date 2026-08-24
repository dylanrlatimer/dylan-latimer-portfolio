import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'ehwehmoizbqcvowiwrek.supabase.co', pathname: '/**' }],
  },
};

export default withNextIntl(nextConfig);
