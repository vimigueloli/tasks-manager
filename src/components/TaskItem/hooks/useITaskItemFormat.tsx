
import { TaskItemProps } from "../types"
import { UseTaskItemFormatProps } from "./types";
import { formatExibitionDate } from "@/utils/dateFormatter";

const useTaskItemFormat = ({ loading, createdAt, description, title, onDelete, onEdit }: UseTaskItemFormatProps) => {
    if (loading) {
        return { displayDate: "" };
    }

    if (!createdAt) {
        throw new Error("Cannot format a task without createdAt.");
    }

    const createdDate = formatExibitionDate(createdAt);

    return {
        displayDate: createdDate,
    }
}

export { useTaskItemFormat }