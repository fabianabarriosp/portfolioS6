import { useEffect, useRef, useState } from "react";
import "./sections.css";

const SKILLS = ["UX/UI Design", "Branding", "3D in Blender", "Frontend", "Motion", "Prototyping", "User Research"];
const EMAIL = "fabianabarriosp@gmail.com";
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Big skills band that moves faster when you scroll faster
export function Marquee() {
  const rowRef = useRef(null);
  useEffect(() => {
    let off = 0, vel = 0, lastY = window.scrollY, last = performance.now(), raf;
    function tick(now) {
      const dt = Math.min(50, now - last) / 1000;
      last = now;
      vel = vel * 0.9 + (window.scrollY - lastY) * 0.1;
      lastY = window.scrollY;
      if (!calm()) off += dt * 60 + Math.abs(vel) * 0.8;
      const row = rowRef.current;
      if (row) row.style.transform = `translateX(${-(off % (row.scrollWidth / 2 || 1))}px)`;
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const items = [0, 1].flatMap((k) =>
    SKILLS.flatMap((s, i) => [
      <span key={`t${k}${i}`}>{s}</span>,
      <span key={`i${k}${i}`} className="mstar" aria-hidden="true">✶</span>,
    ])
  );
  return (
    <section className="marq" aria-label="Skills">
      <div className="mrow" ref={rowRef}>{items}</div>
    </section>
  );
}

// Contact: a 3D boarding pass that rises in and tilts with the mouse
export function BoardingPass() {
  const wrapRef = useRef(null);
  const ticketRef = useRef(null);
  const [msg, setMsg] = useState("");
  const [stamped, setStamped] = useState(false);

  useEffect(() => {
    let mx = 0, my = 0, tmx = 0, tmy = 0, raf;
    const onMove = (e) => {
      tmx = e.clientX / window.innerWidth - 0.5;
      tmy = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove);
    function tick() {
      mx += (tmx - mx) * 0.06;
      my += (tmy - my) * 0.06;
      const w = wrapRef.current, t = ticketRef.current;
      if (w && t) {
        const r = w.getBoundingClientRect();
        const k = calm() ? 1 : 1 - Math.pow(1 - Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight * 0.7))), 3);
        t.style.transform = `translateY(${(1 - k) * 120}px) rotateX(${(1 - k) * 40 - my * 14}deg) rotateY(${mx * 18}deg) rotateZ(${(1 - k) * -6 - 1.5}deg)`;
      }
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setMsg("email copied ✓");
    } catch {
      setMsg("select the email, ⌘C");
    }
    setStamped(false);
    requestAnimationFrame(() => setStamped(true));
    setTimeout(() => setMsg(""), 2200);
  }

  return (
    <footer className="contact" id="contact">
      <h2 className="ctitle">
        Next stop:
        <br />
        your team.
      </h2>
      <div className="tkwrap" ref={wrapRef}>
        <div className="ticket" ref={ticketRef}>
          <div className="tmain">
            <div className="trow">
              <span>Boarding pass</span>
              <span>Flight FB 2027 · one way</span>
            </div>
            <div className="troute">
              <div>
                <span className="tcode">EIN</span>
                <span className="tsmall">Eindhoven</span>
              </div>
              <span className="tplane">✈</span>
              <div>
                <span className="tcode">YOU</span>
                <span className="tsmall">Your team</span>
              </div>
            </div>
            <div className="tgrid">
              <div><span className="tl">Passenger</span><b>Fabiana Barrios Peña</b></div>
              <div><span className="tl">Class</span><b>UX/UI designer</b></div>
              <div><span className="tl">Email</span><b className="tsel">{EMAIL}</b></div>
              <div>
                <span className="tl">LinkedIn</span>
                <b>
                  <a href="https://www.linkedin.com/in/fabianabarriospeña/" target="_blank" rel="noreferrer">
                    fabianabarriospeña ↗
                  </a>
                </b>
              </div>
              <div><span className="tl">Departs</span><b>Whenever you're ready</b></div>
              <div><span className="tl">Status</span><b>Looking for an internship</b></div>
            </div>
          </div>
          <div className="tstub">
            {/* passport stamp: click it to copy the email */}
            <button
              type="button"
              className={stamped ? "tstamp stamped" : "tstamp"}
              onClick={copy}
              aria-label="Copy my email"
            >
              <span className="tstamp-ink">
                <svg viewBox="0 0 200 200" aria-hidden="true">
                  <defs>
                    <path id="stamp-ring" d="M100,100 m-71,0 a71,71 0 1,1 142,0 a71,71 0 1,1 -142,0" />
                  </defs>
                  <circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" strokeWidth="4" />
                  <circle cx="100" cy="100" r="89" fill="none" stroke="currentColor" strokeWidth="1.2" />
                  <circle cx="100" cy="100" r="60" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <text className="tstamp-ring">
                    <textPath href="#stamp-ring" textLength="440" lengthAdjust="spacing">
                      LET'S TALK ✶ LET'S TALK ✶ LET'S TALK ✶
                    </textPath>
                  </text>
                  <text className="tstamp-mid" x="100" y="96" textAnchor="middle">LET'S</text>
                  <text className="tstamp-mid" x="100" y="124" textAnchor="middle">TALK</text>
                </svg>
              </span>
            </button>
            <span className="tstamp-msg" aria-live="polite">{msg}</span>
          </div>
        </div>
      </div>
      <p className="cfoot">©2026 Fabiana Barrios Peña · Eindhoven</p>
    </footer>
  );
}
