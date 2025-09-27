import { useState } from "react";

const ChangeSate=()=>{
    const[name,setName]=useState({colour:"red",car:"tarzon"});

    const changeColor=()=>{
        setName({...name,colour:"Blue"})
    }
    const changeCar=()=>{
        setName({...name,car:"maruti"})
    }
    return(
        <>
        <h1>{name.colour}</h1>
        <h1>{name.car}</h1>
        <button onClick={changeColor}>Change Color</button>
        <button onClick={changeCar}>change Car</button>
        </>
    )
}
export default ChangeSate;