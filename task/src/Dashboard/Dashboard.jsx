import "./Dashboard.css"
import Task from "./task"
import { ListFilter,CircleCheck } from "lucide-react";
export default function Dashboard({tasks}){
   const result = tasks.filter(task => task.completed).length;
   const percent = (result / tasks.length)*100;
return(
<>
<h1>Dashboard</h1>
<div className="box1">
 <div className="box-task1 Total-task1">
    <div>
    <p>Total Task</p>
    <span>{tasks.length}</span>
    </div>
    <div className="lucide1 list1"><ListFilter/></div>
 </div>
  <div className="box-task1 Completed1">
    <div>
    <p>Completed</p>
    <span>{result} ({percent})%</span></div>
    <div className="lucide1 check1"><CircleCheck/></div>
 </div>
</div>
<div className="Tasks1">
    <p>Recent Tasks</p>
{tasks.slice(-5).map(task => (
  <Task
    name={task.name}
    level={task.level}
    completed={task.completed}
  />
))}
   

</div>
</>
);
}