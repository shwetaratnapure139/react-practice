import { useState } from "react"
import Counter from "./Counter";
import Car from "./Car";
import Book from "./Book";

function App() {
const [fruit,setFruit]=useState("Apple");
const handleFruit=()=>{
  setFruit("Banana")
}
  return (
    <>
     <div>
      <h1>State in react</h1>
      <h1>{fruit}</h1>
      <button onClick={handleFruit}>change fruit name</button>
      <Counter/>
  <Car/>
<Book/>
     </div>
    </>
  )
}

export default App
