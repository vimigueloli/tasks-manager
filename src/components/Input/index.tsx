
import { Animated } from "@/utils/animation";
import { ComponentProps, useId } from "react";
import { cn } from "tailwind-variants";
import { ErrorSection } from "./styles";

interface InputProps extends ComponentProps<'input'> {
    errorMessage?: string;
}

const Input = (props: InputProps) => {
    const errorId = useId();
    const { className, errorMessage, ...inputProps } = props;

    return (
        <div className={cn(
            'group w-full',
            Animated(),
            className
        )}>
            <input
                className='bg-artefact-blue px-4 py-2 focus:outline-none w-full'
                {...inputProps}
                aria-invalid={errorMessage ? true : inputProps["aria-invalid"]}
                aria-describedby={errorMessage
                    ? [inputProps["aria-describedby"], errorId].filter(Boolean).join(" ")
                    : inputProps["aria-describedby"]}
            />
            <div className={cn(
                ErrorSection({
                    error: Boolean(errorMessage)
                })
            )}>
                {errorMessage}
            </div>
        </div>
    )
}

export { Input }