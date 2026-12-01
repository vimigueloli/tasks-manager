import { deleteTask } from "@/infra/services/tasks/delete-task"
import { AppRoutes } from "@/routes"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"

const useDeleteDialog = (id: string) => {
    const router = useRouter()

    const onDelete = async () => {
        try {
            await deleteTask({ id })
            toast.success('Tarefa deletada com sucesso')
            router.replace(AppRoutes.Home)
            router.refresh()
        } catch (e) {
            toast.error('Falha ao deletar tarefa')
        }
    }

    const onGoBack = () => {
        router.replace(AppRoutes.Home)
    }

    return { onDelete, onGoBack }
}

export { useDeleteDialog }