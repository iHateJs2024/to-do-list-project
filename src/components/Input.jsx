import "./Input.css";

import { useState } from "react";

export function Input({ tasks, setTasks }) {
  const [inputValue, setInputValue] = useState("");

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  const submitTask = () => {
    if (inputValue.trim() !== "") {
      setTasks([...tasks, inputValue]);
      setInputValue("");
      localStorage.setItem("tasks", JSON.stringify([...tasks, inputValue]));
    }
  };

  const clearTasks = () => {
    setTasks([]);
    localStorage.removeItem("tasks");
  };

  return (
    <>
      <input
        className="input-task"
        value={inputValue}
        onChange={handleInputChange}
        type="text"
        placeholder="Enter task"
        onKeyDown={(e) => {
          e.key === "Enter" && submitTask();
        }}
      />
      <button className="add-task-button" onClick={submitTask}>
        Add Task
      </button>
      <button
        className="clear-tasks-button"
        onClick={() => {
          clearTasks();
        }}
      >
        Clear
      </button>
    </>
  );
}
