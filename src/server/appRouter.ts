import { router } from "./init";
import { tasksModule } from "./modules/Tasks";

export const trpcRouter = router({
    ...tasksModule
});

export type TrpcRouter = typeof trpcRouter;