
import { trpcClient } from "@/infra/factory";
import type { createTaskRequestDto, createTaskResponseDto } from "./createTaskDto";

const postTask = async (input: createTaskRequestDto): Promise<createTaskResponseDto> => {
    const task = await trpcClient.createTask.mutate(input);
    return { success: true, id: task.id };
};

export { postTask };
