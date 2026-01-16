import "./App.css";
import TodoForm from "./components/to-do-form";
import TodoList from "./components/to-do-list";
import { TodoProvider } from "./context/to-do-provider";

function App() {
  return (
    <TodoProvider>
      <div className="flex flex-col items-center justify-start gap-5 h-200 w-100 fixed left-[50%] top-[50%] translate-x-[-50%] translate-y-[-50%] text-white border-none rounded-md py-10 px-2 bg-[#F5D7BD] overflow-auto box-border">
        <h1 className="mb-8 font-bold text-white text-4xl">ToDo App</h1>
        <TodoForm />
        <TodoList />
      </div>
    </TodoProvider>
  );
}

export default App;
