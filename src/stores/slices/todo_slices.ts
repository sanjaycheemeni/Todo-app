import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Todo } from '../../types/todo.types';

interface TodoState {
    todos: Todo[];
}

const initialState: TodoState = {
    todos: [
    ],
};


const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {

        addTodo
            : (state: { todos: any[]; }, action: PayloadAction<Todo>) => {
                state.todos.push(action.payload);
            },


        deleteTodo
            : (state: { todos: any[]; }, action: PayloadAction<string>) => {
                state.todos = state.todos.filter(todo => todo.id !== action.payload);
            },

        updateTodo: (state: { todos: any[]; }, action: PayloadAction<Todo>) => {
            const index = state.todos.findIndex(todo => todo.id === action.payload.id);
            if (index !== -1) {
                state.todos[index] = action.payload;
                state.todos[index].id = Date.now().toString();
            }
        },
    },
});

export const { addTodo, deleteTodo, updateTodo } = todoSlice.actions;
export default todoSlice.reducer; // todoReducer as in global store page, 