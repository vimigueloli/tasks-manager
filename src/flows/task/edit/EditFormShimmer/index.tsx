import { ScaleLoader } from "react-spinners";

const EditFormShimmer = () => {
    return (<div className='w-full flex justify-center'>
        <div className='max-sm:w-full w-96 flex flex-col gap-8 h-96 justify-center items-center'>
            <ScaleLoader color="#ff0066" height={56} width={2} radius={4} margin={3} barCount={8} />
        </div>
    </div>)
}

export { EditFormShimmer }