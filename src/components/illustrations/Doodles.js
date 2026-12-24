// Stickers around the Guestbook's title. Each draws itself, and then gets its colour. The first line is its outline.
const doodles = [
  { name: "sun", color: "#FFD23F", lines: ["M50 28a22 22 0 1 0 .1 0", "M50 4v10M50 86v10M4 50h10M86 50h10M17 17l8 8M75 75l8 8M83 17l-8 8M25 75l-8 8", "M41 47v2M59 47v2M40 58q10 9 20 0"] },
  { name: "cat", color: "#ffffff", lines: ["M18 46 20 14l18 14q12-4 24 0l18-14 2 32q4 38-32 40Q14 84 18 46z", "M36 50v4M64 50v4M46 62h8l-4 5zM50 67q-6 8-13 3M50 67q6 8 13 3", "M4 56l16 3M4 70l16-4M96 56l-16 3M96 70l-16-4"] },
  { name: "rocket", color: "#C21F4E", lines: ["M50 6q26 28 16 66H34Q24 34 50 6z", "M50 34a8 8 0 1 0 .1 0M34 56 20 78l15-5M66 56l14 22-15-5", "M42 78l-3 14M50 78v18M58 78l3 14"] },
  { name: "star", color: "#2F6BE8", lines: ["M50 8l12 28 30 3-23 20 7 30-26-16-26 16 7-30L8 39l30-3z"] },
  { name: "heart", color: "#1F8F4E", lines: ["M50 86C10 56 8 30 24 20q16-9 26 12Q60 11 76 20c16 10 14 36-26 66z"] },
];

const Doodles = () => (
  <div className="doodles" aria-hidden="true">
    {doodles.map(({ name, color, lines }, index) => (
      <svg key={name} className={`doodle doodle--${name}`} viewBox="0 0 100 100" style={{ "--turn": index }}>
        <g className="doodle__sticker">
          {lines.map((d) => (
            <path key={d} d={d} />
          ))}
          <path className="doodle__fill" d={lines[0]} fill={color} />
        </g>
        {lines.map((d, order) => (
          <path key={d} className="doodle__line" d={d} pathLength="1" style={{ "--order": order }} />
        ))}
      </svg>
    ))}
  </div>
);

export default Doodles;
