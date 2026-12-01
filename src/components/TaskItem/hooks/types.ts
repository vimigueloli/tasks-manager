import { Timestamp } from "@/server/modules/Tasks/types"

interface UseTaskItemFormatProps {
    loading?: boolean;
    createdAt?: Timestamp;
    title?: string;
    description?: string;
    onDelete?: () => void;
    onEdit?: () => void;
}

export type { UseTaskItemFormatProps }