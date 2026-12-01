import { tv } from "tailwind-variants";

const ErrorSection = tv({
    base: 'w-full bg-artefact-pink group-focus-within:bg-artefact-offwhite group-focus-within:text-artefact-pink transition-[height,background-color] duration-500 ease-in-out',
    variants: {
        error: {
            true: 'text-artefact-offwhite h-4 text-xs px-2 text-right',
            false: 'h-1'
        }
    }
})

export { ErrorSection }