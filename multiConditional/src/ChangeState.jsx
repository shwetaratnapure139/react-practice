import React, { useState } from "react";

const ChangeState = () => {
  const [state, setState] = useState(0);

  function setCounter() {
    // Increment state by 1 on each click
    setState(prevState => prevState + 1);
  }

  return (
    <div>
      <h2>
        {state === 0
          ? "State is 0"
          : state === 1
          ? "State is 1"
          : `The state is ${state}`}
      </h2>

      <button onClick={setCounter}>Change the State</button>
    </div>
  );
};

export default ChangeState;

