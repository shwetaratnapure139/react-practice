import { useState } from "react";

const CounterExample = () => {
    const [counter, setCounter] = useState(0);

    return (

        <div>
            <hr />
            <h1> Another Counter Example</h1>
            <h2>Counter Increase: {counter}</h2>
            <button onClick={() => setCounter(counter + 1)}>Counter Increase</button>
            <button onClick={() => setCounter(counter - 1)}>Counter Decrease</button>
            
        </div>
    )

}

export default CounterExample;