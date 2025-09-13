import { useState } from "react"
import Game from "./Game"
import Product from "../../stateExample/src/Product"




function App() {

  const [display,setDisplay] = useState(true)
  return (
    <>

  <h1>Toggle in React JS</h1>
  <button onClick={()=>setDisplay(!display)}>Toggle</button>
  {
    display ? <h1>Shweta</h1>:null
  }

<Game/>
<Product/>

    </>
  )
}

export default App
