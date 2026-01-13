import Home from "./Home";
import { Link } from "react-router-dom";


export default function Navbar(){
    return(
        <div>
            <h1>LoGo</h1>
            <Link to="/" > Home</Link>

        </div>
    )
}