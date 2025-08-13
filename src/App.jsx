import React from "react";
import { useStorage } from "./useStorage";
import "./App.css";

export default  function App() {
  const [name, setName] = useStorage("username", "", "local");
  const [theme, setTheme] = useStorage("theme", "light", "session");

  return (
    <div className={`app ${theme}`}>
      <h1>Custom Storage Hook Demo</h1>

      <div className="card">
        <h2>👤 User Name (Local Storage)</h2>
        <input
          type="text"
          placeholder="Enter your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <p className="output">
          Output: <strong>{name || "No name entered"}</strong>
        </p>
      </div>

      <div className="card">
        <h2>🎨 Theme (Session Storage)</h2>
        <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          Toggle Theme
        </button>
        <p className="output">
          Current Theme: <strong>{theme}</strong>
        </p>
      </div>
    </div>
  );
}
