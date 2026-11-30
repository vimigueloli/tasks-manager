"use client"
import { useState } from "react";
import { CheckBox, LateralBar } from "./styles";
import { FaCheck } from "react-icons/fa6";
import { formatExibitionDate } from "@/app/utils/dateFormatter";
import { cn } from "tailwind-variants";
import { Animated } from "@/app/utils/animation";

const TaskItem = ({ id, title, description, createdAt }: TaskItemProps) => {
    const [checked, setChecked] = useState(false);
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
                <div className={cn(
                    CheckBox({ checked }),
                    Animated()
                )}>
                    {
                        checked && <FaCheck className='text-artefact-blue' />
                    }
                </div>
            </div >
        </button >
    )
}

export { TaskItem }