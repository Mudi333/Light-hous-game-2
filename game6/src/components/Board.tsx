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