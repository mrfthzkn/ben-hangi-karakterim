import { useState } from "react";
import { DECK } from "./deck";

export default function App() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);

  const card = DECK[index];

  return (
    <div style={{ padding: 24, fontFamily: "sans-serif" }}>
      <h1>Ben Hangi Karakterim?</h1>

      <p>
        <b>Soru:</b> {card.prompt}
      </p>

      <button
        onClick={() => {
          setScore((s) => s + 1);
          setIndex((i) => (i + 1) % DECK.length);
        }}
      >
        Doğru
      </button>

      <button
        style={{ marginLeft: 8 }}
        onClick={() => {
          setIndex((i) => (i + 1) % DECK.length);
        }}
      >
        Yanlış
      </button>

      <p style={{ marginTop: 16 }}>
        <b>Skor:</b> {score}
      </p>
    </div>
  );
}

