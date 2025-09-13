import { useState } from 'react'


function App() {
  const name = "Shweta";
  const userObj={
    name:"Shweta",
    email:"shweta@gmail.com"
  }


  let x=10;
  let y=20;
  function fruit(){
    return "Apple"
  }


function sum(a,b){
return a+b
}
function operation(a,b,op){
  let result =0;
  if(op=="+"){
    return a+b;
  }
  else if(op=="-"){
    return a-b;
  }else{
    return a*b
  }
}
  return (
    <>
     <h1>JSX with Example</h1>
     <h1>{name?name:"user not found"}</h1>
     <h1>{x+y}</h1>
    <h1>{fruit()}</h1>
  <h1>{sum(10,100)}</h1>
<h1>{operation(20,10,"+")}</h1>
    </>
  )
}

export default App
