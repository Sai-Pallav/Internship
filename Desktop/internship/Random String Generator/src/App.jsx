import React, { useState, useCallback, useEffect } from "react";
import { FaRegCopy } from "react-icons/fa6";
import "./App.css";

export default function App() {
  const [length, setLength] = useState(10);
  const [randomString, setRandomString] = useState("");

  const generateString = useCallback((len) => {
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()-_=+[]{};:,.<>?";
    let result = "";
    for (let i = 0; i < len; i++) {
      result += characters.charAt(
        Math.floor(Math.random() * characters.length)
      );
    }
    return result;
  }, []);

  useEffect(() => {
    setRandomString(generateString(length));
  }, [generateString]);

  const handleGenerate = () => {
    setRandomString(generateString(length));
  };

  const handleLengthChange = (e) => {
    let raw = Number(e.target.value);
    if (!Number.isFinite(raw) || raw < 4) raw = 4;
    if (raw > 50) raw = 50;
    setLength(raw);
  };

  return (
    <div className="app-root">
      <div className="card">
        <h1 className="title">🎲 Random String Generator</h1>
        <div className="output-row">
          <input
            className="output-input"
            readOnly
            value={randomString}
            onFocus={(e) => e.target.select()}
          />
          <button
            className="btn small"
            onClick={() => navigator.clipboard?.writeText(randomString)}
          >
            <FaRegCopy />
          </button>
        </div>
        <div className="controls">
          <label className="label">Length</label>
          <input
            className="length-input"
            type="number"
            min="4"
            max="50"
            value={length}
            onChange={handleLengthChange}
          />
        </div>
        <div className="actions">
          <button className="btn" onClick={handleGenerate}>
            Generate New String
          </button>
        </div>
      </div>
    </div>
  );
}
