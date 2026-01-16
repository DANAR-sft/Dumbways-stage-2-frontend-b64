import { useContext } from "react";
import { TodoContext } from "../context/to-do-context";

export const useTodo = () => {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error("useTodo must be used within an provider");
  }
  return context;
};
