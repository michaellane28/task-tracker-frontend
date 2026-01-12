import React from 'react';
import API from '../api';

function CurrentTask({ task, fetchTasks, onDeselect }) {
  if (!task) return <p>No task selected</p>;

  const handleDelete = async () => {
    try {
      await API.delete(`/tasks/${task.id}`);
      fetchTasks();
      onDeselect();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="TaskDetail">
      <div className='TaskDetail-TopBar'>
        <p className="task-date">{new Date(task.createdAt).toLocaleDateString('en-US')}</p>
        <p className={`task-priority ${task.priority.toLowerCase()}`}>
        {task.priority}
        </p>
      </div>
      <h1 className="task-title">{task.title}</h1>
      <p className="task-description">{task.description}</p>
      <div className='delete-btn-div'>
        <button className="taskDetail-delete-btn" onClick={handleDelete}>
            <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    </div>
  );
}

export default CurrentTask;