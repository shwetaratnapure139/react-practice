
import { useState } from 'react'
import React from 'react'

function Product() {
    const [product,setProduct]=useState("car");


    const handleProduct=()=>{
        setProduct("bike")
    }
  return (
    <div>
      <h1>state in react js</h1>
      <h1>{product}</h1>
      <button onClick={handleProduct}>Change the product name</button>
    </div>
  )
}

export default Product
