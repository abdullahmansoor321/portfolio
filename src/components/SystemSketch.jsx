import { architectures } from "@/data/architectures";

// Single-stroke lettering drawn on a small 6 × 9 grid.
const letters = {
  A:"M0 9 3 0 6 9 M1 6 5 6", B:"M0 9 0 0 Q7 -1 5 4 L1 4 Q8 4 5 8 L0 9",
  C:"M6 1 Q0 -2 0 5 Q0 11 6 8", D:"M0 9 0 0 Q7 -1 6 5 Q6 9 0 9",
  E:"M6 0 0 0 0 9 6 9 M0 4 5 4", F:"M0 9 0 0 6 0 M0 4 5 4",
  G:"M6 1 Q0 -2 0 5 Q0 10 6 8 L6 5 3 5", H:"M0 0 0 9 M6 0 6 9 M0 4 6 4",
  I:"M1 0 5 0 M3 0 3 9 M1 9 5 9", J:"M1 0 6 0 6 7 Q5 11 0 8",
  K:"M0 0 0 9 M6 0 0 5 6 9", L:"M0 0 0 9 6 9",
  M:"M0 9 0 0 3 5 6 0 6 9", N:"M0 9 0 0 6 9 6 0",
  O:"M3 0 Q-1 0 0 5 Q0 10 4 9 Q7 8 6 3 Q6 0 3 0",
  P:"M0 9 0 0 Q7 -1 6 3 Q6 5 0 5", Q:"M3 0 Q0 0 0 5 Q0 9 3 9 Q7 9 6 3 Q6 0 3 0 M4 7 7 10",
  R:"M0 9 0 0 Q7 -1 6 3 Q6 5 0 5 M3 5 6 9", S:"M6 1 Q0 -2 0 2 Q0 4 4 5 Q8 7 5 9 Q2 10 0 8",
  T:"M0 0 6 0 M3 0 3 9", U:"M0 0 0 6 Q0 10 3 9 Q6 9 6 5 L6 0",
  V:"M0 0 3 9 6 0", W:"M0 0 1 9 3 5 5 9 6 0", X:"M0 0 6 9 M6 0 0 9",
  Y:"M0 0 3 5 6 0 M3 5 3 9", Z:"M0 0 6 0 0 9 6 9",
  "/":"M5 0 1 9", "-":"M1 5 5 5", ".":"M3 8 3 9", "+":"M0 5 6 5 M3 2 3 8"
};

const positions = { A:[12,18], B:[244,18], C:[476,18], D:[12,164], E:[244,164], F:[476,164] };

function Lettering({ label, x, y }) {
  const chars = label.toUpperCase().split("");
  const scale = Math.min(1.55, 150 / (chars.length * 8));
  return <g transform={`translate(${x + 86 - chars.length * 8 * scale / 2} ${y}) scale(${scale})`} fill="none" stroke="currentColor" strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round">
    {chars.map((c,i) => letters[c] && <path key={i} d={letters[c]} transform={`translate(${i*8} ${i%3 === 1 ? .45 : 0})`}/>)}
  </g>;
}

function connection(from, to) {
  const [x1,y1] = positions[from], [x2,y2] = positions[to];
  if (y1 === y2) {
    if (Math.abs(x2 - x1) > 232) {
      const lane = y1 < 100 ? 4 : 230;
      const edge = y1 < 100 ? y1 : y1 + 52;
      return `M${x1+86} ${edge} L${x1+86} ${lane} Q${(x1+x2)/2+86} ${lane+1} ${x2+86} ${lane} L${x2+86} ${edge}`;
    }
    const forward = x2 > x1;
    const start = x1 + (forward ? 172 : 0), end = x2 + (forward ? 0 : 172);
    return `M${start} ${y1+27} Q${(start+end)/2} ${y1+23} ${end} ${y2+27}`;
  }
  if (x1 === x2) {
    const down = y2 > y1;
    const start = y1 + (down ? 52 : 0), end = y2 + (down ? 0 : 52);
    return `M${x1+86} ${start} Q${x1+89} ${(start+end)/2} ${x2+86} ${end}`;
  }
  const down = y2 > y1;
  const start = y1 + (down ? 52 : 0), end = y2 + (down ? 0 : 52);
  const mid = (start+end)/2;
  return `M${x1+86} ${start} L${x1+87} ${mid} Q${(x1+x2)/2+86} ${mid-3} ${x2+86} ${mid} L${x2+86} ${end}`;
}

export default function SystemSketch({ id, title }) {
  const diagram = architectures[id];
  if (!diagram) return null;
  return <figure className="system-sketch">
    <div className="sketch-scroll" role="region" aria-label={`${title} architecture drawing`} tabIndex={0}>
      <svg viewBox="0 0 660 234" role="img" aria-label={`${title} system architecture. ${diagram.caption}`}>
        <defs><marker id={`arrow-${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1 9 5 1 9" fill="none" stroke="currentColor" strokeWidth="1.5"/></marker></defs>
        <g className="sketch-edges" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {diagram.edges.map(edge => <path key={edge} d={connection(edge[0],edge[1])} markerEnd={`url(#arrow-${id})`}/>)}
        </g>
        {["A","B","C","D","E","F"].map((key,i) => {
          const [x,y] = positions[key];
          return <g key={key} transform={`translate(${x} ${y})`}>
            <path className="sketch-box" d="M2 3 Q77 0 170 2 L171 50 Q89 53 1 50 Z"/>
            <path className="sketch-echo" d="M4 5 Q80 3 166 4 M169 8 168 47"/>
            <Lettering label={diagram.nodes[i]} x={0} y={10}/>
            <text className="sketch-note" x="86" y="41" textAnchor="middle">{diagram.notes[i]}</text>
          </g>;
        })}
      </svg>
    </div>
    <figcaption>{diagram.caption}</figcaption>
  </figure>;
}
