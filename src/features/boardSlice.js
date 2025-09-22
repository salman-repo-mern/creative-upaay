import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  columns: {
    'todo': { id: 'todo', title: 'To Do', taskIds: ['task-1', 'task-2', 'task-3'] },
    'on-progress': { id: 'on-progress', title: 'On Progress', taskIds: ['task-4', 'task-5'] },
    'done': { id: 'done', title: 'Done', taskIds: ['task-6'] },
  },
  tasks: {
    'task-1': { id: 'task-1', title: 'Brainstorming', description: "Brainstorming brings team members' diverse experience into play.", priority: 'Low', comments: 12, files: 0 },
    'task-2': { id: 'task-2', title: 'Research', description: "User research helps you to create an optimal product for users.", priority: 'High', comments: 10, files: 3 },
    'task-3': { id: 'task-3', title: 'Wireframes', description: "Low fidelity wireframes include the most basic content and visuals.", priority: 'High', comments: 12, files: 5 },
    'task-4': { id: 'task-4', title: 'Onboarding Illustrations', description: "Illustrations for the onboarding flow.", priority: 'Low', comments: 14, files: 8 },
    'task-5': { id: 'task-5', title: 'Moodboard', description: "Create a moodboard for the new design system.", priority: 'Low', comments: 9, files: 2 },
    'task-6': { id: 'task-6', title: 'Design System', description: "It just needs to adapt the UI from what you did before.", priority: 'Completed', comments: 12, files: 15 },
  },
  columnOrder: ['todo', 'on-progress', 'done'],
};

const boardSlice = createSlice({
  name: 'board',
  initialState,
  reducers: {
    addTask: (state, action) => {
      const { columnId, title } = action.payload;
      const newTaskId = nanoid();
      state.tasks[newTaskId] = { id: newTaskId, title, description: 'Newly added task description.', priority: 'Low', comments: 0, files: 0 };
      state.columns[columnId].taskIds.push(newTaskId);
    },
    moveTask: (state, action) => {
      const { source, destination, draggableId } = action.payload;
      if (!destination) return;
      if (source.droppableId === destination.droppableId && source.index === destination.index) return;
      const sourceColumn = state.columns[source.droppableId];
      const destColumn = state.columns[destination.droppableId];
      const newSourceTaskIds = Array.from(sourceColumn.taskIds);
      newSourceTaskIds.splice(source.index, 1);
      if (source.droppableId === destination.droppableId) {
        newSourceTaskIds.splice(destination.index, 0, draggableId);
        state.columns[source.droppableId].taskIds = newSourceTaskIds;
      } else {
        const newDestTaskIds = Array.from(destColumn.taskIds);
        newDestTaskIds.splice(destination.index, 0, draggableId);
        state.columns[source.droppableId].taskIds = newSourceTaskIds;
        state.columns[destination.droppableId].taskIds = newDestTaskIds;
      }
    },
  },
});

export const { addTask, moveTask } = boardSlice.actions;
export default boardSlice.reducer;