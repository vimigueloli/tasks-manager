import { Task } from "../modules/Tasks/types";

// Garante que a memória não seja limpa pelo Hot Reload do Next.js/Vite
const globalForStore = globalThis as unknown as {
    memoryStore: Map<string, Task>;
};

export const memoryStore =
    globalForStore.memoryStore ?? new Map<string, Task>();

if (process.env.NODE_ENV !== 'production') {
    globalForStore.memoryStore = memoryStore;
}