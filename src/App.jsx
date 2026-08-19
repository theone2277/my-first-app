import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="flex flex-col bg-red-500">
        <h1>Hello, Vite + React</h1>
        <p>
          <button onClick={() => setCount((count) => count + 1)}>Count is {count}</button>
        </p>
      </div>
    </>
  );
}

export default App;
