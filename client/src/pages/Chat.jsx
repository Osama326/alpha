import React from "react";
import {useState,useRef,useEffect} from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";

export default function Chat(){

const [messages,setMessages]=useState([]);
const [input,setInput]=useState("");

const chatRef=useRef(null);


/* smart autoscroll */

useEffect(()=>{

const el=chatRef.current;

if(!el) return;

const nearBottom=
el.scrollHeight-el.scrollTop-el.clientHeight<120;

if(nearBottom){
el.scrollTop=el.scrollHeight;
}

},[messages]);


const sendMessage=async()=>{

if(!input.trim()) return;

const userMessage={
sender:"user",
text:input,
timestamp:new Date()
};

setMessages(prev=>[...prev,userMessage]);

setInput("");

try{

const res=await axios.post(
"http://localhost:5000/chat",
{message:userMessage.text}
);

const fullText=res.data.reply;

let current="";

const aiMessage={
sender:"ai",
text:"",
timestamp:new Date()
};

setMessages(prev=>[...prev,aiMessage]);

for(let char of fullText){

await new Promise(r=>setTimeout(r,10));

current+=char;

setMessages(prev=>{
const newMsgs=[...prev];
newMsgs[newMsgs.length-1].text=current;
return newMsgs;
});

}

}catch{
alert("Backend error");
}

};


const copyText=text=>{
navigator.clipboard.writeText(text);
};

const deleteMessage=index=>{
setMessages(prev=>prev.filter((_,i)=>i!==index));
};


return(

<div className="chat-layout">

<div className="chat-sidebar">

<h3>Chats</h3>

{messages.slice(0,5).map((m,i)=>(

<div key={i} className="sidebar-item">
{m.text.substring(0,30)}
</div>

))}

</div>


<div className="chat-page">

<div className="chat-header">
Ask Alpha
</div>


<div ref={chatRef} className="chat-messages">

{messages.map((msg,index)=>(

<div key={index}
className={`chat-bubble ${msg.sender}`}>

<ReactMarkdown>
{msg.text}
</ReactMarkdown>

<div className="timestamp">
{new Date(msg.timestamp).toLocaleTimeString()}
</div>

<div className="chat-actions">

<button onClick={()=>copyText(msg.text)}>
Copy
</button>

<button onClick={()=>deleteMessage(index)}>
Delete
</button>

</div>

</div>

))}

</div>


<div className="chat-input-area">

<input
value={input}
placeholder="Ask Alpha anything..."
onChange={(e)=>setInput(e.target.value)}
onKeyDown={(e)=>e.key==="Enter"&&sendMessage()}
/>

<button
className="send-btn"
onClick={sendMessage}
>
➤
</button>

</div>

</div>

</div>

)

}
