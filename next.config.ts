import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    cacheComponents: true,
    partialPrefetching: true,
    agentRules: false,
    experimental: {
        agentUpgrade: false,
    },
    async redirects() {
        return [
            {
                source: '/notes',
                destination: '/notes/filter/all',
                permanent: false,
            },
            {
                source: '/notes/filter',
                destination: '/notes/filter/all',
                permanent: false,
            },
        ];
    },
};

export default nextConfig;
