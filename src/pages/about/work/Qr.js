import { useMemo } from "react";
import { QR_SIZE, qrPath } from "./fakeQr";

const viewBox = `0 0 ${QR_SIZE} ${QR_SIZE}`;

/** Draws the made-up QR number `code`. */
const Qr = ({ code }) => {
  const path = useMemo(() => qrPath(code), [code]);
  return (
    <svg viewBox={viewBox} shapeRendering="crispEdges" aria-hidden="true">
      <path d={path} />
    </svg>
  );
};

export default Qr;
