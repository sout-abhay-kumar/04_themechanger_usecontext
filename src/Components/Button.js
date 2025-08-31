import { useContext } from "react";
import ThemeContext from "../context/ThemeContext";

function Button() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <>
      <button
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        style={{
          background: theme === "light" ? "white" : "black",
          color: theme === "light" ? "black" : "white",
          cursor: PointerEvent,
          width: "100px",
          height: "35px",
          borderRadius: "20px",
        }}
      >
        Switch Theme
      </button>
    </>
  );
}

export default Button;
