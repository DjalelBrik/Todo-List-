import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard/Dashboard";
import TaskPage from "./Task/Task";
import Navbar from "./Navbar/Navbar";
import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard tasks={tasks} />} />
        <Route path="/dashboard" element={<Dashboard tasks={tasks} />} />
        <Route
          path="/task"
          element={<TaskPage tasks={tasks} setTasks={setTasks} />}
        />
      </Routes>
    </BrowserRouter>
  );
}
