import { useState, type FormEvent, type ChangeEvent } from
"react";

export default function TodoInsert({ onAdd }) {
const [value, setValue] = useState("");

const onChange = (e: ChangeEvent<HTMLInputElement>) => {
setValue(e.target.value);
};

const onSubmit = (e: FormEvent<HTMLFormElement>) => {
e.preventDefault(); // 페이지 새로고침 방지
const text = value.trim();
if (!text) return;

};