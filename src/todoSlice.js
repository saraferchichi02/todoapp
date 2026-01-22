// todoSlice.js
import { createSlice } from '@reduxjs/toolkit';

const todoSlice = createSlice({
  name: 'todos',
  initialState: { todos: [], filter: 'all' },
  reducers: {
    addTodo: (state, action) => {
      state.todos.push({ id: Date.now(), description: action.payload, isDone: false });
    },
    toggleTodo: (state, action) => {
      const todo = state.todos.find(t => t.id === action.payload);
      if (todo) todo.isDone = !todo.isDone;
    },
    editTodo: (state, action) => {
      const { id, description } = action.payload;
      const todo = state.todos.find(t => t.id === id);
      if (todo) todo.description = description;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    }
  }
});

export const { addTodo, toggleTodo, editTodo, setFilter } = todoSlice.actions;
export default todoSlice.reducer;
