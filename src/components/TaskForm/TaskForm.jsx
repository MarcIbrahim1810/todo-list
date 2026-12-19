import { useState } from "react";
export default function TaskForm({ setTasks }) {
  const [enteredTask, setEnteredTask] = useState("");
  function handleAddTask() {
    if (enteredTask.trim() === "") {
      return;
    }
    setTasks((prevTask) => [
      ...prevTask,
      { text: enteredTask.trim(), completed: false, id: Date.now() },
    ]);
    setEnteredTask("");
  }
  return (
    <>
      <div className="task-form">
        <input
          value={enteredTask}
          onChange={(event) => {
            setEnteredTask(event.target.value);
          }}
          className="task-input"
          placeholder="Enter a new task..."
        />
        <button className="add-button" onClick={handleAddTask}>
          Add Task
        </button>
      </div>
    </>
  );
}
