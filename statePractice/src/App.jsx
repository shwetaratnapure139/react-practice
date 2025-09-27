// hook la import kela

import { useState } from "react"
import ChangeSate from "./ChangeSate";
import ChangeBike from "./changeBike";


function App() {
  const[fruit,setFruit]=useState("Apple")

  const handleFruit=()=>{
    setFruit("Banana");
  }

  return (
    <>
     <h1>This is for state example</h1>
     <h1>{fruit}</h1>
     <button onClick={handleFruit}>change the fruit name</button>

     <ChangeSate/>
   <ChangeBike/>
    </>
  )
}

export default App
