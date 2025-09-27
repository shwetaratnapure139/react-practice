import { useState } from "react"

function ToggleText(){
    const[state,setState]=useState(false)
    return(
      <div>
        <hr/>
        {state&&<p>The Message is display</p>}
      <button onClick={()=>setState(!state)}>Show Button</button>
      
      </div>
    )
}
export default ToggleText;