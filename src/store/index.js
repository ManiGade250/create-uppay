import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './tasksSlice';
import { loadState, saveState } from '../utils/localStorage';

const persisted = loadState();

const store = configureStore({
  reducer: { tasks: tasksReducer },
  preloadedState: persisted ? { tasks: persisted } : undefined,
});

store.subscribe(() => {
  const state = store.getState().tasks;
  saveState(state);
});

export default store;
