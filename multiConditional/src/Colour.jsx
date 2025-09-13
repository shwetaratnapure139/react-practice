import React, { useState } from "react";

const Colour = () => {
  const [color, setColor] = useState("blue"); // initial background color

  function handleColor() {
    // Cycle through colors
    if (color === "black") {
      setColor("white");
    } else if (color === "white") {
      setColor("blue");
    } else {
      setColor("black");
    }
  }

  return (
    <div
      style={{
        backgroundColor: color, // actual background color
        color: color === "black" ? "white" : "black", // text visible on dark bg
        height: "100vh", // full screen height
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        transition: "background-color 0.5s", // smooth transition
      }}
    >
      <h2>
        {color === "black"
          ? "The color is Black"
          : color === "white"
          ? "The color is White"
          : "The color is Blue"}
      </h2>

      <button
        onClick={handleColor}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          marginTop: "20px",
        }}
      >
        Change the color
      </button>
    </div>
  );
};

export default Colour;
