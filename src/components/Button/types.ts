import { ComponentProps } from "react";

interface ButtonProps extends ComponentProps<'button'> {
    text: string;
}

export type { ButtonProps }