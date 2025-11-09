import {type Todo} from './App';
type TodoItemProps = {
    todo: Todo;
}
export default function TodoItem({todo}: TodoItemProps) {
    return (
    <li>
        <input type='checkbox'></input>
        <span>
            {todo.text}
        </span>
        <button>삭제</button>
    </li>
    );
}