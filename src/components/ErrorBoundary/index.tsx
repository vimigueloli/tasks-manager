"use client"

import { Component, type ErrorInfo } from "react"
import { ErrorComponent } from "@/components/ErrorComponent"
import { ErrorBoundaryProps, ErrorBoundaryState } from "./types"



class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    state: ErrorBoundaryState = {
        hasError: false,
    }

    static getDerivedStateFromError(): ErrorBoundaryState {
        return { hasError: true }
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error("Erro não tratado dentro do ErrorBoundary:", error, errorInfo)
    }

    render() {
        if (this.state.hasError) {
            return <ErrorComponent />
        }

        return this.props.children
    }
}

export { ErrorBoundary }
