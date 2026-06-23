import React, { useState } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <div className="main">
      <div className="container">
        <h1>COUNTER APP</h1>

        <div className="count-box">
          <h2>{count}</h2>
        </div>

        <div className="buttons">
          <button className="increment" onClick={increment}>
            INCREMENT
          </button>

          <button className="decrement" onClick={decrement}>
            DECREMENT
          </button>

          <button className="reset" onClick={reset}>
            RESET
          </button>
        </div>

        <p>Counter will not go below 0.</p>
      </div>
    </div>
  );
}

export default App;