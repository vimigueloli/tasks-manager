import { AppRoutes } from "@/routes";
import { Task } from "@/server/modules/Tasks/types";
import { redirect } from "next/navigation";

const useTaskListHook = (tasks: Task[]) => {

    const isEmpty = tasks.length === 0
    const onDelete = (id: string) => {
        redirect(AppRoutes.DeleteTask.replace(':id', id))
    }
    const onEdit = (id: string) => {
        redirect(AppRoutes.EditTask.replace(':id', id))
    }

    return {
        tasks,
        isEmpty,
        onDelete,
        onEdit
    }
}

export { useTaskListHook }