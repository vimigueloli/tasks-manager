import type { Task } from "@/server/modules/Tasks/types";

interface ItemProps extends Task {
    onEdit?: () => void;
    onDelete?: () => void;
    onClick?: () => void;
}

type TaskItemProps =
    | (ItemProps & { loading?: false })
    | ({ loading: true } & Partial<ItemProps>);

export type { TaskItemProps };