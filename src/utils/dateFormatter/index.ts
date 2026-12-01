import { Timestamp } from "@/server/modules/Tasks/types"
import { formatDate } from "date-fns"

const formatExibitionDate = (date: string) => {
    return formatDate(date, "dd/MM/yyyy")
}

const formatExibitionHours = (date: string) => {
    return formatDate(date, 'HH:mm')
}

const createNowTimestamp = () => {
    return formatDate(new Date(), "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'") as Timestamp
}

export { formatExibitionDate, createNowTimestamp, formatExibitionHours }