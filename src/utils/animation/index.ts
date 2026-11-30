import { tv } from "tailwind-variants";

const Animated = tv({
    base: 'transition-all transition-colors ease-in-out',
    variants: {
        speed: {
            fast: 'duration-200',
            regular: 'duration-500',
            slow: 'duration-800',
        }
    },
    defaultVariants: {
        speed: 'regular'
    }
})


export { Animated }