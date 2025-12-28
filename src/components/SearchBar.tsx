type Props ={
    value: string;
    onChange: (value :string) => void;
}

const SearchBar =({ value, onChange }: Props) => {
    return (
        <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search tasks..."
            style={{marginBottom:"10px"}}
        />
    );
}

export default SearchBar;