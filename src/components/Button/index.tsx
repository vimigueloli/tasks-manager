import { cn } from "tailwind-variants"
import { ButtonProps } from "./types"
import { Animated } from "@/utils/animation"
import { ButtonContainerStyles, ButtonInsideStyles } from "./styles"
import { ScaleLoader } from "react-spinners";

const Button = ({ variant, className, text, isLoading, full, ...props }: ButtonProps) => {
    return (
        <button
            {...props}
            className={cn(
                ButtonContainerStyles({
                    variant,
                    full
                }),
                Animated(),
                className
            )}
        >
            <div
                className={cn(
                    ButtonInsideStyles({
                        variant,
                        isLoading,
                        full
                    }),
                    Animated()
                )}
            >
                {
                    isLoading &&
                    <div className='absolute w-12 h-4 flex justify-center'>
                        <ScaleLoader color="#ff0066" height={18} width={2} radius={1} margin={1} />
                    </div>
                }
                {text}
            </div>
        </button>
    )
}

export { Button }