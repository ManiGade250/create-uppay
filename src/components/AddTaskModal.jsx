import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask } from '../store/tasksSlice';

export default function AddTaskModal({ close }) {
  const columns = useSelector(s => s.tasks.columns);
  const dispatch = useDispatch();
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [columnId, setColumnId] = useState(Object.keys(columns)[0] || 'todo');
  const [category, setCategory] = useState('General');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert('Please enter a title');
    dispatch(addTask({ title, description: desc, columnId, category, priority, dueDate: dueDate || null }));
    close();
  };

  return (
    <div className="modal-overlay">
      <form className="modal" onSubmit={submit}>
        <h3>Add Task</h3>
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" />
        <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Description" />
        <select value={columnId} onChange={e => setColumnId(e.target.value)}>
          {Object.values(columns).map(col => <option key={col.id} value={col.id}>{col.title}</option>)}
        </select>
        <input value={category} onChange={e => setCategory(e.target.value)} placeholder="Category" />
        <select value={priority} onChange={e => setPriority(e.target.value)}>
          <option>Low</option><option>Medium</option><option>High</option>
        </select>
        <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
        <div className="modal-footer">
          <button type="button" className="btn-cancel" onClick={close}>Cancel</button>
          <button type="submit" className="btn-confirm">Add</button>
        </div>
      </form>
    </div>
  );
}
