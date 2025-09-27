import { useState } from "react";

const ChangeBike=()=>{

    const[state,setState]=useState("Shine");

    const handleState=()=>{
        setState("Avenger");
    }
    return(
        <>
<h1>Change the state value</h1>
<h2>{state}</h2>
<button onClick={handleState}>change the bike name</button>
        </>
    )
}
export default ChangeBike;