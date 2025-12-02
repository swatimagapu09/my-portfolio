import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";


 function Navbar(){
    return(
    <nav className="navbar">
        <div className="nav-left">
            <h2 className="logo">Swati Bandaru</h2>
        </div>
       <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/skills">Skills</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/contact">Contact</Link></li>
       </ul>
    </nav>
   
    );
}
export default Navbar;