import type { Task } from "../types/task";

type Props ={
    task:Task;
    onDelete: (id: number) => void;
    onToggle: (id: number) => void;

};

const TaskItem =({task, onDelete, onToggle}: Props)=> {

    return(
        <li
        style={{
            textDecoration:task.status ==="pending" ? "line-through text-gray-400" : "none",
            opacity:task.status ==="done" ? 0: 1,
            display:"w-full",
            justifyContent:"space-between",
            gap:"8px",

        }}>
            <span  className="break-words sm:mr-2" onClick={() => onToggle(task.id)}style= {{ cursor: "pointer"}}>
                {task.title} -{task.dueDate}
            </span>
            <button   onClick={(e) => {e.stopPropagation();
                 onDelete(task.id);
                 }}  className="bg-red-400 text-white px-2 py-1 rounded hover:bg-red-600">Delete</button>
        </li>
    )
}

export default TaskItem;