import { useState, type FormEvent, type ChangeEvent } from
"react";
type TodoInsertProps = { onAdd: (text: string) => void};
export default function TodoInsert({ onAdd }: TodoInsertProps) {
    const [value, setValue] = useState("");

    const onChange = (e: ChangeEvent<HTMLInputElement>) => {
        setValue(e.target.value);
    };

    const onSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault(); // 페이지 새로고침 방지
        const text = value.trim();
        if (!text) return;
        onAdd(text);
        setValue('');
    };
    return(
        <form onSubmit={onSubmit}>
        <input
            placeholder="할 일을 입력하세요"
            value={value}
            onChange={onChange}
        />
        <button type="submit">등록</button>
    </form>
    );
};