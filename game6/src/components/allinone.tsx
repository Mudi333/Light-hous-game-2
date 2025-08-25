import React, { useState } from "react";
import Board from "./Board";
import Score from "./Score";
import "./index.css";

export default function App() {
  const NEUTRAL = "#e5e7eb";
  const [cells, setCells] = useState(Array(9).fill(NEUTRAL));
  const [clicks, setClicks] = useState(0);

  const PALETTE = [
    "#ef4444", "#f97316", "#f59e0b", "#10b981",
    "#22d3ee", "#3b82f6", "#8b5cf6", "#ec4899", "#84cc16"
  ];

  function randomColor(exclude?: string) {
    const options = exclude ? PALETTE.filter((c) => c !== exclude) : PALETTE;
    return options[Math.floor(Math.random() * options.length)];
  }

  function handleCellClick(index: number) {
    setCells((prev) => {
      const next = [...prev];
      next[index] = randomColor(prev[index]);
      return next;
    });
    setClicks((c) => c + 1);
  }

  function resetAll() {
    setCells(Array(9).fill(NEUTRAL));
    setClicks(0);
  }

  function randomizeAll() {
    setCells(Array.from({ length: 9 }, () => randomColor()));
    setClicks(0);
  }

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Nine Squares</h1>
        <Board cells={cells} onCellClick={handleCellClick} />
        <Score clicks={clicks} onReset={resetAll} onRandomize={randomizeAll} />
      </div>
    </div>
  );
}

// Board.tsx
export function Board({ cells, onCellClick }: { cells: string[]; onCellClick: (i: number) => void }) {
  return (
    <div className="grid">
      {cells.map((color, i) => (
        <button
          key={i}
          onClick={() => onCellClick(i)}
          className="square"
          style={{ backgroundColor: color }}
        />
      ))}
    </div>
  );
}

// Score.tsx
export function Score({ clicks, onReset, onRandomize }: { clicks: number; onReset: () => void; onRandomize: () => void }) {
  return (
    <div className="footerRow">
      <div className="clicks">Clicks: <strong>{clicks}</strong></div>
      <div className="actions">
        <button onClick={onRandomize} className="btn primary">Randomize</button>
        <button onClick={onReset} className="btn">Reset</button>
      </div>
    </div>
  );
}

// /* index.css */
// .page {
//   min-height: 100vh;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   background: #f1f5f9;
//   padding: 24px;
//   box-sizing: border-box;
// }

// .card {
//   width: min(92vw, 420px);
//   background: white;
//   border-radius: 20px;
//   box-shadow: 0 10px 25px rgba(2, 6, 23, 0.08);
//   padding: 16px;
// }

// .title {
//   margin: 0 0 12px 0;
//   color: #0f172a;
//   font-weight: 800;
//   font-size: 22px;
//   letter-spacing: 0.2px;
// }

// .grid {
//   display: grid;
//   grid-template-columns: repeat(3, 1fr);
//   gap: 12px;
//   margin-bottom: 14px;
// }

// .square {
//   width: 100%;
//   aspect-ratio: 1;
//   border-radius: 16px;
//   border: 1px solid #e2e8f0;
//   box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.25);
//   cursor: pointer;
//   transition: transform 120ms ease, filter 120ms ease;
// }

// .footerRow {
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   gap: 8px;
// }

// .clicks {
//   color: #475569;
//   font-size: 14px;
// }

// .actions {
//   display: flex;
//   gap: 8px;
// }

// .btn {
//   padding: 8px 12px;
//   border-radius: 12px;
//   background: #0f172a;
//   color: white;
//   border: none;
//   cursor: pointer;
// }

// .btn.primary {
//   background: #0369a1;
// }
