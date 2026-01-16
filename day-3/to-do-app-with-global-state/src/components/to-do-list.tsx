import { useTodo } from "../hooks/useTode";
import { TodoItem } from "./to-do-item";

export default function TodoList() {
  const { todos, loading } = useTodo();
  return (
    <div className="text-center box-border">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
