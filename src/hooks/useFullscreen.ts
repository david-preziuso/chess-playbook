import { useCallback, useEffect, useState, type RefObject } from "react";

/** Fullscreen API on one element. `supported` is false where the browser offers no element fullscreen. */
export function useFullscreen(ref: RefObject<HTMLElement | null>) {
  const supported = typeof document !== "undefined" && Boolean(document.fullscreenEnabled);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const update = () => setIsFullscreen(Boolean(ref.current) && document.fullscreenElement === ref.current);
    document.addEventListener("fullscreenchange", update);
    return () => document.removeEventListener("fullscreenchange", update);
  }, [ref]);

  const toggle = useCallback(() => {
    const element = ref.current;
    if (!element || !supported) return;
    if (document.fullscreenElement === element) {
      void document.exitFullscreen().catch(() => undefined);
    } else {
      void element.requestFullscreen().catch(() => undefined);
    }
  }, [ref, supported]);

  return { supported, isFullscreen, toggle };
}
