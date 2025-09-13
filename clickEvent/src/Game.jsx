import React from 'react'
import { useState } from 'react'
function Game() {
    const [game,setGame] = useState("PubG");

    const playGame=()=>{
        setGame("COC")
    }
  return (
    <div>
      <h1>State in React JS</h1>
      <h1>{game}</h1>
      <button onClick={playGame}>Change  Game Name</button>
    </div>
  )
}

export default Game
