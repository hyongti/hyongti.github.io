import React, { useEffect, useRef, useState } from "react";

export function DemoFrame({
  children,
  controls,
  caption,
}: {
  children: React.ReactNode;
  controls?: React.ReactNode;
  caption?: React.ReactNode;
}) {
  return (
    <figure className="not-prose my-8 overflow-hidden rounded-lg border border-line bg-white">
      {children}
      {controls ? (
        <div className="flex flex-wrap gap-2 border-t border-line bg-gray-50 px-3 py-3">
          {controls}
        </div>
      ) : null}
      {caption ? (
        <figcaption className="border-t border-line px-3 py-2 text-sm text-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function ModeButtons<T extends string>({
  modes,
  value,
  onChange,
}: {
  modes: readonly T[];
  value: NoInfer<T>;
  onChange: (mode: NoInfer<T>) => void;
}) {
  return (
    <>
      {modes.map((mode) => (
        <button
          key={mode}
          type="button"
          onClick={() => onChange(mode)}
          className={`rounded-md border px-3 py-1 font-mono text-sm transition-colors ${
            mode === value
              ? "border-accent bg-accent text-white"
              : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
          }`}
        >
          {mode}
        </button>
      ))}
    </>
  );
}

export function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return { ref, inView };
}

// 화면에 보이는 동안만 매 프레임 경과 시간(초)을 넘겨 준다.
export function useFrame(active: boolean, onFrame: (seconds: number) => void) {
  const callback = useRef(onFrame);
  callback.current = onFrame;
  useEffect(() => {
    if (!active) return;
    let id = 0;
    const start = performance.now();
    const tick = (now: number) => {
      callback.current((now - start) / 1000);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [active]);
}

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
export const lerp = (from: number, to: number, t: number) => from + (to - from) * t;
export const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
// 0 → 1 → 0 을 period 초마다 반복한다.
export const pingPong = (seconds: number, period: number) =>
  (1 - Math.cos((seconds / period) * Math.PI * 2)) / 2;
