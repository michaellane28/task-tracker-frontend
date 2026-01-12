import TaskItem from './TaskItem';

function TaskList({ tasks, fetchTasks, selectedTaskId, setSelectedTaskId }) {
  return (
    <ul className='TaskList'>
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          isSelected={task.id === selectedTaskId}
          onSelect={() => setSelectedTaskId(task.id)}
          onDeleted={() => fetchTasks()}
        />
      ))}
    </ul>
  );
}

export default TaskList;