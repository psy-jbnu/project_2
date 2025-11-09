import { type Todo } from './App';
export default function TodoList({ todos }: { todos:
Todo[] }) {
return (
<ul>
{todos.map((t) => (
<TodoItem />
))}
</ul>
);
}