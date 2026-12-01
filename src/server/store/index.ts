import { Task } from "../modules/Tasks/types";

// Share the store across Next.js bundles in the same Node.js process.
const globalForStore = globalThis as unknown as {
    memoryStore: Map<string, Task>;
};

export const memoryStore =
    globalForStore.memoryStore ?? new Map<string, Task>();

globalForStore.memoryStore = memoryStore;