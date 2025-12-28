import { useState, useEffect, useRef } from "react";
import type { Task } from "./types/task";
import { getTasks, saveTasks } from "./services/taskService";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import TaskFilters from "./components/TaskFilter";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
function App ()
{
  const [search, setSearch] =useState("");
  const [debouncedSearch, setDebouncedSearch] =useState("");
  const [sortBy, setSortBy] =useState<"title" | "date">("title");
  const [sortOrder, setSortOrder] =useState<"asc" | "desc">("asc");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    },300);
    
    return () => {
      clearTimeout (timer);
    };
  })
  const [filter, setFilter] =useState<"all" | "pending"|"done">("all");

  
   const [tasks, setTasks] =useState<Task[]>([]);
   const isFirstLoad =useRef(true);
   useEffect(() =>{
    const storedTasks = getTasks();
    setTasks(storedTasks);
   },[]); 
const filteredTasks = tasks.filter((task)=>{
    if(filter === "all") return true;
    return task.status === filter;
   })
   .filter((task) =>task.title.toLowerCase().includes(debouncedSearch.toLowerCase()))
   .sort((a,b) => {
    if(sortBy ==="title"){
      return sortOrder ==="asc"
      ? a.title.localeCompare(b.title)
      : b.title.localeCompare(a.title);
    }
  return sortOrder ==="asc"
  ? new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
  : new Date(b.dueDate).getTime() - new Date(a.dueDate).getTime();
   });

   useEffect (() => {
    if(isFirstLoad.current){
      isFirstLoad.current =false;
      return;
    }
    saveTasks(tasks);

   }, [tasks]);
   

  const addtask =(task:Task) => {
    console.log("Task received from TaskForm:", task);
    setTasks((prev) => [...prev, task]);
  }

  const deleteTask =(id:number) => {
    setTasks((prev) => prev.filter((task) => task.id !==id));
  };

  const toggleStatus = (id: number) => {
    console.log("TOGGLE CALLED WITH ID:", id);
  setTasks((prev) =>
    prev.map((task) =>
      task.id === id
        ? {
            ...task,
            status: task.status === "pending" ? "done" : "pending",
          }
        : task
    )
  );


};
  return(
  <>
  <div className="min-h-screen flex items-center justify-center bg-gray-100 px-8">
    <div className="max-w-lg w-full mx-auto mt-10 p-4 sm:p-6 bg-white rounded-2xl shadow-lg">
      <h1 className="text-2xl sm:text-3xl font-bold text-center flex items-center justify-center mb-4">Task Tracker</h1>
      <TaskForm onAdd={addtask}/>

          <TaskFilters filter={filter} setFilter={setFilter} />
          <SearchBar value={search} onChange={setSearch} />
          <SortControls
          sortBy={sortBy}
          sortOrder={sortOrder} 
          setSortBy={setSortBy}
          setSortOrder={setSortOrder}
          />

          <TaskList
      tasks={filteredTasks}
      onDelete={deleteTask}
      onToggle={toggleStatus}



          />
    </div>
    </div>
  </>
  )
}

export default App;