import { useState } from "react";
import { DemoFrame, ModeButtons, clamp01, easeInOut, lerp, useFrame, useInView } from "./shared";

const MODES = ["fade to black", "crossfade", "match cut", "stagger"] as const;
type Mode = (typeof MODES)[number];

const TRAVEL_SECONDS = 3;
const CYCLE_SECONDS = 4.5;
const ITEMS = 5;

function opacities(mode: Mode, p: number) {
  switch (mode) {
    case "fade to black":
      return { a: 1 - clamp01((p - 0.3) / 0.2), b: clamp01((p - 0.5) / 0.2) };
    case "crossfade":
      return { a: 1 - clamp01((p - 0.35) / 0.3), b: clamp01((p - 0.35) / 0.3) };
    case "match cut":
      return { a: p < 0.5 ? 1 : 0, b: p < 0.5 ? 0 : 1 };
    case "stagger":
      return { a: p < 0.15 ? 1 : 0, b: p < 0.15 ? 0 : 1 };
  }
}

function Ball({ p }: { p: number }) {
  return (
    <div
      className="absolute top-1/2 h-10 w-10 rounded-full bg-yellow-300"
      style={{ left: `${lerp(10, 90, p)}%`, transform: "translate(-50%, -50%)" }}
    />
  );
}

export function TransitionDemo() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [mode, setMode] = useState<Mode>("fade to black");
  const [p, setP] = useState(0);
  useFrame(inView, (seconds) => setP(clamp01((seconds % CYCLE_SECONDS) / TRAVEL_SECONDS)));

  const { a, b } = opacities(mode, p);
  const showBall = mode !== "stagger";

  return (
    <DemoFrame controls={<ModeButtons modes={MODES} value={mode} onChange={setMode} />}>
      <div ref={ref} className="relative h-48 overflow-hidden bg-black">
        <div className="absolute inset-0 bg-slate-800" style={{ opacity: a }}>
          <span className="absolute left-3 top-2 font-mono text-xs text-white/60">A</span>
          {showBall ? <Ball p={p} /> : null}
        </div>
        <div className="absolute inset-0 bg-sky-100" style={{ opacity: b }}>
          <span className="absolute left-3 top-2 font-mono text-xs text-slate-500">B</span>
          {showBall ? <Ball p={p} /> : null}
          {mode === "stagger" ? (
            <div className="absolute inset-x-6 top-1/2 flex -translate-y-1/2 justify-between gap-3">
              {Array.from({ length: ITEMS }, (_, index) => {
                const local = easeInOut(clamp01((p - 0.2 - index * 0.1) / 0.25));
                return (
                  <div
                    key={index}
                    className="h-16 flex-1 rounded-md bg-sky-500"
                    style={{ opacity: local, transform: `translateY(${(1 - local) * 24}px)` }}
                  />
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </DemoFrame>
  );
}
