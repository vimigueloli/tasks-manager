import { fetchRequestHandler } from '@trpc/server/adapters/fetch';
import { trpcRouter } from '@/server/appRouter';
import { createTRPCContext } from '@/server/init';

const handler = (req: Request) =>
    fetchRequestHandler({
        endpoint: '/api/trpc',
        req,
        router: trpcRouter,
        createContext: createTRPCContext,
    });

export { handler as GET, handler as POST };
