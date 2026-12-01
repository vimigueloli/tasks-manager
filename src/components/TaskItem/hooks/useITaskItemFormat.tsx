
import { Timestamp } from "@/server/modules/Tasks/types";
import { TaskItemProps } from "../types"
import { UseTaskItemFormatProps } from "./types";
import { formatExibitionDate } from "@/utils/dateFormatter";

const useTaskItemFormat = ({ createdAt, description, title, onDelete, onEdit }: UseTaskItemFormatProps) => {
    const createdDate = formatExibitionDate(createdAt as Timestamp);
    const titleAreaText = `${title} - ${createdDate}`

    return {
        displayDate: createdDate,
    }
}

export { useTaskItemFormat }