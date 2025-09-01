import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import type { TodoItem } from '../model/TodoItem';


export const fetchTodo = createAsyncThunk<TodoItem[]>("fetchTodo", async () => {
    const response = await fetch('https://dummyjson.com/todos');
    const json = await response.json();
    return json.todos as TodoItem[];
})


const initialState: {
    isLoading: boolean;
    data: TodoItem[];
    error: boolean;
} = {
    isLoading: false,
    data: [],
    error: false
};


const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchTodo.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(fetchTodo.fulfilled, (state, action) => {
            state.isLoading = false;
            state.data = action.payload;
        });
        builder.addCase(fetchTodo.rejected, (state) => {
            state.error = true;
        });
    }

});

export default todoSlice.reducer;