import { createNowTimestamp } from "@/utils/dateFormatter";
import { publicProcedure } from "../../init";
import { createTaskSchema, onlyIdSchema, updateTaskSchema } from "./schemas";
import { Task } from "./types";
import { v4 as uuid } from 'uuid';

const listTasks = publicProcedure.query(async ({ ctx }) => {
    const tasks = Array.from(ctx.store.values());
    return tasks;
});

const getTaskById = publicProcedure.input(onlyIdSchema).query(async (opts) => {
    const { input, ctx } = opts;
    const task = ctx.store.get(input);
    return task;
})

const createTask = publicProcedure.input(createTaskSchema).mutation(async (opts) => {
    const { input, ctx } = opts;
    const newTask: Task = {
        id: uuid(),
        createdAt: createNowTimestamp(),
        ...input
    };
    ctx.store.set(newTask.id, newTask);
    return newTask;
})

const updateTask = publicProcedure.input(updateTaskSchema).mutation(async (opts) => {
    const { input, ctx } = opts;
    const existingTask = ctx.store.get(input.id);
    if (!existingTask) {
        throw new Error(`Task with ID ${input.id} not found.`);
    }
    const updatedTask: Task = {
        ...existingTask,
        ...input,
    };
    ctx.store.set(updatedTask.id, updatedTask);
    return {
        success: true,
        task: updatedTask
    }
})
const deleteTask = publicProcedure.input(onlyIdSchema).mutation(async (opts) => {
    const { input, ctx } = opts;
    ctx.store.delete(input);
    return { success: true, id: input };
})

const tasksModule = {
    listTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};

export { tasksModule };

