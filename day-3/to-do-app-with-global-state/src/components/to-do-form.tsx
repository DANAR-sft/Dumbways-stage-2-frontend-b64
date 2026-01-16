import { useState } from "react";
import { useTodo } from "../hooks/useTode";

export default function TodoForm() {
  const [text, setText] = useState<string>("");
  const { createTodo, loading } = useTodo();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    createTodo(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-row gap-5 box-border">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border border-[#D2A87D] rounded-md px-4 py-1 text-white"
        placeholder="add new task..."
      />
      <button
        type="submit"
        className="bg-[#D2A87D] px-4 py-1 rounded-md text-white"
      >
        Add
      </button>
    </form>
  );
}
