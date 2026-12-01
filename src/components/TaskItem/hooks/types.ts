import { Timestamp } from "@/server/modules/Tasks/types"

interface UseTaskItemFormatProps {
    createdAt?: Timestamp;
    title?: string;
    description?: string;
    onDelete?: () => void;
    onEdit?: () => void;
}

export type { UseTaskItemFormatProps }