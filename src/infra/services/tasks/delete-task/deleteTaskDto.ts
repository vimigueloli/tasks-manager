interface deleteTaskResponseDto {
    success: boolean;
    id: string;
}

interface deleteTaskRequestDto {
    id: string;
}

export type { deleteTaskResponseDto, deleteTaskRequestDto };