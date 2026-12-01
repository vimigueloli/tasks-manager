import { trpcRouter } from "@/server/appRouter";
import { createTRPCContext } from "@/server/init";

const createTrpcServerCaller = async () => {
    const context = await createTRPCContext();
    return trpcRouter.createCaller(context);
};

export { createTrpcServerCaller };
