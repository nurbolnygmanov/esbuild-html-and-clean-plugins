import React from "react";
import "./index.css";
import imgPath from "./assets/hamster.png";

export function App() {
  const [count, setCount] = React.useState(0);

  function throwError() {
    throw Error("This is a debugger test error!");
  }

  return (
    <div>
      <h1 className="header">Hello, React!!!!!!</h1>
      <p>You clicked {count} times</p>
      <img src={imgPath} width={200} alt="Hamster" />
      <button onClick={() => setCount(count + 1)}>Click me</button>
      <button onClick={throwError}>Run Debugger</button>
    </div>
  );
}
