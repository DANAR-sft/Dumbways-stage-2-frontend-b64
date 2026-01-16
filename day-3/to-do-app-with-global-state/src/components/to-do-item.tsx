import { useState } from "react";
import { useTodo } from "../hooks/useTode";
import type { Todo } from "../types/todo";

export const TodoItem = ({ todo }: { todo: Todo }) => {
  const { updateTodo, deleteTodo, toggleComplete, loading } = useTodo();

  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(todo.text);
  const [detail, setDetail] = useState(loading);

  const handleUpdate = () => {
    updateTodo(todo.id, text);
    setIsEditing(false);
  };

  return (
    <>
      <div className="flex items-center justify-center gap-1 mt-10 pb-6 px-4 border-b box-border">
        <input
          type="checkbox"
          className="text-white"
          checked={todo.complete}
          onChange={() => toggleComplete(todo.id)}
        />

        {isEditing ? (
          <>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="border border-[#D2A87D] rounded-md px-4 py-1 text-white"
            />
            <button
              onClick={handleUpdate}
              className="bg-[#D2A87D] px-4 py-1 rounded-md text-white"
            >
              Edit
            </button>
          </>
        ) : (
          <>
            <span
              style={{
                textDecoration: todo.complete ? "line-through" : "none",
              }}
              className="text-white text-start px-4 py-1 w-40 hover:cursor-pointer box-border overflow-hidden"
              onClick={() => setDetail(!detail)}
            >
              {text.length > 10 ? `${text.slice(0, 10)}...` : text}
            </span>

            <button
              onClick={() => setIsEditing(true)}
              className="bg-[#D2A87D] px-4 py-1 rounded-md text-white"
            >
              Edit
            </button>
          </>
        )}
        <button
          onClick={() => deleteTodo(todo.id)}
          className="bg-[#D2A87D] px-4 py-1 rounded-md text-white"
        >
          Delete
        </button>
      </div>
      <div
        className={`${
          detail ? "block" : "hidden"
        } sticky left-0 bottom-0 top-0 right-0 rounded-md px-10 pt-5 mt-6 mx-auto text-white bg-[#D2A87D] w-80 h-20 overflow-auto box-border`}
      >
        <p className="overflow-auto text-start">{text}</p>
      </div>
    </>
  );
};
