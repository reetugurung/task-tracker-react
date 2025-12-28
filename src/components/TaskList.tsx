import type { Task } from "../types/task";
import TaskItem from "./TaskItem";

type Props ={
    tasks: Task[];
    onDelete:(id:number) => void;
    onToggle:(id:number) => void;
};

const TaskList =({ tasks, onDelete, onToggle }: Props) => {
    if (tasks.length === 0) {
        return<p> No tasks yet</p>;
    }
    return(
        <ul className="space-y-2">
            {tasks.map((task) => (
                <TaskItem
                key={task.id}
                task={task}
                onDelete={onDelete}
                onToggle={onToggle}
            />
            ))}
        </ul>
    )

    }

export default TaskList;