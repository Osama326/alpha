import React from "react";
import {useNavigate} from "react-router-dom";

export default function Home(){

const navigate=useNavigate();

return(

<div className="page-center">

<div className="home-box">

<h1>
Welcome to Alpha
</h1>

<p>
Your futuristic AI chatbot portal.
</p>

<button
className="login-style-btn"
onClick={()=>navigate("/chat")}
>
Ask Alpha
</button>

</div>

</div>

)

}
