"use client";

// src/app/components/BrushingHighlight.tsx
// Purpose: "Good habits, happy teeth" section. An interactive brushing game:
// the tooth starts stained yellow, and every brush stroke gradually whitens
// the area it passes over while foam bubbles rise from the brush.

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { CircleRing } from "./Decor";
import Scribble from "./Scribble";

/** Internal canvas resolution; the canvas is scaled to the playground with CSS. */
const SIZE = 800;
/** Padding around the tooth inside the canvas. */
const PAD = 120;
/** Radius of one brush stamp, in canvas units. */
const BRUSH_RADIUS = 52;
/** Opacity added per stamp: low, so a spot whitens over several passes. */
const BRUSH_STRENGTH = 0.07;
/** Share of the tooth that must be clean to count as finished. */
const DONE_AT = 0.92;

interface Bubble { id: number; x: number; y: number; size: number; dx: number; }

function toothRect(img: HTMLCanvasElement, size: number, pad: number) {
  const box = size - pad * 2;
  const scale = Math.min(box / img.width, box / img.height);
  const w = img.width * scale;
  const h = img.height * scale;
  return { x: (size - w) / 2, y: (size - h) / 2, w, h };
}

function makeCanvas(size: number) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  return canvas;
}

/**
 * Copy the tooth image onto a canvas, keeping only the largest solid shape and
 * cropping to it. This drops stray specks left around the edges of a cut-out PNG.
 */
function isolateTooth(img: HTMLImageElement) {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const source = document.createElement("canvas");
  source.width = w;
  source.height = h;
  const ctx = source.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(0, 0, w, h);
  const px = data.data;
  const solid = (i: number) => px[i * 4 + 3] > 128;

  // Label each connected solid region and remember the biggest.
  const label = new Int32Array(w * h);
  const queue = new Int32Array(w * h);
  let best = 0;
  let bestSize = 0;
  let next = 0;
  for (let start = 0; start < w * h; start++) {
    if (label[start] || !solid(start)) continue;
    next += 1;
    let head = 0;
    let tail = 0;
    queue[tail++] = start;
    label[start] = next;
    while (head < tail) {
      const i = queue[head++];
      const x = i % w;
      const neighbours = [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w];
      for (const n of neighbours) {
        if (n < 0 || n >= w * h || label[n] || !solid(n)) continue;
        label[n] = next;
        queue[tail++] = n;
      }
    }
    if (tail > bestSize) { bestSize = tail; best = next; }
  }

  // Clear everything outside the biggest region and find its bounds.
  let minX = w, minY = h, maxX = 0, maxY = 0;
  for (let i = 0; i < w * h; i++) {
    if (label[i] === best) {
      const x = i % w;
      const y = (i - x) / w;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    } else {
      px[i * 4 + 3] = 0;
    }
  }
  ctx.putImageData(data, 0, 0);
  const out = document.createElement("canvas");
  out.width = maxX - minX + 1;
  out.height = maxY - minY + 1;
  out.getContext("2d")!.drawImage(source, minX, minY, out.width, out.height, 0, 0, out.width, out.height);
  return out;
}

/** Soft round stamp used to paint the clean-mask. */
function makeBrushStamp() {
  const stamp = makeCanvas(BRUSH_RADIUS * 2);
  const ctx = stamp.getContext("2d")!;
  const gradient = ctx.createRadialGradient(BRUSH_RADIUS, BRUSH_RADIUS, 0, BRUSH_RADIUS, BRUSH_RADIUS, BRUSH_RADIUS);
  gradient.addColorStop(0, `rgba(0,0,0,${BRUSH_STRENGTH})`);
  gradient.addColorStop(0.6, `rgba(0,0,0,${BRUSH_STRENGTH * 0.7})`);
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, BRUSH_RADIUS * 2, BRUSH_RADIUS * 2);
  return stamp;
}

/** The tooth with a yellow stain layer and a few darker blotches, clipped to the tooth shape. */
function makeStainedTooth(img: HTMLCanvasElement) {
  const canvas = makeCanvas(SIZE);
  const ctx = canvas.getContext("2d")!;
  const r = toothRect(img, SIZE, PAD);
  ctx.drawImage(img, r.x, r.y, r.w, r.h);
  ctx.globalCompositeOperation = "source-atop";
  ctx.fillStyle = "rgba(214, 168, 62, 0.58)";
  ctx.fillRect(0, 0, SIZE, SIZE);
  const blotches = [
    [0.32, 0.22, 0.16], [0.7, 0.3, 0.14], [0.5, 0.55, 0.2], [0.3, 0.8, 0.1], [0.72, 0.82, 0.1],
  ];
  for (const [fx, fy, fr] of blotches) {
    const cx = r.x + r.w * fx;
    const cy = r.y + r.h * fy;
    const radius = r.w * fr;
    const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
    gradient.addColorStop(0, "rgba(150, 105, 30, 0.45)");
    gradient.addColorStop(1, "rgba(150, 105, 30, 0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
  }
  return canvas;
}

/** The clean tooth, slightly brightened. */
function makeCleanTooth(img: HTMLCanvasElement) {
  const canvas = makeCanvas(SIZE);
  const ctx = canvas.getContext("2d")!;
  const r = toothRect(img, SIZE, PAD);
  ctx.filter = "brightness(1.06) saturate(0.9)";
  ctx.drawImage(img, r.x, r.y, r.w, r.h);
  return canvas;
}

export default function BrushingHighlight() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const layers = useRef<{
    stained: HTMLCanvasElement;
    clean: HTMLCanvasElement;
    mask: HTMLCanvasElement;
    scratch: HTMLCanvasElement;
    stamp: HTMLCanvasElement;
    toothAlpha: Uint8ClampedArray;
    probe: HTMLCanvasElement;
  } | null>(null);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const frame = useRef(0);
  const lastProgressCheck = useRef(0);
  const lastBubble = useRef(0);
  const nextId = useRef(0);
  const timers = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [progress, setProgress] = useState(0);
  const done = progress >= DONE_AT;

  const render = useCallback(() => {
    frame.current = 0;
    const canvas = canvasRef.current;
    const l = layers.current;
    if (!canvas || !l) return;
    const scratchCtx = l.scratch.getContext("2d")!;
    scratchCtx.globalCompositeOperation = "source-over";
    scratchCtx.clearRect(0, 0, SIZE, SIZE);
    scratchCtx.drawImage(l.clean, 0, 0);
    scratchCtx.globalCompositeOperation = "destination-in";
    scratchCtx.drawImage(l.mask, 0, 0);

    const ctx = canvas.getContext("2d")!;
    ctx.clearRect(0, 0, SIZE, SIZE);
    ctx.drawImage(l.stained, 0, 0);
    ctx.drawImage(l.scratch, 0, 0);
  }, []);

  const scheduleRender = useCallback(() => {
    if (!frame.current) frame.current = requestAnimationFrame(render);
  }, [render]);

  const measureProgress = useCallback(() => {
    const l = layers.current;
    if (!l) return;
    const size = l.probe.width;
    const ctx = l.probe.getContext("2d", { willReadFrequently: true })!;
    ctx.clearRect(0, 0, size, size);
    ctx.drawImage(l.mask, 0, 0, size, size);
    const mask = ctx.getImageData(0, 0, size, size).data;
    let covered = 0;
    let total = 0;
    for (let i = 3; i < mask.length; i += 4) {
      if (l.toothAlpha[i] > 128) {
        total += 1;
        covered += mask[i] / 255;
      }
    }
    setProgress(total ? covered / total : 0);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const source = new window.Image();
    source.src = "/tooth.png";
    source.onload = () => {
      if (cancelled) return;
      const img = isolateTooth(source);
      const probe = makeCanvas(100);
      const probeCtx = probe.getContext("2d", { willReadFrequently: true })!;
      const pr = toothRect(img, 100, PAD / 8);
      probeCtx.drawImage(img, pr.x, pr.y, pr.w, pr.h);
      const toothAlpha = probeCtx.getImageData(0, 0, 100, 100).data;
      layers.current = {
        stained: makeStainedTooth(img),
        clean: makeCleanTooth(img),
        mask: makeCanvas(SIZE),
        scratch: makeCanvas(SIZE),
        stamp: makeBrushStamp(),
        toothAlpha,
        probe,
      };
      render();
    };
    const pending = timers.current;
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame.current);
      pending.forEach(clearTimeout);
    };
  }, [render]);

  function paint(from: { x: number; y: number }, to: { x: number; y: number }) {
    const l = layers.current;
    if (!l) return;
    const ctx = l.mask.getContext("2d")!;
    const distance = Math.hypot(to.x - from.x, to.y - from.y);
    const steps = Math.max(1, Math.ceil(distance / 10));
    for (let i = 1; i <= steps; i += 1) {
      const x = from.x + ((to.x - from.x) * i) / steps;
      const y = from.y + ((to.y - from.y) * i) / steps;
      ctx.drawImage(l.stamp, x - BRUSH_RADIUS, y - BRUSH_RADIUS);
    }
    scheduleRender();
    const now = performance.now();
    if (now - lastProgressCheck.current > 200) {
      lastProgressCheck.current = now;
      measureProgress();
    }
  }

  function spawnBubble(x: number, y: number) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const now = performance.now();
    if (now - lastBubble.current < 45) return;
    lastBubble.current = now;
    const bubble: Bubble = {
      id: nextId.current++,
      x: x + (Math.random() - 0.5) * 36,
      y: y + (Math.random() - 0.5) * 24,
      size: 10 + Math.random() * 22,
      dx: (Math.random() - 0.5) * 40,
    };
    setBubbles(previous => [...previous.slice(-40), bubble]);
    const timer = setTimeout(() => {
      setBubbles(previous => previous.filter(item => item.id !== bubble.id));
      timers.current.delete(timer);
    }, 1100);
    timers.current.add(timer);
  }

  function brush(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" && event.buttons === 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const local = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    setCursor(local);
    const point = { x: (local.x / rect.width) * SIZE, y: (local.y / rect.height) * SIZE };
    paint(lastPoint.current ?? point, point);
    lastPoint.current = point;
    spawnBubble(local.x, local.y);
  }

  function endStroke() {
    lastPoint.current = null;
    measureProgress();
  }

  return (
    <section className="brushing-section" aria-labelledby="brushing-heading">
      <div className="deco" aria-hidden="true">
        <CircleRing className="deco-svg" />
      </div>
      <div className="site-container brushing-grid">
        <div className="brushing-copy">
          <h2 id="brushing-heading" className="display">Good habits,<br /><Scribble>happy teeth</Scribble></h2>
          <p>Your smile deserves care between visits too. Brush twice a day for two minutes, floss once a day and see us every six months. We&rsquo;ll handle the rest.</p>
          <Link href="/#services" className="btn btn-dark">Explore our care</Link>
        </div>
        <div
          className={`brush-playground${done ? " is-clean" : ""}`}
          onPointerMove={brush}
          onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); lastPoint.current = null; brush(event); }}
          onPointerUp={event => { endStroke(); if (event.pointerType !== "mouse") setCursor(null); }}
          onPointerCancel={() => { endStroke(); setCursor(null); }}
          onPointerLeave={() => { endStroke(); setCursor(null); }}
        >
          <span className="tooth-blob" aria-hidden="true" />
          <canvas ref={canvasRef} width={SIZE} height={SIZE} className="brushing-canvas" role="img" aria-label="A stained tooth. Move a toothbrush over it to brush it white." />
          <span className="tooth-sticker" aria-hidden="true">{done ? <>squeaky<br />clean!</> : <>a little brush,<br />a lot of shine</>}</span>
          {cursor && <Image className="brush-cursor" src="/images/cursor.png" alt="" width={64} height={64} style={{ left: cursor.x, top: cursor.y }} />}
          {bubbles.map(bubble => (
            <span
              key={bubble.id}
              className="brush-bubble"
              aria-hidden="true"
              style={{ left: bubble.x, top: bubble.y, width: bubble.size, height: bubble.size, ["--dx" as string]: `${bubble.dx}px` }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
