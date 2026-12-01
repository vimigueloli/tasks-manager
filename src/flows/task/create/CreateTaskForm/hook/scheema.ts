import { z } from "zod";

const createTaskFormSchema = z.object({
    title: z.string().trim().min(1, "O título é obrigatório"),
    description: z.string().optional(),
});

type CreateTaskFormValues = z.infer<typeof createTaskFormSchema>;

export { createTaskFormSchema };
export type { CreateTaskFormValues };