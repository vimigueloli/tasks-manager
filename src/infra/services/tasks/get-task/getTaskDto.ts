import type { Task } from "@/server/modules/Tasks/types";

interface getTaskByIdResponseDto {
    task: Task | null;
}

export type { getTaskByIdResponseDto };
