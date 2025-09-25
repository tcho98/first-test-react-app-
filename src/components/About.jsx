// src/About.jsx
import React, { useState } from "react";

// Variante 1 : texte statique
function StaticAbout() {
  return <h1>I'm the about page!</h1>;
}

// Variante 2 : switch state
function ToggleAbout() {
  const [isOn, setIsOn] = useState(true);
  return (
    <div>
      <h2>{isOn ? "It's on!" : "It's rolling!"}</h2>
      <button className="switchBtn" onClick={() => setIsOn((prev) => !prev)}>
        Switch state
      </button>
    </div>
  );
}

// Variante 3 : input / print
function InputAbout() {
  const [inputValue, setInputValue] = useState("");
  const [printedValue, setPrintedValue] = useState("");

  const handlePrint = () => {
    setPrintedValue((prev) => (prev ? "" : inputValue));
  };

  return (
    <div>
      <input
        className="testInput"
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button className="printInputBtn" onClick={handlePrint}>
        Print input
      </button>
      {printedValue && <p>{printedValue}</p>}
    </div>
  );
}

// Composant principal qui affiche les 3 variantes
export default function About() {
  return (
    <div>
      <StaticAbout />
      <ToggleAbout />
      <InputAbout />
    </div>
  );
}
