"use client";

import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import type { Task } from "@/server/modules/Tasks/types"
import { useEditTask } from "./hook/useEditTask"

interface EditTaskFormProps {
    task: Task;
}

const EditTaskForm = ({ task }: EditTaskFormProps) => {
    const { register, errors, formSubmit, isSaving, displayCreatredMoment } = useEditTask(task)

    return (
        <form id='edit-task-form' onSubmit={formSubmit} className='w-full flex justify-center'>
            <div className='max-sm:w-full w-96 flex flex-col gap-8'>
                <div className='flex-col flex gap-4 max-sm:w-full w-96'>
                    <div className='w-full'>
                        <h6 className='text-xs text-artefact-offwhite/75 w-full max-sm:text-center'>
                            {displayCreatredMoment}
                        </h6>
                    </div>
                    <div>
                        <Input
                            {...register("title")}
                            placeholder='Título'
                            errorMessage={errors.title?.message}
                        />
                    </div>
                    <div>
                        <Input
                            {...register("description")}
                            placeholder='Descrição'
                            errorMessage={errors.description?.message}
                        />
                    </div>
                </div>
                <div className='w-full flex justify-end'>
                    <Button
                        isLoading={isSaving}
                        disabled={isSaving}
                        text='Salvar alterações'
                        className='col-start-8 col-span-1'
                        type='submit'
                        form='edit-task-form'
                    />
                </div>
            </div>
        </form>
    )
}

export { EditTaskForm }
