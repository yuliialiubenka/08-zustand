'use client';

import { useState, type ReactNode } from 'react';
import { isAxiosError } from 'axios';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

interface TanStackProviderProps {
    children: ReactNode;
}

const MAX_RETRIES = 3;

const shouldRetry = (failureCount: number, error: Error) => {
    if (isAxiosError(error) && error.response && error.response.status < 500) {
        return false;
    }

    return failureCount < MAX_RETRIES;
};

export default function TanStackProvider({ children }: TanStackProviderProps) {
    const [queryClient] = useState(
        () =>
            new QueryClient({
                defaultOptions: {
                    queries: {
                        staleTime: 60 * 1000,
                        retry: shouldRetry,
                    },
                },
            }),
    );

    return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
