import { useState } from "react"
import User from "./User"

function App() {
 

  const[display,setDisplay]=useState(true)

  return (
    <>
     <h1>Toggle in React</h1>
     <button onClick={()=>setDisplay(!display) }>Toggle</button>
     {/* {
      display?<h1>Shweta</h1>:<h1>User not Found</h1>
     } */}


     {
      display?<User/>:<h1>No User</h1>
     }
  
    </>
  )
}

export default App
