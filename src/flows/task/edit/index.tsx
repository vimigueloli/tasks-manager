import { Suspense } from "react"
import { ErrorBoundary } from "@/components/ErrorBoundary"
import { RedirectButton } from "@/components/RedirectButton"
import { AppRoutes } from "@/routes"
import { EditTaskFlowProps } from "./types"
import { EditTask } from "./EditTask"
import { EditFormShimmer } from "./EditFormShimmer"

const EditTaskFlow = ({ params }: EditTaskFlowProps) => {
    return (
        <div className='w-full h-full max-md:px-8 px-28 py-20 flex flex-col justisy-start gap-8'>
            <div className='max-sm:flex-col gap-4 w-full flex justify-between items-center'>
                <div className='max-sm:w-full max-sm:flex-col flex items-center bg-artefact-offwhite'>
                    <div className='max-sm:w-full max-sm:h-1 w-1 h-[46px] bg-artefact-pink' />
                    <h2 className='text-2xl text-artefact-blue px-4 max-sm: h-11 flex items-center justify-center'>
                        Edição de Tarefa
                    </h2>
                </div>
                <RedirectButton route={AppRoutes.Home} text="← Voltar" />
            </div>
            <div className='w-full flex justify-center'>

                <ErrorBoundary>
                    <Suspense fallback={<EditFormShimmer />}>
                        <EditTask params={params} />
                    </Suspense>
                </ErrorBoundary>
            </div>
        </div>
    )
}

export { EditTaskFlow }
