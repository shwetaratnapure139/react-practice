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

export default App
