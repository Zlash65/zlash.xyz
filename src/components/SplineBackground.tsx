import { useEffect, useState } from "react";
import { SplineScene } from "./ui/spline";

const sceneUrl = "https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode";
const idleFallbackDelay = 1200;

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const scheduleIdleRender = (render: () => void) => {
  if (
    typeof window.requestIdleCallback === "function" &&
    typeof window.cancelIdleCallback === "function"
  ) {
    const idleId = window.requestIdleCallback(render, {
      timeout: idleFallbackDelay,
    });
    return () => window.cancelIdleCallback(idleId);
  }

  const timeoutId = window.setTimeout(render, idleFallbackDelay);
  return () => window.clearTimeout(timeoutId);
};

const SplineBackground = () => {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    return scheduleIdleRender(() => setShouldRender(true));
  }, []);

  if (!shouldRender) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 flex items-center justify-center opacity-30"
    >
      <SplineScene scene={sceneUrl} className="h-full w-full" fallback={null} />
    </div>
  );
};

export default SplineBackground;
