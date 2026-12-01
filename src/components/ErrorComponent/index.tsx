"use client";
import { FaBan } from "react-icons/fa";
import { Button } from "../Button"

const ErrorComponent = () => {
    const handleRetry = () => {
        window.location.reload();
    }

    return (
        <div className='w-full bg-artefact-blue flex flex-col max-sm:gap-8 gap-12 p-4'>
            <div className='flex flex-col gap-4 max-sm:pt-2 max-sm:items-center'>
                <FaBan size={48} className='text-artefact-pink' />
                <h2 className='text-artefact-white text-xl max-sm:text-center'>
                    Falha ao carregar serviço, tente novamente mais tarde.
                </h2>
            </div>
            <div className='w-full flex justify-end'>
                <Button
                    text='Tentar novamente'
                    onClick={handleRetry}
                    variant="pink"
                />
            </div>
        </div>
    )
}

export { ErrorComponent }