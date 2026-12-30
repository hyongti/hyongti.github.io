import { useState } from "react";
import { DemoFrame, ModeButtons, pingPong, useFrame, useInView } from "./shared";

const MODES = ["dolly", "zoom", "pan", "truck", "orbit"] as const;
type Mode = (typeof MODES)[number];

const PERSPECTIVE = 600;
const FLOOR_Y = 70;

const OBJECTS = [
  { x: -220, z: -320, w: 70, h: 120, color: "#38bdf8" },
  { x: 40, z: -180, w: 60, h: 90, color: "#a78bfa" },
  { x: 190, z: -40, w: 50, h: 70, color: "#34d399" },
  { x: -110, z: 60, w: 44, h: 60, color: "#f472b6" },
  { x: 70, z: 160, w: 36, h: 46, color: "#facc15" },
];

function cameraTransform(mode: Mode, s: number) {
  const swing = s - 0.5;
  switch (mode) {
    case "dolly":
      return { world: `translateZ(${s * 380}px)`, origin: "0 0 0", zoom: 1 };
    case "zoom":
      return { world: "none", origin: "0 0 0", zoom: 1 + s * 0.9 };
    case "pan":
      // 카메라 자리(화면 앞 PERSPECTIVE 지점)를 축으로 돌린다.
      return { world: `rotateY(${swing * 50}deg)`, origin: `0 0 ${PERSPECTIVE}px`, zoom: 1 };
    case "truck":
      return { world: `translateX(${-swing * 320}px)`, origin: "0 0 0", zoom: 1 };
    case "orbit":
      return { world: `rotateY(${swing * 90}deg)`, origin: "0 0 -80px", zoom: 1 };
  }
}

export function CameraDemo() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [mode, setMode] = useState<Mode>("dolly");
  const [s, setS] = useState(0);
  useFrame(inView, (seconds) => setS(pingPong(seconds, 4)));

  const camera = cameraTransform(mode, s);

  return (
    <DemoFrame controls={<ModeButtons modes={MODES} value={mode} onChange={setMode} />}>
      <div
        ref={ref}
        className="relative h-56 overflow-hidden bg-gradient-to-b from-gray-900 to-gray-700 sm:h-64"
        style={{ perspective: PERSPECTIVE }}
      >
        <div
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d", transform: `scale(${camera.zoom})` }}
        >
          <div
            className="absolute left-1/2 top-1/2"
            style={{
              transformStyle: "preserve-3d",
              transform: camera.world,
              transformOrigin: camera.origin,
            }}
          >
            <div
              className="absolute"
              style={{
                width: 1400,
                height: 1400,
                left: -700,
                top: -700,
                transform: `translateY(${FLOOR_Y}px) rotateX(90deg)`,
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
                backgroundSize: "70px 70px",
              }}
            />
            {OBJECTS.map((object) => (
              <div
                key={object.color}
                className="absolute rounded-md"
                style={{
                  width: object.w,
                  height: object.h,
                  left: -object.w / 2,
                  top: -object.h,
                  background: object.color,
                  transform: `translate3d(${object.x}px, ${FLOOR_Y}px, ${object.z}px)`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}
