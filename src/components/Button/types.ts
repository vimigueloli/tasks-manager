import { ComponentProps } from "react";

interface ButtonProps extends ComponentProps<'button'> {
    text: string;
    variant?: 'primary' | 'secondary' | 'pink';
    isLoading?: boolean,
    full?: boolean
}

export type { ButtonProps }