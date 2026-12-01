'use client'

import { redirect } from "next/navigation"
import { Button } from "../Button"
import { RedirectButtonProps } from "./types"

const RedirectButton = ({ route, text }: RedirectButtonProps) => {
    const handleRedirect = () => {
        redirect(route)
    }
    return (
        <Button
            text={text}
            onClick={handleRedirect}
        />
    )
}

export { RedirectButton }