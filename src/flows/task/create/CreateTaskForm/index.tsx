"use client";

import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { useCreateNewTask } from "./hook/useCreateNewTask"

const CreateNewTaskForm = () => {
    const { register, errors, formSubmit, isLoading } = useCreateNewTask()

    return (<form id='create-task-form' onSubmit={formSubmit} className='w-full flex justify-center'>
        <div className='max-sm:w-full w-96 flex flex-col gap-8'>
            <div className='flex-col flex gap-4 max-sm:w-full w-96'>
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
                <Button isLoading={isLoading} disabled={isLoading} text='Registrar' className='col-start-8 col-span-1' type='submit' form='create-task-form' />
            </div>
        </div>

    </form>)
}

export { CreateNewTaskForm }