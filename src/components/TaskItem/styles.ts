import { tv } from "tailwind-variants";

const LateralBar = tv({
    base: 'w-full pl-1 cursor-pointer border border-artefact-bg hover:border-white',
    variants: {
        checked: {
            true: 'bg-artefact-lightblue',
            false: 'bg-artefact-pink'
        }
    },
    defaultVariants: {
        checked: false
    }
})

const CheckBox = tv({
    base: 'w-5 h-5 flex justify-center items-center border-white border',
    variants: {
        checked: {
            true: 'bg-white',
            false: 'bg-transparent'
        }
    },
    defaultVariants: {
        checked: false
    }
})

export { LateralBar, CheckBox }