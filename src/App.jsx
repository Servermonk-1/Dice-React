import React, { useState } from "react";

import dice1 from "./assets/dice1.png";
import dice2 from "./assets/dice2.png";
import dice3 from "./assets/dice3.png";
import dice4 from "./assets/dice4.png";
import dice5 from "./assets/dice5.png";
import dice6 from "./assets/dice6.png";

const App = () => {
  const [dice, setDice] = useState(1);
  const [dice2, setDice2] = useState(1);

  
  const diceImages = {
    1: dice1,
    2: dice2,
    3: dice3,
    4: dice4,
    5: dice5,
    6: dice6,
  };

  const rollDice = () => {
    setDice(Math.floor(Math.random() * 6) + 1);
    setDice2(Math.floor(Math.random() * 6) + 1);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        gap: "20px",
      }}
    >
      <h1>Ludo Dice Roller 🎲</h1>

      <div style={{ display: "flex", flexDirection: "row", gap: "20px" }}>
        <div>
          <p>First Dice: {dice}</p>
          <img style={{ width: "100px" }} src={diceImages[dice]} alt="Dice 1" />
        </div>
        <div>
          <p>Second Dice: {dice2}</p>
          <img
            style={{ width: "100px" }}
            src={diceImages[dice2]}
            alt="Dice 2"
          />
        </div>
      </div>

      <button
        style={{
          width: "200px",
          height: "50px",
          fontSize: "16px",
          cursor: "pointer",
        }}
        onClick={rollDice}
      >
        Roll Dice
      </button>
    </div>
  );
};

export default App;
