import { type Todo } from './App';
import TodoItem from './TodoItem';
export default function TodoList({ todos }: { todos:
Todo[] }) {
    return (
    <ul>
    {todos.map((t) => (
    <TodoItem 
        key={t.id}
        todo={t}/>
    ))}
    </ul>
    );
}