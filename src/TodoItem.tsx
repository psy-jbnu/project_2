import {type Todo} from './App';
type TodoItemProps = {
    todo: Todo;
    onRemove: (id: number) => void;
    onChecked: (id: number) => void;
}
export default function TodoItem({todo, onRemove, onChecked}: TodoItemProps) {
    const HandleRemove = () => {
        onRemove(todo.id);
    }
    const HandleChecked = () => {
        onChecked(todo.id);
    }
    return (
    <li>
        <input type='checkbox' onChange={HandleChecked} checked={todo.done}></input>
        <span style={{textDecoration: todo.done? 'line-through' : 'none'}}>
            {todo.text}
        </span>
        <button onClick={HandleRemove}>삭제</button>
    </li>
    );
}