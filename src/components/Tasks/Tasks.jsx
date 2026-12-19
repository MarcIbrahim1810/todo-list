import { useState } from "react";

export default function Tasks({ tasksData, setTasks }) {
  const [editText, setEditText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("all");

  function handleEditTask(id) {
    const taskToEdit = tasksData.find((task) => task.id === id);
    setEditingId(id);
    setEditText(taskToEdit.text);
  }

  function handleDeleteTask(id) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  }

  function handleToggleTask(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function handleSaveTask() {
    if (!editText.trim()) return;

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === editingId ? { ...task, text: editText.trim() } : task,
      ),
    );

    setEditingId(null);
    setEditText("");
  }

  function handleCancelEdit() {
    setEditingId(null);
    setEditText("");
  }

  const filteredTasks = tasksData.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const remainingTasks = tasksData.filter((task) => !task.completed).length;

  return (
    <>
      <div className="filter-buttons">
        <button
          className={
            filter === "all" ? "filter-button active" : "filter-button"
          }
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={
            filter === "active" ? "filter-button active" : "filter-button"
          }
          onClick={() => setFilter("active")}
        >
          Active
        </button>
        <button
          className={
            filter === "completed" ? "filter-button active" : "filter-button"
          }
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
      </div>
      <p className="task-counter">{remainingTasks} tasks remaining</p>
      <ul className="tasks-list">
        {filteredTasks.map((task) => (
          <li
            key={task.id}
            className="task--item"
            style={{
              textDecoration: task.completed ? "line-through" : "none",
            }}
          >
            {editingId === task.id ? (
              <input
                value={editText}
                onChange={(event) => setEditText(event.target.value)}
              />
            ) : (
              task.text
            )}

            <div className="task-buttons">
              <button
                className="delete-button"
                onClick={() => handleDeleteTask(task.id)}
              >
                Delete
              </button>

              <button
                className="complete-button"
                onClick={() => handleToggleTask(task.id)}
              >
                Complete
              </button>

              <button
                className="edit-button"
                onClick={() => handleEditTask(task.id)}
              >
                Edit
              </button>

              {editingId === task.id && (
                <button className="save-button" onClick={handleSaveTask}>
                  Save
                </button>
              )}

              {editingId === task.id && (
                <button className="cancel-button" onClick={handleCancelEdit}>
                  Cancel
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
