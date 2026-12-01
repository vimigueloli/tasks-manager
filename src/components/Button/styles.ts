import { tv } from "tailwind-variants";

const ButtonContainerStyles = tv({
    base: 'max-sm:w-full cursor-pointer group border',
    variants: {
        variant: {
            primary: 'pb-1 bg-artefact-pink border-artefact-bg hover:bg-artefact-blue hover:border-white focus:border-white focus:outline-none focus:bg-artefact-blue',
            secondary: 'pb-1 bg-artefact-pink border-artefact-blue hover:bg-artefact-blue hover:border-white focus:border-white focus:outline-none focus:bg-artefact-blue',
            pink: 'pb-1 bg-artefact-offwhite border-artefact-blue hover:bg-artefact-pink hover:border-artefact-offwhite focus:border-artefact-offwhite focus:outline-none focus:bg-artefact-offwhite'
        },
        full: {
            true: 'w-full',
            false: ''
        }
    },
    defaultVariants: {
        variant: 'primary',
        full: false
    }

})

const ButtonInsideStyles = tv({
    base: 'px-4 py-2 max-sm:w-full flex justify-center',
    variants: {
        variant: {
            primary: 'bg-artefact-blue text-white group-focus:bg-artefact-pink group-hover:bg-artefact-pink',
            secondary: 'bg-artefact-bg text-white group-focus:bg-artefact-pink group-hover:bg-artefact-pink',
            pink: 'bg-artefact-pink text-white group-focus:bg-artefact-offwhite group-hover:bg-artefact-offwhite group-hover:text-artefact-pink group-focus:text-artefact-pink',
        },
        isLoading: {
            true: "text-transparent relative",
            false: ""
        },
        full: {
            true: 'w-full',
            false: ''
        }
    },
    defaultVariants: {
        variant: 'primary',
        full: false
    }
})

export { ButtonContainerStyles, ButtonInsideStyles }