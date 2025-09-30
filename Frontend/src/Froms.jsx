import React from "react";
import { useState } from "react";

function Froms() {

    const[name,setName] = useState("");
    const[email,setEmail] = useState("");
    const[password,setPassword] = useState("");
    const[phoneNumber,setPhoneNumber] = useState("");
    const[user,setUser] = useState("");
    function sanihgl(e){
    e.preventDefault();
    //date backend tk le jane k liye 
    //axios ka use krte hai
    //axios  do tarike se data bhejta hai get and post 
    // get request me data body me jata hai 
    // axios.post(url,data)
    // axios.get(url)
    const ans = axios.post('http://localhost:8000/api/register',{
        name, email , password,phoneNumber
    });
    console.log("data aa gya",ans.data);
    setUser(ans.data)
    // save a token in local stroage (token fetch from backend )
    localStorage.setItem('token',ans.data.token);
    alert('successfully ho gya')
    
}


    return(

<div style={{textAlign:"center"}}>
    <form onSubmit={sanihgl}>
      <input value={name}
        placeholder="enter your name"
       onChange={(e)=>setName(e.target.value)}></input> 
       <br/>
        <input value={email}
        placeholder="enter your email"
       onChange={(e)=>setEmail(e.target.value)}></input> 
       <br/>
        <input value={password}
        placeholder="enter your password"
       onChange={(e)=>setPassword(e.target.value)}></input> 
       <br/>
       <input value={phoneNumber}
        placeholder="enter your phoneNumber"
       onChange={(e)=>setPhoneNumber(e.target.value)}></input> 
       <br/>
       <button type="submit">submit</button>
       
    </form>
</div>

    );
}
export default Froms;