interface createTaskResponseDto {
    success: boolean;
    id: string;
}

interface createTaskRequestDto {
    title: string;
    description: string;
}

export type { createTaskResponseDto, createTaskRequestDto };
