import { useRef, useState } from "react";
import { DemoFrame, ModeButtons, clamp01, easeInOut, lerp, pingPong, useFrame, useInView } from "./shared";

const MODES = ["popping", "moiré", "jank"] as const;
type Mode = (typeof MODES)[number];

function Label({ children }: { children: string }) {
  return <span className="absolute left-3 top-2 font-mono text-xs text-white/60">{children}</span>;
}

function Popping({ seconds }: { seconds: number }) {
  const step = Math.floor(seconds / 1.6);
  const sinceSwitch = seconds - step * 1.6;
  const on = step % 2 === 1;
  const smooth = easeInOut(clamp01(sinceSwitch / 0.6));
  const sudden = on ? 1 : 0;
  const gradual = on ? smooth : 1 - smooth;
  const light = (value: number) => `hsl(205 80% ${lerp(18, 62, value)}%)`;
  return (
    <div className="grid h-full grid-cols-2">
      <div className="relative" style={{ background: light(sudden) }}>
        <Label>popping</Label>
      </div>
      <div className="relative" style={{ background: light(gradual) }}>
        <Label>transition</Label>
      </div>
    </div>
  );
}

function Moire({ seconds }: { seconds: number }) {
  const angle = Math.sin(seconds * 0.4) * 6;
  return (
    <svg className="h-full w-full bg-white" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id="moire-lines" width="5" height="5" patternUnits="userSpaceOnUse">
          <rect width="2.2" height="5" fill="#111827" />
        </pattern>
      </defs>
      <rect x="-200" y="-200" width="800" height="600" fill="url(#moire-lines)" />
      <rect
        x="-200"
        y="-200"
        width="800"
        height="600"
        fill="url(#moire-lines)"
        transform={`rotate(${angle} 200 100)`}
      />
    </svg>
  );
}

function Jank({ seconds }: { seconds: number }) {
  const held = useRef(0);
  const smooth = pingPong(seconds, 2.4);
  const phase = seconds % 1.2;
  const stalled = (phase > 0.25 && phase < 0.5) || (phase > 0.8 && phase < 0.92);
  if (!stalled) held.current = smooth;
  const ball = (x: number) => (
    <div
      className="absolute top-1/2 h-8 w-8 rounded-full bg-sky-400"
      style={{ left: `${lerp(8, 92, x)}%`, transform: "translate(-50%, -50%)" }}
    />
  );
  return (
    <div className="grid h-full grid-rows-2 bg-gray-900">
      <div className="relative border-b border-white/10">
        <Label>smooth</Label>
        {ball(smooth)}
      </div>
      <div className="relative">
        <Label>jank</Label>
        {ball(held.current)}
      </div>
    </div>
  );
}

export function ProblemDemo() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [mode, setMode] = useState<Mode>("popping");
  const [seconds, setSeconds] = useState(0);
  useFrame(inView, setSeconds);

  return (
    <DemoFrame controls={<ModeButtons modes={MODES} value={mode} onChange={setMode} />}>
      <div ref={ref} className="relative h-48 overflow-hidden">
        {mode === "popping" ? <Popping seconds={seconds} /> : null}
        {mode === "moiré" ? <Moire seconds={seconds} /> : null}
        {mode === "jank" ? <Jank seconds={seconds} /> : null}
      </div>
    </DemoFrame>
  );
}
