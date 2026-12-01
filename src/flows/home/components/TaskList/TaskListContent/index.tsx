'use client'
import { TaskItem } from "@/components/TaskItem"
import { TaskListContentProps } from "./types"
import { useTaskListHook } from "./hooks/useTaskListHook"
import { EmptyList } from "../../EmptyList"

const TaskListContent = ({ tasks }: TaskListContentProps) => {

    const { isEmpty, onDelete, onEdit } = useTaskListHook(tasks)

    if (isEmpty) {
        return <EmptyList />
    }

    return (<div className='flex flex-col gap-2 w-full'>
        {tasks.map((task) => (
            <TaskItem
                key={task.id}
                onDelete={() => onDelete(task.id)}
                onEdit={() => onEdit(task.id)}
                {...task}
            />
        ))}
    </div>)
}

export { TaskListContent }