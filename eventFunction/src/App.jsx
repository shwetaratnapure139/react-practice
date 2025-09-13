


function App() {

function callFun(){
  alert("function called")
}
const fruit=(name)=>{
  alert(name)
}
  return (
    <div>
     <h1>Event and Function call</h1>
    <button onClick={callFun}>Click Me</button>
    <button onClick={()=>fruit("banana")}>Banana</button>
    {/* or */}
    {/* <butt
    on onClick={function callFun(){
      alert("function called")

      
    }
    }>Click Me</butt> */}


    </div>
  )
}

export default App
