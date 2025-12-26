import { useRef } from "react";
import "./Task.css";
import Box from "./boxTask";

export default function TaskPage({ tasks, setTasks }) {
  const taskRef = useRef(null);
  const levelRef = useRef(null);
  const count = useRef(1);

  function Handleclick() {
    const TaskName = taskRef.current.value.trim();
    const TaskLevel = levelRef.current.value;

    if (!TaskName) return; 

    setTasks((prev) => [
      ...prev,
      {
        id: count.current,
        name: TaskName,
        level: TaskLevel,
        completed: false, 
      },
    ]);

    count.current++;
    taskRef.current.value = "";
    levelRef.current.value = "Easy";
  }

  function HandleDelete(id) {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }

  return (
    <div className="page">
      <h1>Tasks</h1>

      <div className="add-bar">
        <input placeholder="Add a new task..." ref={taskRef} />
        <select ref={levelRef}>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
        <button onClick={Handleclick}>+ Add Task</button>
      </div>

      <div>
        {tasks.map((task) => (
          <Box
            key={task.id}
            id={task.id}
            name={task.name}
            level={task.level}
            completed={task.completed}
            tasks={tasks}
            setTasks={setTasks}
            onDelete={() => HandleDelete(task.id)}
          />
        ))}
      </div>
    </div>
  );
}
