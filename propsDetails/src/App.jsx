import { useState } from 'react'
import User from './User'
import College from './College'

function App() {
  
  let userObject={
    name:"Shweta", 
    age:"29",
    email:"abc@gmail.com"
  }

  let userObject2={
    name:"abc",
    age:"30",
    email:"xyz@test.com"
  }

  let collegeNames=["IET","DU","IIT","NIT","MIT"]
  return (
    <>
 

 <User user={userObject}/>
 <User user={userObject2}/>

 <College/>
    </>
  )
}

export default App
