"use client";

import DentalAccents from "./DentalAccents";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";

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
    const timer = setTimeout(() => { setSparkles(previous => previous.filter(item => item.id !== sparkle.id)); timers.current.delete(timer); }, 650);
    timers.current.add(timer);
  }

  return (
    <section className="brushing-section section-space" aria-labelledby="brushing-heading">
      <DentalAccents />
      <div className="site-container brushing-grid">
        <div className="brushing-copy"><p className="eyebrow">A LITTLE EVERYDAY LOVE</p><h2 id="brushing-heading">Good habits.<br /><em>Happy teeth.</em></h2><p>Your smile deserves care between visits, too. Let’s make looking after it feel like second nature.</p><Link href="/#services" className="pill-button">Explore our care <ArrowUpRight size={20} /></Link><span className="brush-instruction"><Sparkles size={18} /> Move or swipe over the tooth. Make it shine.</span></div>
        <div className="brush-playground" onPointerMove={brush} onPointerDown={event => { event.currentTarget.setPointerCapture(event.pointerId); brush(event); }} onPointerUp={event => { if (event.pointerType !== "mouse") setCursor(null); }} onPointerCancel={() => setCursor(null)} onPointerLeave={() => setCursor(null)}>
          <span className="tooth-orbit" aria-hidden="true" /><Image src="/images/large-tooth.png" alt="Interactive tooth illustration — move a toothbrush over it to reveal sparkles" fill sizes="(max-width: 800px) 90vw, 500px" className="brushing-tooth" draggable={false} />
          <span className="tooth-sticker" aria-hidden="true">a little brush,<br /><em>a little sparkle.</em></span>
          {cursor && <Image className="brush-cursor" src="/images/cursor.png" alt="" width={64} height={64} style={{ left: cursor.x, top: cursor.y }} />}
          {sparkles.map(sparkle => <Sparkles key={sparkle.id} className="brush-sparkle" size={26} style={{ left: sparkle.x, top: sparkle.y }} aria-hidden="true" />)}
        </div>
      </div>
    </section>
  );
}
