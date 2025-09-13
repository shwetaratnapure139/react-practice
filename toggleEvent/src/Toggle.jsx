import React, { useState } from 'react'
import User from './User'

function Toggle() {
    const [display,setDisplay]=useState(true)
  return (
    <div>
        <h1>Toggle in React Js</h1>
        <button onClick={()=>setDisplay(!display)}>Toggle</button>
      {
        display? <User/> :null
      }
    </div>
  )
}

export default Toggle
