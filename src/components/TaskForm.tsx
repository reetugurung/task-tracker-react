import { useState } from "react";
import type { Task } from "../types/task";

type Props ={
    onAdd: (task: Task) => void;
};

const TaskForm =({ onAdd} :Props)=>{
    const [title, setTitle] = useState("");
    const [dueDate, setDueDate] = useState("");

    const submit=(e:React.FormEvent)=>{
        e.preventDefault();

        if(!title || !dueDate) return;

        onAdd({
            id: Date.now(),
            title,
            dueDate,
            status:"pending",
        });
        setTitle("");
        setDueDate("");
    };
    return(
        <form  className ="w-full sm:flex-row gap-2 mb-4" onSubmit={submit}>
            <input className="flex-1 p-2 border rounded-lg"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            />

            <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            />

            <button  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"type="submit" > Add Task </button>

        </form>
        
    )
    };
export default TaskForm;