import React from "react"
function User({user}){

    return(
        <>
        {/* <h1>Name:{name}</h1>
        <h1>Age:{age}</h1>
        <h1>Email:{email}</h1> */}
        <h1>{user.name}</h1>
        <h1>{user.age}</h1>
        <h1>{user.email}</h1>
        <hr/>
        </>
    )
}

export default User