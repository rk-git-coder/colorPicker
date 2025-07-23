
import React, { useState } from 'react';

function ColorPicker() {
  const [color, setColor] = useState('#000000');
  const [history, setHistory] = useState([]);

  const handleChange = (e) => {
    const selectedColor = e.target.value;
    setColor(selectedColor);
    setHistory([selectedColor, ...history.slice(0, 4)]);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(color);
    alert(`Copied: ${color}`);
  };

  return (
    <div className="color-picker">
      <input type="color" value={color} onChange={handleChange} />
      <p>Selected Color: <span style={{ fontWeight: 'bold' }}>{color}</span></p>
      <button onClick={copyToClipboard}>Copy Color Code</button>

      <div className="history">
        <h3>Color History</h3>
        <div className="history-list">
          {history.map((col, index) => (
            <div key={index} className="history-box" style={{ backgroundColor: col }}></div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ColorPicker;
