import { useState } from "react";
import "./App.css";
import { Input } from "./components/Input";
import { Tasks } from "./components/Tasks";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );

  return (
    <div className="App">
      <Input tasks={tasks} setTasks={setTasks} />
      <Tasks tasks={tasks} setTasks={setTasks} />
    </div>
  );
}

export default App;
