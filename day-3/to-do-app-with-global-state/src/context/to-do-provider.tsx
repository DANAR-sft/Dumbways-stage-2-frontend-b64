import { useState } from "react";
import type { Todo } from "../types/todo";
import { TodoContext } from "./to-do-context";

export const TodoProvider = ({ children }: { children: React.ReactNode }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [idCounter, setIdCounter] = useState(1);

  const createTodo = (text: string) => {
    const pattern = /"/;
    const newTodo: Todo = { id: idCounter, text, complete: false };
    setTodos((prev) => [newTodo, ...prev]);
    setIdCounter((prev) => prev + 1);
    console.log(pattern.test(text));
    setTimeout(() => {
      if (pattern.test(text)) {
        setTodos((prev) => prev.filter((todo) => todo.id !== newTodo.id));
        alert('Failed to create todo. Invalid text format (",#,*).');
        return;
      }
    }, 2000);
  };

  const updateTodo = (id: number, text: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, text } : todo))
    );
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const toggleComplete = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, complete: !todo.complete } : todo
      )
    );
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        createTodo,
        updateTodo,
        deleteTodo,
        toggleComplete,
        loading,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};
