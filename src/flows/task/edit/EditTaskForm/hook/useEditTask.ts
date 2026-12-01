"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { AppRoutes } from "@/routes";
import { updateTask } from "@/infra/services/tasks/update-task";
import {
    createTaskFormSchema,
    type CreateTaskFormValues,
} from "../../../create/CreateTaskForm/hook/scheema";
import type { Task } from "@/server/modules/Tasks/types";
import { formatExibitionDate, formatExibitionHours } from "@/utils/dateFormatter";

const useEditTask = (task: Task) => {
    const router = useRouter();
    const [isSaving, setIsSaving] = useState(false);
    const formatedCreatedDay = formatExibitionDate(task.createdAt)
    const formatedCreatedHour = formatExibitionHours(task.createdAt)

    const displayCreatredMoment = `Criado ${formatedCreatedDay} às ${formatedCreatedHour}`

    const {
        register,
        formState: { errors },
        handleSubmit,
    } = useForm<CreateTaskFormValues>({
        resolver: zodResolver(createTaskFormSchema),
        defaultValues: {
            title: task.title,
            description: task.description ?? "",
        },
    });

    const onSubmit = async (data: CreateTaskFormValues) => {
        setIsSaving(true);

        if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }

        try {
            await updateTask({
                id: task.id,
                title: data.title,
                description: data.description ?? "",
            });
            toast.success("Tarefa atualizada com sucesso");
            router.push(AppRoutes.Home);
        } catch {
            toast.error("Falha ao atualizar tarefa");
        } finally {
            setIsSaving(false);
        }
    };

    return {
        register,
        errors,
        formSubmit: handleSubmit(onSubmit),
        isSaving,
        displayCreatredMoment,
    };
};

export { useEditTask };
