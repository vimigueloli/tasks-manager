import { Suspense } from "react";
import { DeleteDialog } from "@/flows/dialog/delete-task-dialog";

export default function InterceptedDeleteTaskPage() {
    return (
        <Suspense fallback={null}>
            <DeleteDialog />
        </Suspense>
    );
}
