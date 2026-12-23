import { useEffect, useRef } from "react";
import { REDUCED_MOTION } from "../../lib/media";
import { createSignatureField } from "../../lib/signatureShader";
import { useMediaQuery } from "../../hooks/useMediaQuery";

const STILL_TIME = 6;
export const FOOTER_LIGHTNESS = 0.62; // lighter than the hero, and white text still reads well on it

/** The moving colour behind the signature. Fills its positioned parent and follows the pointer over it. */
const SignatureField = ({ offset = 4, lightness = 0 }) => {
  const canvasRef = useRef(null);
  const still = useMediaQuery(REDUCED_MOTION);

  useEffect(() => {
    const canvas = canvasRef.current;
    const field = createSignatureField(canvas, lightness);
    if (!field) return undefined; // the parent's plain background colour stays

    const parent = canvas.parentElement;
    const follow = (event) => {
      const box = parent.getBoundingClientRect();
      field.point((event.clientX - box.left) / box.width, 1 - (event.clientY - box.top) / box.height);
    };

    let frame = 0;
    let count = 0;
    const loop = (time) => {
      frame = requestAnimationFrame(loop);
      count += 1;
      if (count % 2) field.draw(time / 1000 + offset);
    };
    const onScreen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    const onResize = new ResizeObserver(() => still && field.draw(STILL_TIME));

    onScreen.observe(canvas);
    onResize.observe(canvas);
    parent.addEventListener("pointermove", follow);
    return () => {
      cancelAnimationFrame(frame);
      onScreen.disconnect();
      onResize.disconnect();
      parent.removeEventListener("pointermove", follow);
      field.dispose();
    };
  }, [still, offset, lightness]);

  return <canvas ref={canvasRef} className="field" aria-hidden="true" />;
};

export default SignatureField;
