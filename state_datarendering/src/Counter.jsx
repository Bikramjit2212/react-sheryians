import React, { useState } from "react";

const Counter = () => {
    console.log("Render");
    
  let [count, setCount] = useState(0);

  return (
    <div>
      <h1>Count is {count}</h1>
      <button
        onClick={() => {
          setCount((prev) => prev+1)
          setCount((prev) => prev+1)
          setCount((prev) => prev+1)
        }}
      >
        Inc
      </button>
    </div>
  );
};

export default Counter;
