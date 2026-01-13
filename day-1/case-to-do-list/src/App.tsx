import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { TodoPage } from "./pages/todo";

function App() {
  const [count, setCount] = useState(false);

  return (
    <>
      <TodoPage />
    </>
  );
}

export default App;
