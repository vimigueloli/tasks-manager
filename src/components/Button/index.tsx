import { cn } from "tailwind-variants"
import { ButtonProps } from "./types"
import { Animated } from "@/utils/animation"


const Button = (props: ButtonProps) => {
    return (
        <button
            {...props}
            className={cn(
                'pb-1 bg-artefact-pink cursor-pointer group border border-artefact-bg',
                'hover:bg-artefact-blue hover:border-white focus:border-white focus:outline-none focus:bg-artefact-blue',
                Animated(),
                props.className
            )}
        >
            <div
                className={cn(
                    'bg-artefact-blue px-4 py-2 text-white',
                    'group-focus:bg-artefact-pink group-hover:bg-artefact-pink',
                    Animated()
                )}
            >
                {props.text}
            </div>
        </button>
    )
}

export { Button }