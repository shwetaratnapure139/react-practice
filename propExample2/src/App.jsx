//pass data one component 

import User from "./User"


function App() {
  let userName="Shweta";
  let age=29;
  let email="abc@test.com"




  return (
    <>
    <User name={userName} age={age} email={email}/>
    </>
  )
}

export default App
