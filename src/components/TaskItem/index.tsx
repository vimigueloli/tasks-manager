"use client"
import { useState } from "react";
import { LateralBar } from "./styles";
import { cn } from "tailwind-variants";
import { formatExibitionDate } from "@/utils/dateFormatter";
import { Animated } from "@/utils/animation";
import type { TaskItemProps } from "./types";
import { TaskItemShimmer } from "./TaskItemShimmer";
import { FiEdit3 } from "react-icons/fi";
import { FiTrash2 } from "react-icons/fi";
import { useTaskItemFormat } from "./hooks/useITaskItemFormat";

const TaskItem = ({ loading, title, description, createdAt, onDelete, onEdit }: TaskItemProps) => {

    const { displayDate } = useTaskItemFormat({
        createdAt,
        title,
        description,
        onDelete,
        onEdit,
    })

    if (loading) {
        return <TaskItemShimmer />
    }

    return (
        <button
            className={cn(
                'focus:outline-none focus:border-white',
                LateralBar({ checked: false }),
                Animated()
            )}
            onClick={onEdit}
        >
            <div className='w-full bg-artefact-blue py-2 px-4 flex items-center gap-16 max-sm:gap-8 justify-between'>
                <div className='w-full text-left flex flex-col'>
                    <div className='flex gap-2 items-center max-[400px]:flex-col-reverse max-[400px]:text-left max-[400px]:items-start max-[400px]:gap-0'>
                        <h6 className='text-xl font-mono'>{title}</h6 >
                        <p className='text-neutral-400 text-xs'>{displayDate}</p>
                    </div>
                    <p className='text-white text-xs'>{description}</p>
                </div>
                <div className='flex gap-2 items-center max-[400px]:flex-col'>
                    <button
                        type="button"
                        onClick={(event) => {
                            event.stopPropagation();
                            onDelete?.()
                        }}
                        className={cn(
                            'text-artefact-offwhite hover:text-artefact-pink focus:text-artefact-pink cursor-pointer',
                            Animated()
                        )}
                    >
                        <FiTrash2 size={22} />
                    </button>
                    <button
                        type="button"
                        onClick={(event) => {
                            event.stopPropagation();
                            onEdit?.();
                        }}
                        className={cn(
                            'text-artefact-offwhite hover:text-artefact-pink focus:text-artefact-pink cursor-pointer',
                            Animated()
                        )}
                    >
                        <FiEdit3 size={22} />
                    </button>
                </div>
            </div >
        </button >
    )
}

export { TaskItem }