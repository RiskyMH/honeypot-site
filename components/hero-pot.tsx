"use client";

import { useRef, useState, type CSSProperties, type MouseEvent } from "react";

type Drop = { id: number; ox: number; oy: number; tx: number; ty: number; size: number; delay: number };
type Warp = { originX: number; originY: number; dir: number; amt: number };

export function HeroPot({
  width,
  height,
  orbitScale = 1,
  imgClassName,
}: {
  width: number;
  height: number;
  orbitScale?: number;
  imgClassName?: string;
}) {
  const [burst, setBurst] = useState(0);
  const [warp, setWarp] = useState<Warp>({ originX: 50, originY: 85, dir: 1, amt: 1 });
  const [drops, setDrops] = useState<Drop[]>([]);
  const nextId = useRef(0);
  const wrapRef = useRef<HTMLDivElement>(null);

  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    setBurst((b) => b + 1);
    const wrap = wrapRef.current;
    if (!wrap) return;

    // Where on the pot was clicked (keyboard activation falls back to centre-top)
    const rect = wrap.getBoundingClientRect();
    const viaPointer = e.detail > 0 && e.clientX !== 0;
    const relX = viaPointer ? e.clientX - rect.left : rect.width / 2;
    const relY = viaPointer ? e.clientY - rect.top : rect.height * 0.38;
    const dx = relX / rect.width - 0.5; // -0.5 (left edge) .. 0.5 (right edge)
    const dy = relY / rect.height - 0.5;

    // Warp follows the click: pivot near the click, tilt away from it, harder near edges
    setWarp({
      originX: 50 + dx * 60,
      originY: 70 + dy * 40,
      dir: dx >= 0 ? 1 : -1,
      amt: 0.6 + Math.min(1, Math.abs(dx) * 2) * 0.9,
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const base = nextId.current;
    nextId.current += 9;
    const fresh: Drop[] = Array.from({ length: 9 }, (_, i) => {
      const angle = (i / 9) * Math.PI * 2 + Math.random() * 0.6;
      const dist = (38 + Math.random() * 48) * orbitScale;
      return {
        id: base + i,
        ox: relX,
        oy: relY,
        tx: Math.cos(angle) * dist,
        ty: Math.sin(angle) * dist - 20 * orbitScale,
        size: (6 + Math.random() * 6) * orbitScale + 3,
        delay: Math.random() * 70,
      };
    });
    const ids = new Set(fresh.map((d) => d.id));
    setDrops((prev) => [...prev, ...fresh]);
    window.setTimeout(() => {
      setDrops((prev) => prev.filter((d) => !ids.has(d.id)));
    }, 950);
  };

  return (
    <div ref={wrapRef} className="relative inline-block">
      <button
        type="button"
        onClick={onClick}
        aria-label="Honeypot"
        className="block cursor-pointer bg-transparent p-0"
      >
        <span
          key={burst}
          className={burst > 0 ? "pot-wiggle block" : "block"}
          style={
            {
              "--warp-origin": `${warp.originX}% ${warp.originY}%`,
              "--warp-dir": warp.dir,
              "--warp-amt": warp.amt,
            } as CSSProperties
          }
        >
          <img
            src="/honeypot.svg"
            srcSet="/honeypot.svg 1x, /honeypot.png 0.5x"
            alt="🍯 Honeypot Logo"
            width={width}
            height={height}
            className={imgClassName}
            style={{ color: "transparent" }}
          />
        </span>
      </button>

      {drops.map((d) => (
        <span
          key={d.id}
          aria-hidden="true"
          className="honey-drop pointer-events-none absolute rounded-full bg-primary"
          style={
            {
              left: d.ox,
              top: d.oy,
              width: d.size,
              height: d.size,
              marginLeft: -d.size / 2,
              marginTop: -d.size / 2,
              animationDelay: `${d.delay}ms`,
              "--tx": `${d.tx}px`,
              "--ty": `${d.ty}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
