import "./boxTask.css";
import { Circle, Trash2, CircleCheck } from "lucide-react";

export default function Box({ id, name, level, completed, onDelete, tasks, setTasks }) {

  function handleToggle() {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  }

  return (
    <div className="container">
      <div className="name" onClick={handleToggle}>
        {completed ? <CircleCheck color="green" /> : <Circle />}
        <span>{name}</span>
      </div>

      <div className="Trash">
        <div className="status">
          <span>{level}</span>
        </div>
        <div onClick={onDelete}>
          <Trash2 color="red" />
        </div>
      </div>
    </div>
  );
}
