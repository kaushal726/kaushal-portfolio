import { useCallback, useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "../lib/media";

const MOSTLY_IN_VIEW = 0.5;

/**
 * A silent film told in parts. It plays while it is on screen and rests when it isn't. Pressing pause keeps it paused.
 * The root gets `--done`, how much of the current part has played (0 to 1).
 */
export function useFilm(parts) {
  const rootRef = useRef(null);
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [part, setPart] = useState(0);
  const pausedByHand = useRef(prefersReducedMotion());

  useEffect(() => {
    const video = videoRef.current;
    // React leaves the attribute out, and phones only start a video by itself when it is muted.
    video.muted = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        // A phone saving battery may refuse: the first picture and the play button stay.
        else if (!pausedByHand.current) video.play().catch(() => {});
      },
      { threshold: MOSTLY_IN_VIEW }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const keepPlace = useCallback(() => {
    const { currentTime, duration } = videoRef.current;
    const now = parts.filter(({ at }) => at <= currentTime).length - 1;
    const end = parts[now + 1]?.at ?? duration;
    setPart(now);
    rootRef.current.style.setProperty("--done", (currentTime - parts[now].at) / (end - parts[now].at) || 0);
  }, [parts]);

  const play = () => {
    pausedByHand.current = false;
    videoRef.current.play().catch(() => {});
  };

  const toggle = () => {
    if (videoRef.current.paused) {
      play();
      return;
    }
    pausedByHand.current = true;
    videoRef.current.pause();
  };

  const goTo = (index) => {
    videoRef.current.currentTime = parts[index].at;
    play();
  };

  const events = { onPlay: () => setPlaying(true), onPause: () => setPlaying(false), onTimeUpdate: keepPlace };
  return { rootRef, videoRef, playing, part, toggle, goTo, events };
}
