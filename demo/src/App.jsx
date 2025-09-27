import React from "react"
import User from "./User"

function App() {
// let useName ="Shweta";
// let age =21;
// let email="abc@test.com"

let userObj={
  name:"abc",
  age:21,
  email:"abc@test.com"
}
let userObj2={
  name:"abc123",
  age:22,
  email:"abc22@test.com"
}

  return (
    <>
   {/* <User name="Shweta" age={21}/> */}
{/* <User name={useName} age={age} email={email}/> */}
<User user={userObj}/>
<User user={userObj2}/>
    </>
  )
  }

export default App
