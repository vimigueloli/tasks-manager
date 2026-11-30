
import { Animated } from "@/utils/animation";
import { ComponentProps } from "react";
import { cn } from "tailwind-variants";

const Input = (props: ComponentProps<'input'>) => {
    return (
        <div className={cn(
            'bg-artefact-pink focus-within:bg-artefact-offwhite pb-1 w-min',
            Animated(),
            props.className
        )}>
            <input
                className='bg-artefact-blue px-4 py-2 focus:outline-none'
                {...props}
            />
        </div>
    )
}

export { Input }