import { useState } from "react";


function SectionToggle(){
    const[show,setShow]=useState(false);

    return(
        <div>
           <button onClick={()=>setShow(!show)}>Toggle Section</button>
           {show && <div style={{ border: '1px solid black', padding: '10px' ,backgroundColor:"orange",color:"white"}}> ^ Open This section is visible</div>}
    </div>
    )
}
export default SectionToggle;