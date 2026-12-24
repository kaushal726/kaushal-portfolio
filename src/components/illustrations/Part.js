/**
 * A piece of a drawing that arrives by itself when the drawing plays (see parts.css).
 * `move` is "drop", "rise", "pop", "draw" or "seek"; `order` sets its turn.
 */
const Part = ({ move, order = 0, children }) => (
  <g className={`part part--${move}`} style={{ "--order": order }}>
    {children}
  </g>
);

export default Part;
