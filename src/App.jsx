import "./App.css";
import Header from "./components/Header/Header.jsx";
import TaskForm from "./components/TaskForm/TaskForm.jsx";
import Tasks from "./components/Tasks/Tasks.jsx";
import { useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  return (
    <>
      <Header />
      <TaskForm setTasks={setTasks} />
      <Tasks tasksData={tasks} setTasks={setTasks} />
    </>
  );
}

export default App;
