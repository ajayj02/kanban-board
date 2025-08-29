// store/taskSlice.js
import { createSlice, nanoid } from '@reduxjs/toolkit';

const taskSlice = createSlice({
  name: 'tasks',
  initialState: [],
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        id: nanoid(),
        title: action.payload, // action.payload is just the title now
        status: 'todo',
      };
      state.push(newTask);
    },
    moveTask: (state, action) => {
      const { id, direction } = action.payload;
      const statuses = ['todo', 'in-progress', 'done'];
      const task = state.find((t) => t.id === id);
      if (task) {
        const currentIndex = statuses.indexOf(task.status);
        const newIndex = direction === 'left' ? currentIndex - 1 : currentIndex + 1;
        if (newIndex >= 0 && newIndex < statuses.length) {
          task.status = statuses[newIndex];
        }
      }
    },
    deleteTask: (state, action) => {
      return state.filter((task) => task.id !== action.payload); // payload -> id 
    },
    updateTaskStatus: (state, action) => {
      const { id, status } = action.payload;
      const task = state.find((t) => t.id === id);
      if (task) task.status = status;
    },
  },
});

export const { addTask, moveTask, deleteTask, updateTaskStatus } = taskSlice.actions;
export default taskSlice.reducer;
