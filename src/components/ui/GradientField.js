import { useEffect, useRef } from "react";
import { REDUCED_MOTION } from "../../lib/media";
import { useMediaQuery } from "../../hooks/useMediaQuery";

const WIDTH = 150;
const HEIGHT = 90;
const STILL_TIME = 5;

const paint = (context, colors, time) => {
  const [base, ...blobs] = colors;
  context.fillStyle = base;
  context.fillRect(0, 0, WIDTH, HEIGHT);
  blobs.forEach((color, index) => {
    const n = index + 1;
    const angle = time * (0.16 + n * 0.035) + n * 2.1;
    const x = WIDTH * (0.5 + Math.cos(angle) * 0.46);
    const y = HEIGHT * (0.5 + Math.sin(angle * 1.27) * 0.5);
    const radius = WIDTH * (0.34 + 0.07 * Math.sin(angle * 0.7 + n));
    const gradient = context.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, color);
    gradient.addColorStop(0.35, `${color}b8`);
    gradient.addColorStop(1, `${color}00`);
    context.fillStyle = gradient;
    context.fillRect(0, 0, WIDTH, HEIGHT);
  });
};

/** Slow drifting colour behind a page hero. `colors` are six-digit hex; the first one fills the background. */
const GradientField = ({ colors }) => {
  const canvasRef = useRef(null);
  const still = useMediaQuery(REDUCED_MOTION);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return undefined;
    paint(context, colors, STILL_TIME);
    if (still) return undefined;

    let frame = 0;
    let count = 0;
    const loop = (time) => {
      frame = requestAnimationFrame(loop);
      count += 1;
      if (count % 2) paint(context, colors, time / 1000 + 3);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    observer.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [colors, still]);

  return <canvas ref={canvasRef} className="field" width={WIDTH} height={HEIGHT} aria-hidden="true" />;
};

export default GradientField;
