import { useState } from "react";
import Counter from "./Counter";


function App() {

  
const [fruit,setFruit]=useState("Apple");

const handleFruite=()=>{
  setFruit("Banana");
}
   
   





  return (
    <>
      <h2>State in React JS</h2>
  <h1>{fruit}</h1>
  <button onClick={handleFruite}>change fruit name</button>
  <Counter/>
    </>
  )
}

export default App
