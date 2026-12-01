import { trpcClient } from "@/infra/factory";
import type { updateTaskRequestDto, updateTaskResponseDto } from "./updateTaskDto";

const updateTask = async (input: updateTaskRequestDto): Promise<updateTaskResponseDto> => {
    return trpcClient.updateTask.mutate(input);
};

export { updateTask };
