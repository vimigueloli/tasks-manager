"use client"
import { useState } from "react";
import { CheckBox, LateralBar } from "./styles";
import { FaCheck } from "react-icons/fa6";
import { cn } from "tailwind-variants";
import { formatExibitionDate } from "@/utils/dateFormatter";
import { Animated } from "@/utils/animation";
import type { TaskItemProps } from "./types";
import { TaskItemShimmer } from "./TaskItemShimmer";
import { FiEdit3 } from "react-icons/fi";
import { FiTrash2 } from "react-icons/fi";

const TaskItem = ({ loading, title, description, createdAt, onDelete, onEdit }: TaskItemProps) => {
    const [checked, setChecked] = useState(false);

    if (loading) {
        return <TaskItemShimmer />
    }

    const createdDate = formatExibitionDate(createdAt);
    const titleAreaText = `${title} - ${createdDate}`

    const handleClick = () => {
        setChecked(!checked);
    }

    return (
        <button
            className={cn(
                'focus:outline-none focus:border-white',
                LateralBar({ checked }),
                Animated()
            )}
            onClick={handleClick}
        >
            <div className='w-full bg-artefact-blue py-2 px-4 flex items-center justify-between'>
                <div className='w-full text-left'>
                    <h6 className='text-neutral-400 text-xs'> {titleAreaText}</h6 >
                    <p className='text-white'>{description}</p>
                </div>
                <div className='flex gap-2 items-center'>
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
                    <div className={cn(
                        CheckBox({ checked }),
                        Animated()
                    )}>
                        {
                            checked && <FaCheck className='text-artefact-blue' />
                        }
                    </div>
                </div>
            </div >
        </button >
    )
}

export { TaskItem }