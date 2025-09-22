import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteTask } from '../store/tasksSlice';

export default function TaskCard({ task }) {
  const dispatch = useDispatch();

  return (
    <div className="task-card">
      <div className="task-top">
        <h3 className="task-title">{task.title}</h3>
        <span className="task-priority">{task.priority}</span>
      </div>
      <p className="task-desc">{task.description}</p>
      <div className="task-bottom">
        <small className="task-category">{task.category}</small>
        <div className="task-actions">
          <small className="task-due">{task.dueDate || 'No due'}</small>
          <button className="btn-delete" onClick={() => dispatch(deleteTask({ taskId: task.id }))}>Delete</button>
        </div>
      </div>
    </div>
  );
}
