import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilters } from '../store/tasksSlice';

export default function FilterBar() {
  const filters = useSelector(s => s.tasks.filters);
  const dispatch = useDispatch();
  const update = (patch) => dispatch(setFilters(patch));

  return (
    <div className="filter-bar">
      <input
        className="filter-input"
        placeholder="Search..."
        value={filters.search}
        onChange={e => update({ search: e.target.value })}
      />
      <select value={filters.category} onChange={e => update({ category: e.target.value })}>
        <option>All</option><option>General</option><option>UI</option><option>Backend</option>
      </select>
      <select value={filters.priority} onChange={e => update({ priority: e.target.value })}>
        <option>All</option><option>Low</option><option>Medium</option><option>High</option>
      </select>
    </div>
  );
}
