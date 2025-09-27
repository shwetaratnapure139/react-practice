<<<<<<< HEAD
import { useState } from "react"



function App() {
 const[val,setval]=useState()

  return (
    <>
    <h1>Get Input field Value</h1>
    <input type="text" value={val} onChange={(event)=>setval(event.target.value)} placeholder="Enter Your Name" />
    <h1>{val}</h1>

    <button onClick={()=>setval("")}>Clear Value</button>
    </>
  )
}
=======
import React from "react"
import User from "./User"

function App() {
// let useName ="Shweta";
// let age =21;
// let email="abc@test.com"

let userObj={
  name:"abc",
  age:21,
  email:"abc@test.com"
}
let userObj2={
  name:"abc123",
  age:22,
  email:"abc22@test.com"
}

  return (
    <>
   {/* <User name="Shweta" age={21}/> */}
{/* <User name={useName} age={age} email={email}/> */}
<User user={userObj}/>
<User user={userObj2}/>
    </>
  )
  }
>>>>>>> ba649cbb1e165fc4aefbb1c8c0f1c10af9fde549

export default App
