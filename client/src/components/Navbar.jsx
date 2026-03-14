import React from "react";
import { Link } from "react-router-dom";

export default function Navbar(){

return(

<div className="navbar">

<div className="logo">
Alpha
</div>

<div className="nav-links">

<Link className="nav-btn" to="/">Home</Link>

<Link className="nav-btn" to="/about">About</Link>

<Link className="nav-btn" to="/login">Login</Link>

</div>

</div>

)

}
