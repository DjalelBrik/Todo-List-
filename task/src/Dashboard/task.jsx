import { Circle, CircleCheck } from "lucide-react"
import "./task.css"

export default function Task({name,level,completed}){
    return(<div className="container">
     <div className="name"> 
        {completed ? <CircleCheck color="green" /> : <Circle />}
        <span>{name}</span>
     </div>
     <div className="status">
        <span>{level}</span>
     </div>
    </div>)
}