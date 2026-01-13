import type React from "react";
import { useState } from "react";
import { ListTodo } from "../components/list-todo";
import { dataTodo } from "../utils/data-todo";
import { type dataArray } from "../utils/type";

export const TodoPage: React.FC = () => {
  const [list, setList] = useState<dataArray[]>(dataTodo);
  const [newTask, setNewTask] = useState<string>("");
  const [switchState, setSwitchState] = useState<boolean>(false);

  const handleToggle = (id: Number) => {
    setList((prevList) =>
      prevList.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  const handleAddTask = () => {
    if (newTask.trim() === "") return;
    const newItem: dataArray = {
      id: list.length + 1,
      list: newTask,
      done: false,
    };
    setList((prevList) => [...prevList, newItem]);
    setNewTask("");
  };

  return (
    <div>
      <h1>To do List</h1>
      <input
        type="text"
        placeholder="Add new task..."
        onChange={(e) => setNewTask(e.target.value)}
      />
      <button onClick={handleAddTask}>Add Task</button>
      <h4
        onClick={() => setSwitchState(!switchState)}
        style={{ cursor: "pointer", textAlign: "center" }}
      >
        Show List
      </h4>
      {list.map((item) => (
        <ListTodo
          key={item.id}
          todo={item}
          onToggle={handleToggle}
          switchy={switchState}
        />
      ))}
      {list.every((item) => item.done) && <h2>All tasks are completed!</h2>}
    </div>
  );
};
