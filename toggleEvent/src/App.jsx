// Toggle or Hide and Show in React
import { useState } from "react"
import Toggle from "./Toggle"


function App() {
  const[display,setDisplay]=useState(true)
  

  return (
    <>
    <h1>Toggle in React Js</h1>
    <button onClick={()=>setDisplay(!display)}>Toggle</button>
   {
    display?<h1>Shweta</h1>:<h2>User not define</h2>
   }
   <Toggle/>
  
     
    </>                     
  )
}

export default App
