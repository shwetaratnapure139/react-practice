

function App() {

  const userObj ={
    name:"shweta",
    email:"shweta@test.com",
    age:29
  }
 let path="https://images.unsplash.com/photo-1559329006-0fff52532ddd?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  const userArray=["sam","peter","bruce"]
const name ="Shweta";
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
  }else if(op=="-"){
    return a-b;

  }else{
    return a*b
  }
}
  return (
    <>
    <div>
      <h1>JSX with Curly Braces</h1>
      <h1>{name?name:"user not found"}</h1>
      <h1>{x+y}</h1>
      <h1>{fruit()}</h1>
      <h1>{sum(10,100)}</h1>
      <h1>{operation(20,10,"")}</h1>
      <h1>{userObj.email}</h1>
      <h1>{userArray[0]}</h1>
      <input type="text" value={name} id="shweta"  />
      <img src={path}  />
    </div>
   
    </>
  )
}

export default App
