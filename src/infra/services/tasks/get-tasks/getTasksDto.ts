import type { Task } from "@/server/modules/Tasks/types";

interface listTasksResponseDto {
    tasks: Task[]
}

export type { listTasksResponseDto };
