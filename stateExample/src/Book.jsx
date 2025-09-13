// Book.jsx
import React, { useState } from "react";

function Book() {
  const [book, setBook] = useState("fiction");

  const handleBook = () => {
    setBook("non-fiction"); // Changed this to see a real effect
  }

  return (
    <>
      <h1>State in React JS</h1>
      <h1>{book}</h1>
      <button onClick={handleBook}>Change Book Type</button>
    </>
  );
}

export default Book;
