import React, { useState } from "react";

export default function ToggleExample() {
  // Step 1: Create state for visibility
  const [isVisible, setIsVisible] = useState(false);

  // Step 2: Toggle function
  const toggleHandler = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      {/* Button to toggle */}
      <button 
        onClick={toggleHandler}
        style={{
          padding: "10px 20px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        {isVisible ? "Hide Text" : "Show Text"}
      </button>

      {/* Step 3: Conditional Rendering */}
      {isVisible && (
        <p style={{ marginTop: "20px", fontSize: "18px", color: "blue" }}>
          🎉 Hello, I am visible now!
        </p>
      )}
    </div>
  );
}
