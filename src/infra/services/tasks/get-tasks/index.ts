import { trpcClient } from "@/infra/factory";
import type { listTasksResponseDto } from "./getTasksDto";

const getTasks = async (): Promise<listTasksResponseDto> => {
    const tasks = await trpcClient.listTasks.query();
    return { tasks };
};

export { getTasks };
