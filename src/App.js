import React, { useContext } from "react";
import "./App.css";
import { ThemeContext } from "./context/ThemeContext";
import ThemeButton from "./components/ThemeButton";

function App() {
  const { isDarkMode } = useContext(ThemeContext);

  return (
    <div className={isDarkMode ? "app dark" : "app light"}>
      <div className="container">
        <h1>{isDarkMode ? "Dark Mode" : "Light Mode"}</h1>
        <p>React Context API to manage the theme.</p>
        <ThemeButton />
      </div>
    </div>
  );
}

export default App;
