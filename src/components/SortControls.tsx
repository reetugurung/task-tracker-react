
import React from 'react';

type Props = {
    sortBy: "title" | "date";
    sortOrder: "asc" | "desc";
    setSortBy: React.Dispatch<React.SetStateAction<"title" | "date">>;
    setSortOrder: React.Dispatch<React.SetStateAction<"asc" | "desc">>;
};

const SortControls = ({ sortBy, sortOrder, setSortBy, setSortOrder }: Props) => {
    return (
        <div style={{ margin: "10px 0" }}>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value as "title" | "date")}>
                <option value="title">Sort by Title</option>
                <option value="date">Sort by Date</option>
            </select>

            <button onClick={() => setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))}>
                {sortOrder === "asc" ? "Asc" : "Desc"}
            </button>
        </div>
    );
};

export default SortControls;