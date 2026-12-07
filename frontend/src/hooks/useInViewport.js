import { useEffect, useState } from "react";

/**
 * Tracks whether a ref is near or inside the viewport so off-screen WebGL/canvas loops pause cleanly.
 */
export function useInViewport(ref, rootMargin = "250px") {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return isVisible;
}

/**
 * Shared IntersectionObserver helper for imperative 2D canvas animation loops.
 */
export function observeElementVisibility(el, onVisibilityChange, rootMargin = "280px") {
  if (!el || typeof IntersectionObserver === "undefined") {
    onVisibilityChange(true);
    return () => {};
  }
  const observer = new IntersectionObserver(
    ([entry]) => onVisibilityChange(entry.isIntersecting),
    { rootMargin }
  );
  observer.observe(el);
  return () => observer.disconnect();
}
