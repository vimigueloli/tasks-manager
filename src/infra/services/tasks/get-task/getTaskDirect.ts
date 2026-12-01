import { createTrpcServerCaller } from "@/infra/factory/server";
import type { getTaskByIdResponseDto } from "./getTaskDto";

const getTaskDirect = async ({ id }: { id: string }): Promise<getTaskByIdResponseDto> => {
    const caller = await createTrpcServerCaller();
    const task = await caller.getTaskById(id);
    return { task: task ?? null };
};

export { getTaskDirect };
