// src/components/SearchInput.tsx

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchInput: React.FC<SearchInputProps> = ({ value, onChange }) => {
  return (
    <div className="datatable-search">
      <span className="input-text">
        <i className="ti ti-search"></i>
      </span>
      <input
        type="search"
        className="form-control"
        placeholder="Search"
        aria-controls="DataTables_Table_0"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
};

export default SearchInput;
