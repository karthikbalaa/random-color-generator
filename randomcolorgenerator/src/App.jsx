import { useState } from "react";

export default function App() {
  const [color, setColor] = useState("#ffffff");

  function generateRandomColor() {
    const letters = "0123456789ABCDEF";
    let randomColor = "#";

    for (let i = 0; i < 6; i++) {
      randomColor += letters[Math.floor(Math.random() * 16)];
    }

    setColor(randomColor);
  }

  return (
    <div className="container" style={{ backgroundColor: color }}>
      <h1>🎨 Random Color Generator</h1>

      <p className="color-code">{color}</p>

      <button onClick={generateRandomColor}>
        Generate Random Color
      </button>
    </div>
  );
}
