import { configureStore, createSlice } from '@reduxjs/toolkit';

const taskSlice = createSlice({
  name: 'tasks',
  initialState: {
    items: []
  },
  reducers: {
    addTask: (state, action) => {
      state.items.push({
        id: Date.now(),
        text: action.payload.trim()
      });
    },
    deleteTask: (state, action) => {
      state.items = state.items.filter(task => task.id !== action.payload);
    }
  }
});

export const { addTask, deleteTask } = taskSlice.actions;

export const store = configureStore({
  reducer: {
    tasks: taskSlice.reducer
  }
});