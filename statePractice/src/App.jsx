<<<<<<< HEAD
import { useState } from "react"
import Counter from "./Counter";



function App() {


  const[fruit,setFruit]= useState("Apple");

=======
// hook la import kela

import { useState } from "react"
import ChangeSate from "./ChangeSate";
import ChangeBike from "./changeBike";


function App() {
  const[fruit,setFruit]=useState("Apple")
>>>>>>> ba649cbb1e165fc4aefbb1c8c0f1c10af9fde549

  const handleFruit=()=>{
    setFruit("Banana");
  }

<<<<<<< HEAD


 
  return (
    <>
    <h1>State in React JS</h1>
     <h1>{fruit}</h1>
     <button onClick={handleFruit}>Click Here</button> 
     <Counter/>
=======
  return (
    <>
     <h1>This is for state example</h1>
     <h1>{fruit}</h1>
     <button onClick={handleFruit}>change the fruit name</button>

     <ChangeSate/>
   <ChangeBike/>
>>>>>>> ba649cbb1e165fc4aefbb1c8c0f1c10af9fde549
    </>
  )
}

export default App
