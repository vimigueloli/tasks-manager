import { EditTaskFlow } from "@/flows/task/edit";

interface EditTaskPageProps {
    params: Promise<{ id: string }>;
}

export default function EditTaskPage({ params }: EditTaskPageProps) {
    return <EditTaskFlow params={params} />;
}