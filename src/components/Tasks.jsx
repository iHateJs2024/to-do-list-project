import "./Tasks.css";

export function Tasks({ tasks, setTasks }) {
  const deleteTask = (index) => {
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    setTasks(newTasks);
  };

  return (
    <div>
      {tasks.map((task, index) => {
        return (
          <div className="task-container" key={index}>
            <p>{task}</p>
            <button onClick={() => deleteTask(index)}>Delete</button>
          </div>
        );
      })}
    </div>
  );
}
