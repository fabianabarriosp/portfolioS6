import { useEffect, useRef, useState } from "react";
import "./idintro.css";

const T = 14; // card thickness in px
const N = 28; // layers that make the edge
const EASE = "cubic-bezier(.5,0,.2,1)";
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function IdIntro({ onDone }) {
  const cardRef = useRef(null);
  const shadowRef = useRef(null);
  const btnRef = useRef(null);
  const scanRef = useRef(null);
  const grantedRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;
  const hoverRef = useRef(false);
  const angleRef = useRef(-25);
  const spinRef = useRef(true);
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState(false);

  // Spin the card until it is clicked
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let last = performance.now();
    let frame;
    function tick(now) {
      const dt = Math.min(50, now - last) / 1000;
      last = now;
      if (spinRef.current) {
        if (!calm) angleRef.current += dt * (hoverRef.current ? 12 : 40);
        const angle = angleRef.current;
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
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  // Security scan, then the pink doors slide open
  async function enter() {
    if (busy) return;
    setBusy(true);
    spinRef.current = false;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) {
      doneRef.current();
      return;
    }
    const card = cardRef.current;

    // 1. Turn the card to face the front
    const a = angleRef.current;
    let to = Math.round(a / 360) * 360;
    if (to < a - 20) to += 360;
    card.style.setProperty("--dim", "0");
    shadowRef.current.style.setProperty("--sx", "1");
    await card.animate(
      [
        { transform: `rotateX(6deg) rotateY(${a}deg)` },
        { transform: `rotateX(0deg) rotateY(${to}deg)` },
      ],
      { duration: 600, easing: EASE, fill: "forwards" }
    ).finished;

    // 2. Green scanner light sweeps down the card
    await scanRef.current.animate(
      [
        { opacity: 0, top: "-5%" },
        { opacity: 1, top: "0%", offset: 0.1 },
        { opacity: 1, top: "92%", offset: 0.9 },
        { opacity: 0, top: "95%" },
      ],
      { duration: 1100, easing: "linear", fill: "forwards" }
    ).finished;

    // 3. ACCESS GRANTED
    await grantedRef.current.animate(
      [
        { opacity: 0, transform: "translate(-50%, 10px)" },
        { opacity: 1, transform: "translate(-50%, 0)" },
      ],
      { duration: 260, easing: EASE, fill: "forwards" }
    ).finished;
    await wait(450);

    // 4. The pink splits into two doors that slide open
    setOpen(true);
    btnRef.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" });
    grantedRef.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" });
    leftRef.current.animate([{ transform: "translateX(0)" }, { transform: "translateX(-100%)" }], {
      duration: 800,
      easing: EASE,
      fill: "forwards",
    });
    await rightRef.current.animate([{ transform: "translateX(0)" }, { transform: "translateX(100%)" }], {
      duration: 800,
      easing: EASE,
      fill: "forwards",
    }).finished;

    doneRef.current();
  }

  const layers = (
    <>
      <div className="intro-metal" />
      <div className="intro-gloss" />
      <div className="intro-shine" />
      <div className="intro-shade" />
    </>
  );

  return (
    <div className={open ? "intro intro-open" : "intro"}>
      <div className="intro-half intro-half-l" ref={leftRef} />
      <div className="intro-half intro-half-r" ref={rightRef} />
      <button
        type="button"
        ref={btnRef}
        className={busy ? "intro-wrap intro-busy" : "intro-wrap"}
        aria-label="Enter Fabiana's portfolio"
        onClick={enter}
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
        <div className="intro-scan" ref={scanRef} />
      </button>
      <div className="intro-granted" ref={grantedRef}>
        ACCESS GRANTED
      </div>
    </div>
  );
}

export default IdIntro;
