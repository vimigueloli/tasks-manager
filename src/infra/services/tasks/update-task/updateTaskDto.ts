import type { Task } from "@/server/modules/Tasks/types";

interface updateTaskResponseDto {
    success: boolean;
    task: Task;
}

interface updateTaskRequestDto {
    id: string;
    title: string;
    description: string;
}

export type { updateTaskResponseDto, updateTaskRequestDto };
