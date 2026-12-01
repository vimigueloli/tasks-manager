import { z } from "zod";

const createTaskSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().optional(),
});

const updateTaskSchema = z.object({
    id: z.string().min(1, "Task ID is required"),
    title: z.string().min(1, "Title is required"),
    description: z.string().optional(),
});

const onlyIdSchema = z.string().min(1, "Task ID is required")

export { createTaskSchema, updateTaskSchema, onlyIdSchema };