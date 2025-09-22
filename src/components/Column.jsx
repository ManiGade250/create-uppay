import React from 'react';
import TaskCard from './TaskCard';
import { Droppable, Draggable } from 'react-beautiful-dnd';

export default function Column({ column, tasksState }) {
  const { tasks, filters } = tasksState;
  const filteredTaskIds = column.taskIds.filter(id => {
    const t = tasks[id];
    if (!t) return false;
    if (filters.category !== 'All' && t.category !== filters.category) return false;
    if (filters.priority !== 'All' && t.priority !== filters.priority) return false;
    if (filters.search && !(`${t.title} ${t.description}`).toLowerCase().includes(filters.search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="column">
      <div className="column-header">
        <h2 className="column-title">{column.title}</h2>
        <span className="column-count">{filteredTaskIds.length}</span>
      </div>

      <Droppable droppableId={column.id}>
        {(provided) => (
          <div className="task-list" ref={provided.innerRef} {...provided.droppableProps}>
            {filteredTaskIds.map((taskId, index) => (
              <Draggable draggableId={taskId} index={index} key={taskId}>
                {(prov) => (
                  <div ref={prov.innerRef} {...prov.draggableProps} {...prov.dragHandleProps}>
                    <TaskCard task={tasks[taskId]} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}
