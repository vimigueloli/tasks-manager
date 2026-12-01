import { createTRPCClient, httpBatchLink } from '@trpc/client';
import type { TrpcRouter } from '@/server/appRouter';

const trpcClient = createTRPCClient<TrpcRouter>({
    links: [

        httpBatchLink({
            url: '/api/trpc',
        }),
    ],
});

export { trpcClient };