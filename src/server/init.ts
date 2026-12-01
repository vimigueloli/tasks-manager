import { initTRPC } from '@trpc/server';
import { memoryStore } from './store';

// O context é criado a cada requisição, mas sempre aponta para a MESMA memoryStore
const createTRPCContext = async () => {
    return {
        store: memoryStore,
    };
};

type TRPCContext = Awaited<ReturnType<typeof createTRPCContext>>;

const t = initTRPC.context<TRPCContext>().create();
const router = t.router;
const publicProcedure = t.procedure;

export { createTRPCContext, router, publicProcedure };