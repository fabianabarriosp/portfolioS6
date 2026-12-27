import { useEffect, useRef, useState } from "react";
import "./idintro.css";

const T = 14; // card thickness in px
const N = 28; // layers that make the edge

function IdIntro({ onDone }) {
  const cardRef = useRef(null);
  const shadowRef = useRef(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  const [leaving, setLeaving] = useState(false);
  const hoverRef = useRef(false);

  // Spin the card
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let angle = -25;
    let last = performance.now();
    let frame;
    function tick(now) {
      const dt = Math.min(50, now - last) / 1000;
      last = now;
      if (!calm) angle += dt * (hoverRef.current ? 12 : 40);
      const bob = calm ? 0 : Math.sin(now / 900) * 6;
      const c = Math.cos((angle * Math.PI) / 180);
      const card = cardRef.current;
      if (card) {
        card.style.transform = `translateY(${bob}px) rotateX(6deg) rotateY(${angle}deg)`;
        const gx = ((((angle % 360) + 360) % 360) / 360) * 100;
        card.style.setProperty("--gx", `${100 - gx}%`);
        card.style.setProperty("--dim", Math.max(0, 0.25 - Math.abs(c) * 0.25).toFixed(3));
      }
      if (shadowRef.current) {
        shadowRef.current.style.setProperty("--sx", (0.2 + 0.8 * Math.abs(c)).toFixed(3));
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  // When the fade is finished, remove the intro
  useEffect(() => {
    if (!leaving) return;
    const t = setTimeout(() => doneRef.current(), 700);
    return () => clearTimeout(t);
  }, [leaving]);

  const layers = (
    <>
      <div className="intro-metal" />
      <div className="intro-gloss" />
      <div className="intro-shine" />
      <div className="intro-shade" />
    </>
  );

  return (
    <div className={leaving ? "intro intro-out" : "intro"}>
      <button
        type="button"
        className="intro-wrap"
        aria-label="Enter Fabiana's portfolio"
        onClick={() => setLeaving(true)}
        onMouseEnter={() => (hoverRef.current = true)}
        onMouseLeave={() => (hoverRef.current = false)}
      >
        <div className="intro-shadow" ref={shadowRef} />
        <div className="intro-card" ref={cardRef}>
          {Array.from({ length: N }, (_, i) => (
            <div
              key={i}
              className="intro-slice"
              style={{ transform: `translateZ(${-T / 2 + (T * i) / (N - 1)}px)` }}
            />
          ))}
          <div className="intro-face" style={{ transform: `translateZ(${T / 2 + 0.3}px)` }}>
            <img src="/assets/id-front.png" alt="Fabiana's ID card, front" draggable={false} />
            {layers}
          </div>
          <div
            className="intro-face"
            style={{ transform: `rotateY(180deg) translateZ(${T / 2 + 0.3}px)` }}
          >
            <img src="/assets/id-back.png" alt="Fabiana's ID card, back" draggable={false} />
            {layers}
          </div>
        </div>
      </button>
    </div>
  );
}

export default IdIntro;
