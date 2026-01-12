import AddTaskButton from './AddTaskButton';

function SubHeader({ onAddClick, sortOption, onSortChange }) {
  return (
    <div className="Sub-header">
      <AddTaskButton onClick={onAddClick} />
      <select
        value={sortOption}
        onChange={(e) => onSortChange(e.target.value)}
        style={{ marginLeft: '20px', padding: '5px' }}
        className='sortSelector'
      >
        <option value="createdAt-desc">Date Added New → Old</option>
        <option value="createdAt-asc">Date Added Old → New</option>
        <option value="priority-desc">Priority High → Low</option>
        <option value="priority-asc">Priority Low → High</option>
      </select>
    </div>
  );
}

export default SubHeader;