import { createHTTPServer } from '@trpc/server/adapters/standalone';
import { createTRPCContext } from './init';
import { trpcRouter } from './appRouter';

const server = createHTTPServer({
    router: trpcRouter,
    createContext: createTRPCContext,
});

server.listen(3000);