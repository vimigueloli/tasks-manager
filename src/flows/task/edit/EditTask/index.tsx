import { getTaskDirect } from "@/infra/services/tasks/get-task/getTaskDirect";
import { AppRoutes } from "@/routes";
import { redirect } from "next/navigation";
import { EditTaskForm } from "../EditTaskForm";
import { EditTaskProps } from "./types";

const EditTask = async ({ params }: EditTaskProps) => {
    const { id } = await params;
    const { task } = await getTaskDirect({ id });

    if (!task) {
        redirect(AppRoutes.Home);
    }

    return <EditTaskForm task={task} />
}

export { EditTask }