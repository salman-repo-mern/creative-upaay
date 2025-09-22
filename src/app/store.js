import { configureStore } from '@reduxjs/toolkit';
import boardReducer from '../features/boardSlice';

const loadState = () => { try { const serializedState = localStorage.getItem('boardState'); if (serializedState === null) return undefined; return JSON.parse(serializedState); } catch (err) { return undefined; } };
const saveState = (state) => { try { const serializedState = JSON.stringify(state); localStorage.setItem('boardState', serializedState); } catch (err) { /* Ignore write errors */ } };
const preloadedState = loadState();

export const store = configureStore({
  reducer: { board: boardReducer },
  preloadedState,
});

store.subscribe(() => { saveState({ board: store.getState().board }); });