type Timestamp = `${number}-${number}-${number}T${number}:${number}:${number}.${number}Z`;


interface Task {
    id: string;
    title: string;
    description?: string;
    createdAt: Timestamp;
}

export type { Task, Timestamp };