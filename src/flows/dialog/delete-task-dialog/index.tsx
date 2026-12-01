'use client'
import { Button } from "@/components/Button"
import { useParams } from "next/navigation"
import { useDeleteDialog } from "./hooks/useDeleteDialog"
import { FiTrash2 } from "react-icons/fi";

const DeleteDialog = () => {
    const { id } = useParams<{ id: string }>()
    const { onDelete, onGoBack } = useDeleteDialog(id)

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby="delete-dialog-title"
                className="h-48 w-96 max-sm:w-full max-sm:h-full max-w-full bg-artefact-pink pb-1"
            >
                <div className="flex h-full w-full flex-col justify-between items-center bg-artefact-blue p-4">
                    <div className='w-full h-full flex items-center justify-center flex-col gap-2'>
                        <FiTrash2 size={32} className='text-artefact-pink' />
                        <h2 id="delete-dialog-title" className='text-center'>
                            Deseja mesmo deletar esse Item?
                        </h2>
                    </div>
                    <div className="flex w-full items-center justify-between gap-4">
                        <Button full variant="secondary" text="Não deletar" onClick={onGoBack} />
                        <Button full variant="secondary" text="Deletar" onClick={onDelete} />
                    </div>
                </div>
            </section>
        </div>
    )
}

export { DeleteDialog }