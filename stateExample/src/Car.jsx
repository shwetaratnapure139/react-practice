import React, { useState } from 'react'



function Car() {
    const [car,setCar]=useState("Sedan")

   

    const handleCar=()=>{
setCar("Maruti");
    }
  return (
    <>
<h1>Change the car name inside </h1>
<h1>{car}</h1>
<button onClick={handleCar}></button>
    </>
  )
}

export default Car
