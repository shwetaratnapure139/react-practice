import { useState } from 'react'
import Colour from './Colour';
import ChangeState from './ChangeState';
import Changetxt from './Changetxt';



function App() {



 const [status, setStatus] = useState("pending");



 function handleClick(){
  if(status==="pending"){
    setStatus("success")
  }else if(status === "success"){
    setStatus("error")
  }else{
    setStatus("pending")
  }
 }
  return (
    <>
    <Colour/>
    <ChangeState/>
    <Changetxt/>
      <h2>
        {
          status === "success"
          ? "Data loaded successfully!"
          :status === "pending"
          ? "Loading Data....."
          :"Error"
        }
      </h2>
      <button onClick={handleClick}>Change the state</button>
      
    </>
  )
}

export default App
