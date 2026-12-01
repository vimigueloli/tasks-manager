import { trpcClient } from "@/infra/factory";
import type { getTaskByIdResponseDto } from "./getTaskDto";

const getTask = async ({ id }: { id: string }): Promise<getTaskByIdResponseDto> => {
    const task = await trpcClient.getTaskById.query(id);
    return { task: task ?? null };
};

export { getTask };
