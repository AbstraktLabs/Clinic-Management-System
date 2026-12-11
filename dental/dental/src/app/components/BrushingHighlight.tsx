"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";

interface Sparkle { id: number; x: number; y: number; }

export default function BrushingHighlight() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const timers = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());
  const lastSpawn = useRef(0);
  const nextId = useRef(0);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  function brush(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" && event.buttons === 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const point = { x: event.clientX - rect.left, y: event.clientY - rect.top };
    setCursor(point);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || Date.now() - lastSpawn.current < 70) return;
    lastSpawn.current = Date.now();
    const sparkle = { ...point, id: nextId.current++ };
    setSparkles(previous => [...previous, sparkle]);
    const timer = setTimeout(() => {
      setSparkles(previous => previous.filter(item => item.id !== sparkle.id));
      timers.current.delete(timer);
    }, 650);
    timers.current.add(timer);
  }

  return (
    <section className="brushing-section" aria-labelledby="brushing-heading">
      <div className="site-container brushing-grid">
        <div className="brushing-copy">
          <h2 id="brushing-heading" className="display">Good habits,<br /><span className="mark">happy teeth</span></h2>
          <p>Your smile deserves care between visits too. Brush twice a day for two minutes, floss once a day and see us every six months. We&rsquo;ll handle the rest.</p>
          <Link href="/#services" className="btn btn-dark">Explore our care</Link>
          <span className="brush-instruction"><Sparkles size={18} /> Move or swipe over the tooth. Make it shine.</span>
        </div>
        <div
          className="brush-playground"
          onPointerMove={brush}
          onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); brush(event); }}
          onPointerUp={event => { if (event.pointerType !== "mouse") setCursor(null); }}
          onPointerCancel={() => setCursor(null)}
          onPointerLeave={() => setCursor(null)}
        >
          <span className="tooth-blob" aria-hidden="true" />
          <Image src="/images/large-tooth.png" alt="Interactive tooth illustration. Move a toothbrush over it to reveal sparkles" fill sizes="(max-width: 800px) 90vw, 500px" className="brushing-tooth" draggable={false} />
          <span className="tooth-sticker" aria-hidden="true">a little brush,<br />a little sparkle</span>
          {cursor && <Image className="brush-cursor" src="/images/cursor.png" alt="" width={64} height={64} style={{ left: cursor.x, top: cursor.y }} />}
          {sparkles.map(sparkle => <Sparkles key={sparkle.id} className="brush-sparkle" size={26} style={{ left: sparkle.x, top: sparkle.y }} aria-hidden="true" />)}
        </div>
      </div>
    </section>
  );
}
