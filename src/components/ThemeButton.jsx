import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext.jsx";

function ThemeButton() {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme}>
      Switch to {isDarkMode ? "Light" : "Dark"} Mode
    </button>
  );
}

export default ThemeButton;
