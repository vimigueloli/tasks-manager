"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { AppRoutes } from "@/routes";
import { getTask } from "@/infra/services/tasks/get-task";
import { updateTask } from "@/infra/services/tasks/update-task";
import {
    createTaskFormSchema,
    type CreateTaskFormValues,
} from "../../../create/CreateTaskForm/hook/scheema";

const useEditTask = () => {
    const { id } = useParams<{ id: string }>();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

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

    useEffect(() => {
        let isCurrent = true;

        const loadTask = async () => {
            setIsLoading(true);

            try {
                const { task } = await getTask({ id });
                if (!isCurrent) return;

                if (!task) {
                    toast.error("Tarefa não encontrada");
                    router.replace(AppRoutes.Home);
                    return;
                }

                reset({
                    title: task.title,
                    description: task.description ?? "",
                });
                setIsLoading(false);
            } catch {
                if (!isCurrent) return;
                toast.error("Falha ao carregar tarefa");
                router.replace(AppRoutes.Home);
            }
        };

        void loadTask();
        return () => {
            isCurrent = false;
        };
    }, [id, reset, router]);

    const onSubmit = async (data: CreateTaskFormValues) => {
        setIsSaving(true);

        if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }

        try {
            await updateTask({
                id,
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
        isLoading,
        isSaving,
    };
};

export { useEditTask };
