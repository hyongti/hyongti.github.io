import { useEffect, useState } from "react";
import { DemoFrame, ModeButtons, pingPong, useFrame, useInView } from "./shared";

const MODES = ["원본", "exploded view", "pixelation", "grayscale", "blur", "edge detection"] as const;
type Mode = (typeof MODES)[number];

const WIDTH = 320;
const HEIGHT = 200;

type Images = {
  original: string;
  pixelated: string;
  edges: string;
  red: string;
  green: string;
  blue: string;
};

function drawScene(ctx: CanvasRenderingContext2D) {
  const sky = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  sky.addColorStop(0, "#1e3a8a");
  sky.addColorStop(0.6, "#f9a8d4");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  ctx.fillStyle = "#fde047";
  ctx.beginPath();
  ctx.arc(240, 70, 28, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#15803d";
  ctx.beginPath();
  ctx.ellipse(70, 210, 170, 80, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#22c55e";
  ctx.beginPath();
  ctx.ellipse(270, 220, 160, 75, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f8fafc";
  ctx.fillRect(120, 110, 60, 45);
  ctx.fillStyle = "#dc2626";
  ctx.beginPath();
  ctx.moveTo(112, 112);
  ctx.lineTo(150, 82);
  ctx.lineTo(188, 112);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#0ea5e9";
  ctx.fillRect(132, 122, 14, 14);
  ctx.fillStyle = "#7c2d12";
  ctx.fillRect(156, 128, 14, 27);
}

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return [canvas, canvas.getContext("2d")!] as const;
}

function channel(source: ImageData, keep: 0 | 1 | 2) {
  const [canvas, ctx] = makeCanvas(WIDTH, HEIGHT);
  const out = ctx.createImageData(WIDTH, HEIGHT);
  for (let i = 0; i < source.data.length; i += 4) {
    out.data[i + keep] = source.data[i + keep];
    out.data[i + 3] = 255;
  }
  ctx.putImageData(out, 0, 0);
  return canvas.toDataURL();
}

function sobel(source: ImageData) {
  const [canvas, ctx] = makeCanvas(WIDTH, HEIGHT);
  const gray = new Float32Array(WIDTH * HEIGHT);
  for (let i = 0; i < gray.length; i++) {
    const d = source.data;
    gray[i] = 0.299 * d[i * 4] + 0.587 * d[i * 4 + 1] + 0.114 * d[i * 4 + 2];
  }
  const out = ctx.createImageData(WIDTH, HEIGHT);
  for (let y = 1; y < HEIGHT - 1; y++) {
    for (let x = 1; x < WIDTH - 1; x++) {
      const at = (dx: number, dy: number) => gray[(y + dy) * WIDTH + (x + dx)];
      const gx = -at(-1, -1) - 2 * at(-1, 0) - at(-1, 1) + at(1, -1) + 2 * at(1, 0) + at(1, 1);
      const gy = -at(-1, -1) - 2 * at(0, -1) - at(1, -1) + at(-1, 1) + 2 * at(0, 1) + at(1, 1);
      const value = Math.min(255, Math.hypot(gx, gy));
      const i = (y * WIDTH + x) * 4;
      out.data[i] = out.data[i + 1] = out.data[i + 2] = value;
      out.data[i + 3] = 255;
    }
  }
  ctx.putImageData(out, 0, 0);
  return canvas.toDataURL();
}

function buildImages(): Images {
  const [canvas, ctx] = makeCanvas(WIDTH, HEIGHT);
  drawScene(ctx);
  const data = ctx.getImageData(0, 0, WIDTH, HEIGHT);

  const [small, smallCtx] = makeCanvas(WIDTH / 10, HEIGHT / 10);
  smallCtx.drawImage(canvas, 0, 0, WIDTH / 10, HEIGHT / 10);

  return {
    original: canvas.toDataURL(),
    pixelated: small.toDataURL(),
    edges: sobel(data),
    red: channel(data, 0),
    green: channel(data, 1),
    blue: channel(data, 2),
  };
}

const imageClass = "absolute inset-0 h-full w-full object-contain";

export function EffectDemo() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [images, setImages] = useState<Images | null>(null);
  const [mode, setMode] = useState<Mode>("exploded view");
  const [spread, setSpread] = useState(0);

  useEffect(() => setImages(buildImages()), []);
  useFrame(inView && mode === "exploded view", (seconds) => setSpread(pingPong(seconds, 4)));

  const layers = [
    { src: images?.red, dx: -1, dy: -1 },
    { src: images?.green, dx: 0, dy: 0 },
    { src: images?.blue, dx: 1, dy: 1 },
  ];

  return (
    <DemoFrame controls={<ModeButtons modes={MODES} value={mode} onChange={setMode} />}>
      <div ref={ref} className="relative aspect-[16/10] overflow-hidden bg-black">
        {!images ? null : mode === "exploded view" ? (
          layers.map((layer) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={layer.dx}
              src={layer.src}
              alt=""
              className={imageClass}
              style={{
                mixBlendMode: "plus-lighter",
                transform: `translate(${layer.dx * spread * 22}%, ${layer.dy * spread * 10}%) scale(${1 - spread * 0.35})`,
              }}
            />
          ))
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={
              mode === "pixelation"
                ? images.pixelated
                : mode === "edge detection"
                  ? images.edges
                  : images.original
            }
            alt=""
            className={imageClass}
            style={{
              imageRendering: mode === "pixelation" ? "pixelated" : undefined,
              filter:
                mode === "grayscale" ? "grayscale(1)" : mode === "blur" ? "blur(6px)" : undefined,
            }}
          />
        )}
      </div>
    </DemoFrame>
  );
}
