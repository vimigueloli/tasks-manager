import { zodResolver } from "@hookform/resolvers/zod";
import { createTaskFormSchema, type CreateTaskFormValues } from "./scheema";
import { useForm } from "react-hook-form";
import { postTask } from "@/infra/services/tasks/post-task";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { AppRoutes } from "@/routes";
import { useState } from "react";

const useCreateNewTask = () => {
    const router = useRouter()
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const {
        register,
        formState: { errors },
        handleSubmit,
        reset,
    } = useForm<CreateTaskFormValues>({
        resolver: zodResolver(createTaskFormSchema),
        defaultValues: {
            title: "",
            description: "",
        },
    });

    const onSubmit = async (data: CreateTaskFormValues) => {
        setIsLoading(true)

        if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }

        try {
            await postTask({
                title: data.title,
                description: data.description ?? "",
            })
            reset({ title: "", description: "" })
            toast.success('Tarefa cadastrada com sucesso')
            setIsLoading(false)
            router.push(AppRoutes.Home)
        } catch (error) {
            setIsLoading(false)
            toast.error('Falha ao cadastrar tarefa')
        }
    }

    return { register, errors, formSubmit: handleSubmit(onSubmit), isLoading };
}

export { useCreateNewTask }