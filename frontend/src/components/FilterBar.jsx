export default function FilterBar({
  searchInput,
  onSearchChange,
  filters,
  onFilterChange,
  onReset,
  hasActiveFilters,
}) {
  const sortValue = `${filters.sortBy}-${filters.order}`;

  const handleSortChange = (e) => {
    const [sortBy, order] = e.target.value.split("-");
    onFilterChange({ sortBy, order });
  };

  return (
    <div className="filter-bar">
      <input
        className="filter-search"
        type="text"
        placeholder="Search tasks by title..."
        value={searchInput}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select
        value={filters.status}
        onChange={(e) => onFilterChange({ status: e.target.value })}
      >
        <option value="">All Status</option>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <select
        value={filters.priority}
        onChange={(e) => onFilterChange({ priority: e.target.value })}
      >
        <option value="">All Priority</option>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <select value={sortValue} onChange={handleSortChange}>
        <option value="createdAt-desc">Newest created</option>
        <option value="createdAt-asc">Oldest created</option>
        <option value="dueDate-asc">Due date: soonest</option>
        <option value="dueDate-desc">Due date: latest</option>
      </select>

      {hasActiveFilters && (
        <button className="btn btn-outline btn-sm" onClick={onReset}>
          Reset
        </button>
      )}
    </div>
  );
}