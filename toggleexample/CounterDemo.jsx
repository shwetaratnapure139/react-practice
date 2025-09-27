import React, { useState } from 'react';

const CounterDemo = () => {
  const [count, setCount] = useState(0); // Direct Update
  const [counter, setCounter] = useState(0); // Functional Update

  // Direct Update Example
  const handleCount = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
    console.log("Direct Update:", count); // जुनी value दाखवेल
  };

  // Functional Update Example
  const handleCounter = () => {
    setCounter((prev) => prev + 1);
    setCounter((prev) => prev + 1);
    setCounter((prev) => prev + 1);
    console.log("Functional Update:", counter); // अजून जुनी दाखवेल, पण next render मध्ये बरोबर होईल
  };

  return (
    <div style={{ border: '1px solid black', fontWeight: 'bold', fontFamily: 'cursive', padding: '10px' }}>
      <h2>Count (Direct): {count}</h2>
      <h2>Counter (Functional): {counter}</h2>
      <button onClick={handleCount} style={{ backgroundColor: "black", color: "white", marginRight: "10px" }}>
        Direct Update (3 times)
      </button>
      <button onClick={handleCounter} style={{ backgroundColor: "black", color: "white" }}>
        Functional Update (3 times)
      </button>
    </div>
  );
};

export default CounterDemo;
