type Props ={
    filter: "all" | "pending" | "done";
    setFilter: (value : "all" | "pending" | "done") => void;
};

const TaskFilters =({ setFilter} : Props) => {
    return(
        <div style={{margin: "12px 0"}}>
            <button onClick={() => setFilter("all")}>All</button>
            <button onClick={() => setFilter("pending")}>Pending</button>
            <button onClick={() => setFilter("done")}>Done</button>
        </div>
    )
}
export default TaskFilters;