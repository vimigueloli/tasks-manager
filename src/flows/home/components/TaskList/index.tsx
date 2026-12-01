import { connection } from "next/server";
import { getTasksDirect } from "@/infra/services/tasks/get-tasks/getTasksDirect";
import { TaskListContent } from "./TaskListContent";

const TaskList = async () => {
    await connection();
    const { tasks } = await getTasksDirect();

    return <TaskListContent tasks={tasks} />
}

export { TaskList }