import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Column from './Column';
import AddTaskModal from './AddTaskModal';
import FilterBar from './FilterBar';
import { DragDropContext } from 'react-beautiful-dnd';
import { moveTask, moveTaskWithinColumn } from '../store/tasksSlice';

export default function Dashboard() {
  const tasksState = useSelector(s => s.tasks);
  const dispatch = useDispatch();
  const [showModal, setShowModal] = useState(false);

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    const srcCol = source.droppableId, destCol = destination.droppableId;
    if (srcCol === destCol && source.index === destination.index) return;

    if (srcCol === destCol) {
      dispatch(moveTaskWithinColumn({ columnId: srcCol, sourceIndex: source.index, destIndex: destination.index }));
    } else {
      dispatch(moveTask({
        sourceColumnId: srcCol,
        destColumnId: destCol,
        sourceIndex: source.index,
        destIndex: destination.index,
        taskId: draggableId
      }));
    }
  };

  return (
    <div className="dashboard-root">
      <div className="dashboard-toolbar">
        <FilterBar />
        <button className="btn-add" onClick={() => setShowModal(true)}>+ Add Task</button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="dashboard-columns">
          {tasksState.columnOrder.map(colId => (
            <Column key={colId} column={tasksState.columns[colId]} tasksState={tasksState} />
          ))}
        </div>
      </DragDropContext>

      {showModal && <AddTaskModal close={() => setShowModal(false)} />}
    </div>
  );
}
