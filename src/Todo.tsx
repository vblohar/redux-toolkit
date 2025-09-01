import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchTodo } from "./redux/todoSlicer"
import type { AppDispatch } from "./redux/store"

const Todo = () => {
    const dispatch = useDispatch<AppDispatch>();
    const todoState = useSelector((state: any) => state.todo);
 

    useEffect(() => {
        dispatch(fetchTodo());
    }, [dispatch]);

    return (
        <div>
            {todoState.isLoading && <p>Loading...</p>}
            {todoState.error && <p>Error loading todos.</p>}
            <ul>
                {todoState.data.map((todo: { id: number; todo: string; completed: boolean }) => (
                    <li key={todo.id}>{todo.todo} {todo.completed ? "✓" : "✗"}</li>
                ))}
            </ul>
        </div>
    );
}

export default Todo  