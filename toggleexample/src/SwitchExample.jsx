import { useState } from "react"

function SwitchExample(){
    const[switchs,setSwitch]=useState(false)
    return(
        <div>
         {
           switchs? <p style={{color:"red" }}>The text is Visibele</p>:null
         }
         <button onClick={()=> setSwitch(!switchs)}>The text is visible</button>
        </div>
    )
}
export default SwitchExample