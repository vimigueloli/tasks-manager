import { FiXSquare } from "react-icons/fi";

const EmptyList = () => {
    return (
        <div className='w-full h-24 flex flex-col gap-2 border border-artefact-offwhite justify-center items-center'>
            <FiXSquare size={24} className='text-artefact-offwhite' />
            <h2 className='text-artefact-offwhite text-md text-center'>
                Sem tarefas cadastradas.
            </h2>
        </div>
    )
}

export { EmptyList }