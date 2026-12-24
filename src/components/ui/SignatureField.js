import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from "react";
import { REDUCED_MOTION } from "../../lib/media";
import { createSignatureField } from "../../lib/signatureShader";
import { useMediaQuery } from "../../hooks/useMediaQuery";

const STILL_TIME = 6;
export const FOOTER_LIGHTNESS = 0.62; // lighter than the hero, and white text still reads well on it

/**
 * The moving colour behind the signature. Fills its positioned parent and its light follows the pointer over it.
 * The ref has `shineAt(x, y)`, which sends the light to a place on the screen.
 */
const SignatureField = forwardRef(({ offset = 4, lightness = 0 }, ref) => {
  const canvasRef = useRef(null);
  const fieldRef = useRef(null);
  const still = useMediaQuery(REDUCED_MOTION);

  const shineAt = useCallback((x, y) => {
    const box = canvasRef.current.getBoundingClientRect();
    fieldRef.current?.point((x - box.left) / box.width, 1 - (y - box.top) / box.height);
  }, []);
  useImperativeHandle(ref, () => ({ shineAt }), [shineAt]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const field = createSignatureField(canvas, lightness);
    if (!field) return undefined; // the parent's plain background colour stays

    fieldRef.current = field;
    const parent = canvas.parentElement;
    const follow = (event) => shineAt(event.clientX, event.clientY);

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
      fieldRef.current = null;
      field.dispose();
    };
  }, [still, offset, lightness, shineAt]);

  return <canvas ref={canvasRef} className="field" aria-hidden="true" />;
});

export default SignatureField;
