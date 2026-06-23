import "../styles/employee.css";

function SearchBar({
  searchTerm,
  setSearchTerm,
}) {
  return (
    <input
      className="search-input"
      type="text"
      placeholder="Search Employee..."
      value={searchTerm}
      onChange={(e) =>
        setSearchTerm(e.target.value)
      }
    />
  );
}

export default SearchBar;