import React, { useState } from 'react';

function ColorBox() {
  const [color, setColor] = useState('red');

  return (
    <div>
      <div style={{ width: '100px', height: '100px', backgroundColor: color, margin: '10px' }}></div>
      <button onClick={() => setColor('blue')}>Blue</button>
      <button onClick={() => setColor('green')}>Green</button>
      <button onClick={() => setColor('red')}>Red</button>
    </div>
  );
}

export default ColorBox;
