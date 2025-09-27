import React, { useState } from 'react';

const ShapeChange = () => {
  const [isCircle, setIsCircle] = useState(false);

  return (
    <div
      onClick={() => setIsCircle(!isCircle)} // div वर click केल्यावर state उलटेल
      style={{
        width: '150px',
        height: '150px',
        backgroundColor: 'black',
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: isCircle ? '50%' : '0', // जर true असेल तर circle
        cursor: 'pointer',
      }}
    >
      {/* {isCircle ? 'Circle' : 'Square'} */}
    </div>
  );
};

export default ShapeChange;

