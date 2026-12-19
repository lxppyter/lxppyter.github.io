// Letters drawn for the hero: 100 units tall, strokes 16 thick, and never
// quite complete. Each string is one separate piece of a letter.
const LETTERS = {
  C: ['0,0 100,0 100,16 16,16 16,76 0,76', '0,84 100,84 100,100 0,100'],
  E: ['0,0 100,0 100,16 0,16', '0,42 78,42 78,58 0,58', '0,84 100,84 100,100 0,100'],
  G: ['0,0 100,0 100,16 16,16 16,84 84,84 84,58 56,58 56,42 100,42 100,100 0,100'],
  H: ['0,0 16,0 16,100 0,100', '24,42 84,42 84,0 100,0 100,100 84,100 84,58 24,58'],
  I: ['0,0 16,0 16,100 0,100'],
  J: ['84,0 100,0 100,100 24,100 24,84 84,84', '0,58 16,58 16,100 0,100'],
  M: ['0,0 100,0 100,100 84,100 84,16 16,16 16,100 0,100', '42,24 58,24 58,72 42,72'],
  N: ['0,30 16,30 16,100 0,100', '0,0 20,0 100,100 80,100', '84,0 100,0 100,70 84,70'],
  O: ['0,0 76,0 76,16 16,16 16,100 0,100', '84,0 100,0 100,100 24,100 24,84 84,84'],
  R: ['0,24 16,24 16,100 0,100', '0,0 100,0 100,58 26,58 26,42 84,42 84,16 0,16', '42,66 64,66 100,100 78,100'],
  S: ['0,0 100,0 100,16 16,16 16,42 66,42 66,58 0,58', '84,50 100,50 100,100 0,100 0,84 84,84'],
  T: ['0,0 100,0 100,16 0,16', '42,24 58,24 58,100 42,100'],
  U: ['0,0 16,0 16,84 100,84 100,100 0,100', '84,0 100,0 100,76 84,76'],
  Y: ['0,0 16,0 16,42 84,42 84,0 100,0 100,58 0,58', '42,66 58,66 58,100 42,100'],
  '.': ['0,84 16,84 16,100 0,100'],
  ' ': [],
};
const WIDTHS = { I: 16, '.': 16, ' ': 16 };
const GAP = 22;
const EDGE = 3; // Room for the outline, which is drawn on the edge

/** One line of text in the cut letters. Screen readers get the plain text. */
const CutText = ({ children: text }) => {
  let x = 0;
  const letters = [...text].map((letter, i) => {
    const left = x;
    x += (WIDTHS[letter] ?? 100) + GAP;
    return (
      <g key={i} transform={`translate(${left})`}>
        {LETTERS[letter].map((points) => (
          <polygon key={points} points={points} />
        ))}
      </g>
    );
  });
  const width = x - GAP + EDGE * 2;

  return (
    <>
      <span className="sr-only">{text}</span>
      <svg
        className="cut-text"
        viewBox={`${-EDGE} ${-EDGE} ${width} ${100 + EDGE * 2}`}
        aria-hidden="true"
      >
        {letters}
      </svg>
    </>
  );
};

export default CutText;
