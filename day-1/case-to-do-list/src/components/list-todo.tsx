import type { itemProps } from "../utils/props";
import React from "react";

export const ListTodo: React.FC<itemProps> = ({ todo, onToggle, switchy }) => {
  return (
    <>
      <ul
        style={{
          listStyle: "none",
          textAlign: "center",
          paddingLeft: "0",
        }}
      >
        <li
          key={todo.id}
          style={{
            display: switchy ? "list-item" : "none",
            textDecoration: todo.done ? "line-through" : "none",
            cursor: "pointer",
          }}
          onClick={() => onToggle(todo.id)}
        >
          {todo.list}
        </li>
      </ul>
    </>
  );
};
