import Button from "./Button";

function FilterTabs({ activeFilter, setActiveFilter }) {
  const filters = ["All", "Active", "Inactive"];

  return (
    <div className="filter-tabs">
      <h2>Extension List</h2>
      <div className="ext-btn">
        {filters.map((filter) => (
          <Button
            key={filter}
            text={filter}
            isActive={activeFilter === filter}
            onClick={() =>
              setActiveFilter((prev) => (prev === filter ? "All" : filter))
            }
          />
        ))}
      </div>
    </div>
  );
}

export default FilterTabs;
