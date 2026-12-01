import { TaskItem } from "@/components/TaskItem"

const ListShimmer = () => {
    return (<div className='flex flex-col gap-2 w-full'>
        <TaskItem loading />
        <TaskItem loading />
        <TaskItem loading />
        <TaskItem loading />
        <TaskItem loading />
        <TaskItem loading />
        <TaskItem loading />
    </div>)
}

export { ListShimmer }