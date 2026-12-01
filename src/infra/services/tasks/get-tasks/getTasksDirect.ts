import { createTrpcServerCaller } from "@/infra/factory/server";
import type { listTasksResponseDto } from "./getTasksDto";

const getTasksDirect = async (): Promise<listTasksResponseDto> => {
    const caller = await createTrpcServerCaller();
    const tasks = await caller.listTasks();
    return { tasks };
};

export { getTasksDirect };
