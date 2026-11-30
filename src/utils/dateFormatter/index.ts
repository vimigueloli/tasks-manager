// import { Timestamp } from "@/trpc/modules/Tasks/types"
import { formatDate } from "date-fns"

const formatExibitionDate = (date: string) => {
    return formatDate(date, "dd/MM/yyyy")
}

const createNowTimestamp = () => {
    return formatDate(new Date(), "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'")
    // as Timestamp
}

export { formatExibitionDate, createNowTimestamp }