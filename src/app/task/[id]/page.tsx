import { EditTaskFlow } from "@/flows/task/edit";

interface EditTaskPageProps {
    params: Promise<{ id: string }>;
}

export default async function EditTaskPage({ params }: EditTaskPageProps) {
    const { id } = await params;
    return <EditTaskFlow id={id} />;
}