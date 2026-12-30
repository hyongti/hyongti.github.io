import { useEffect, useState } from "react";
import { DemoFrame, ModeButtons, clamp01, easeInOut, lerp, useInView } from "./shared";

const KEYFRAMES = [
  { t: 0, x: 0.08, size: 28 },
  { t: 0.5, x: 0.92, size: 56 },
  { t: 1, x: 0.5, size: 28 },
];

const EASINGS = ["linear", "easing"] as const;
type Easing = (typeof EASINGS)[number];

function sample(progress: number, easing: Easing) {
  const index = progress >= KEYFRAMES[1].t ? 1 : 0;
  const from = KEYFRAMES[index];
  const to = KEYFRAMES[index + 1];
  const local = clamp01((progress - from.t) / (to.t - from.t));
  const t = easing === "easing" ? easeInOut(local) : local;
  return { x: lerp(from.x, to.x, t), size: lerp(from.size, to.size, t) };
}

export function ScrubDemo() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [progress, setProgress] = useState(0);
  const [easing, setEasing] = useState<Easing>("linear");

  useEffect(() => {
    if (!inView) return;
    const update = () => {
      const element = ref.current;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      // 상자 아래쪽이 화면 맨 아래에 닿을 때 0, 상자 위쪽이 화면 맨 위에 닿을 때 1
      setProgress(clamp01((viewport - rect.bottom) / (viewport - rect.height)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [inView, ref]);

  const { x, size } = sample(progress, easing);

  return (
    <DemoFrame controls={<ModeButtons modes={EASINGS} value={easing} onChange={setEasing} />}>
      <div ref={ref} className="relative h-40 bg-gray-900">
        {KEYFRAMES.map((keyframe) => (
          <div
            key={keyframe.t}
            className="absolute top-1/2 rounded-full border border-dashed border-white/40"
            style={{
              left: `${keyframe.x * 100}%`,
              width: keyframe.size,
              height: keyframe.size,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
        <div
          className="absolute top-1/2 rounded-full bg-sky-400"
          style={{
            left: `${x * 100}%`,
            width: size,
            height: size,
            transform: "translate(-50%, -50%)",
          }}
        />
        <div className="absolute inset-x-4 bottom-4 h-1 rounded bg-white/20">
          {KEYFRAMES.map((keyframe) => (
            <div
              key={keyframe.t}
              className="absolute top-1/2 h-3 w-1 -translate-y-1/2 rounded bg-white/60"
              style={{ left: `${keyframe.t * 100}%` }}
            />
          ))}
          <div className="h-full rounded bg-sky-400" style={{ width: `${progress * 100}%` }} />
        </div>
        <div className="absolute right-3 top-3 font-mono text-xs text-white/60">
          {Math.round(progress * 100)}%
        </div>
      </div>
    </DemoFrame>
  );
}
