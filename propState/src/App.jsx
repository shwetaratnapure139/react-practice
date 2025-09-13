import { useState } from 'react';
import College from './College';
import Student from './Student';

function App() {
  let collegeNames = ['IET', 'DU', 'IIT', 'NIT', 'MIT'];
  const [student, setStudent] = useState("sam");

  return (
    <>
      <College name={collegeNames[3]} />
      <Student name={student} />
    </>
  );
}

export default App;
