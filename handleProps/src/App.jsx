import { useState } from "react"
import Student from "./Student"



function App() {

  const[student,setStudent]=useState()


  return (
    <>
    {student && <Student name={student}/>}
   
   <button  onClick={()=>setStudent("abc")}>Update Student Name</button>

    </>
  )
}

export default App
