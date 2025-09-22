import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  columns: {
    todo: { id: 'todo', title: 'To Do', taskIds: [] },
    inprogress: { id: 'inprogress', title: 'In Progress', taskIds: [] },
    done: { id: 'done', title: 'Done', taskIds: [] },
  },
  tasks: {},
  columnOrder: ['todo', 'inprogress', 'done'],
  filters: { category: 'All', priority: 'All', search: '' },
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        const { id, title, description, columnId, category, priority, dueDate } = action.payload;
        state.tasks[id] = { id, title, description, category, priority, dueDate };
        state.columns[columnId].taskIds.unshift(id);
      },
      prepare({ title, description, columnId, category = 'General', priority = 'Medium', dueDate = null }) {
        return { payload: { id: `task-${nanoid(6)}`, title, description, columnId, category, priority, dueDate } };
      }
    },
    moveTask(state, action) {
      const { sourceColumnId, destColumnId, sourceIndex, destIndex, taskId } = action.payload;
      state.columns[sourceColumnId].taskIds.splice(sourceIndex, 1);
      state.columns[destColumnId].taskIds.splice(destIndex, 0, taskId);
    },
    moveTaskWithinColumn(state, action) {
      const { columnId, sourceIndex, destIndex } = action.payload;
      const arr = state.columns[columnId].taskIds;
      const [removed] = arr.splice(sourceIndex, 1);
      arr.splice(destIndex, 0, removed);
    },
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
    deleteTask(state, action) {
      const { taskId } = action.payload;
      delete state.tasks[taskId];
      Object.values(state.columns).forEach(col => {
        col.taskIds = col.taskIds.filter(id => id !== taskId);
      });
    }
  }
});

export const { addTask, moveTask, moveTaskWithinColumn, setFilters, deleteTask } = tasksSlice.actions;
export default tasksSlice.reducer;
