
import { trpcClient } from "@/infra/factory";
import type { deleteTaskRequestDto, deleteTaskResponseDto } from "./deleteTaskDto";

const deleteTask = async ({ id }: deleteTaskRequestDto): Promise<deleteTaskResponseDto> => {
    const response = await trpcClient.deleteTask.mutate(id);
    return response;
};

export { deleteTask };