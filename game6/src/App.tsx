import React, { useState } from "react";


import "./index.css";
import { Board } from "./components/Board";
import { Score } from "./components/score";


export default function App() {
const WHITE = "#ffffff";
const BLACK = "#000000";
const [cells, setCells] = useState<string[]>(Array(9).fill(WHITE));
const [clicks, setClicks] = useState(0);


function getNeighborIndices(i: number): number[] {
  const row = Math.floor(i / 3);
  const col = i % 3;
  const idx = (r: number, c: number) => r * 3 + c;

  const candidates: number[] = [];
  for (let r = row - 1; r <= row + 1; r++) {
    for (let c = col - 1; c <= col + 1; c++) {
      if (r === row && c === col) continue; // skip the clicked cell
      if (r >= 0 && r < 3 && c >= 0 && c < 3) candidates.push(idx(r, c));
    }
  }
  return candidates; // up to 8 neighbors
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function handleCellClick(index: number) {
  const neighbors = getNeighborIndices(index);
  const chosen = shuffle(neighbors).slice(0, 3);

  setCells((prev) => {
    const next = [...prev];
    for (const j of chosen) {
      next[j] = next[j] === WHITE ? BLACK : WHITE; // flip color
    }
    return next;
  });
  setClicks((c) => c + 1);
}


function resetAll() {
setCells(Array(9).fill(WHITE));
setClicks(0);
}


function randomizeAll() {
  setCells(Array.from({ length: 9 }, () => (Math.random() < 0.5 ? WHITE : BLACK)));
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



