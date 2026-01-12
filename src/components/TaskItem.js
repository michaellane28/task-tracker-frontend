import React from "react";
import API from "../api";

function TaskItem({ task, onDeleted, isSelected, onSelect }) {
  const handleDelete = async (e) => {
    e.stopPropagation(); // prevent selecting task when deleting
    try {
      await API.delete(`/tasks/${task.id}`);
      onDeleted();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <button
      className={`TaskItem ${isSelected ? 'selected' : ''}`}
      onClick={onSelect}
    >
      <div className="TaskItemLeft">
        <p className="task-date">{new Date(task.createdAt).toLocaleDateString('en-US')}</p>
        <h1 className="task-title">{task.title}</h1>
      </div>
      <div className="TaskItemRight">
        <p
          className={`task-priority ${
            task.priority === 'Low' ? 'low' : task.priority === 'Medium' ? 'medium' : 'high'
          }`}
        >
          {task.priority}
        </p>
      </div>
    </button>
  );
}

export default TaskItem;