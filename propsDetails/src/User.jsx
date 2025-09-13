function User({user}){
    return(
        
        <div>
            <h1>User Component</h1>
            <h1>Name:{user.name}</h1>
            <h2>Age:{user.age}</h2>
            <h3>Email:{user.email}</h3>
            <hr/>
        </div>
    )
}
export default User
