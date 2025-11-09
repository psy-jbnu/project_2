import { type Todo } from './App';
import TodoItem from './TodoItem';
type TodoListProps = {
    todos: Todo[];
    onRemove: (id: number) => void;
    onChecked: (id: number) => void;
}
export default function TodoList({ todos, onRemove, onChecked}: TodoListProps) {
    return (
    <ul>
    {todos.map((t) => (
    <TodoItem 
        key={t.id}
        todo={t}
        onRemove={onRemove}
        onChecked={onChecked}/>
    ))}
    </ul>
    );
}