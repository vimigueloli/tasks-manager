const TaskItemShimmer = () => {
    return (
        <div
            role="status"
            aria-label="Carregando tarefa"
            className="w-full border border-artefact-bg bg-artefact-pink pl-1"
        >
            <div className="flex items-center justify-between bg-artefact-blue px-4 py-2">
                <div className="w-full">
                    <div className="mb-2 h-3 w-1/3 animate-pulse bg-neutral-400/40" />
                    <div className="h-4 w-2/3 animate-pulse bg-white/20" />
                </div>
                <div className="h-5 w-5 shrink-0 animate-pulse border border-white/40" />
            </div>
        </div>
    )
}

export { TaskItemShimmer }