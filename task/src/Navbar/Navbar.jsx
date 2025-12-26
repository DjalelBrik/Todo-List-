import {Home,ListTodo } from "lucide-react"
import "./Navbar.css"
import { Link } from "react-router-dom";

export default function Navbar(){
    return(
        <nav >
        <Link to="/dashboard" className="link">
          <Home/>
          <p>Dashboard</p>
        </Link>
         <Link to="/task" className="link"> 
          <ListTodo/>
          <p>Tasks</p>
        </Link> 
     
        </nav>
    );
}