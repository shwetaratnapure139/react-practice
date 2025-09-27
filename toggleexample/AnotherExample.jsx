import React, { useState } from 'react'
import User from './src/User';

const AnotherExample = () => {
    const[state,setState]=useState(true);
  return (
    <div>
        {
            state?<User/>:null
        }
      <button onClick={()=>setState(!state)}>Display</button>
    </div>
  )
}

export default AnotherExample
