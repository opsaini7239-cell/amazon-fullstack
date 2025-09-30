import React, { useState } from "react";
function Login() {
    const[productname,setProductname] = useState("");
    const[title,setTitle] = useState("");
const[ description,setDescription] = useState("");
const[discount,setDescount] = useState(""); 
const[stcok,setStock] = useState("");
const[category,setCategory] = useState("");
const[productimage,setProductimage] = useState("");
function sainiasd(e){
    e.preventDefault()
    alert('successfully ho gya');
    console.log('asjafkaf');
    console.log(ans);

}

return(

    <div style={{textAlign:"center"}}>
    <form onSubmit={sainiasd}>
        <input value={productname}
        placeholder="enter your productname"
       onChange={(e)=>setProductname(e.target.value)}></input> 
       <br/>
       <input value={title}
       placeholder="enter your title"
       onChange={(e)=>setTitle(e.target.value)}></input>
       <br/>
       <input value={description}
       placeholder="enter your description"
       onChange={(e)=>setDescription(e.target.value)}></input>
       <br/>
       <input value={discount}
       placeholder="enter your discount"
       onChange={(e)=>setDescount(e.target.value)}></input>
       <br/>
       <input value={stcok}
       placeholder="enter your stcok"
       onChange={(e)=>setStock(e.target.value)}></input>
       <br/>
       <input value={category}
       placeholder="enter your category"
       onChange={(e)=>setCategory(e.target.value)}></input>
       <br/>
       <input value={productimage}
       placeholder="enter your productimage"
       onChange={(e)=>setProductimage(e.target.value)}></input>
       <br/>
       <button type="submit">submit</button>

    </form>

    </div>

);
}
export default Login