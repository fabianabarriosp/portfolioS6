import { useState, useEffect, useRef } from "react";
import "./App.css";
import Magnet from "./Magnet";
import ProjectCard from "./ProjectCard";
import IdIntro from "./IdIntro";
import { Marquee, BoardingPass } from "./Sections";

const FW = 1512;
const FH = 982;

// Spreads the Figma layout over the whole screen and centres it.
// Magnet sizes stay the same; only the gaps between them stretch.
function layout() {
  const W = window.innerWidth, H = window.innerHeight;
  const kx = W / FW, ky = H / FH;
  const items = [
    ...MAGNETS.map((m) => [m.fx, m.fy, m.fw, m.fh]),
    ...CARDS.map((c) => [c.fx, c.fy, 186, 182]),
  ];
  const minX = Math.min(...items.map((i) => i[0]));
  const minY = Math.min(...items.map((i) => i[1]));
  const side = Math.max(16, W * 0.02);
  const top = Math.max(16, H * 0.03);
  const bottom = Math.max(48, H * 0.06); // room for the labels at the bottom
  let sx = Infinity, sy = Infinity;
  for (const [x, y, w, h] of items) {
    if (x > minX) sx = Math.min(sx, (W - 2 * side - w * kx) / (x - minX));
    if (y > minY) sy = Math.min(sy, (H - top - bottom - h * ky) / (y - minY));
  }
  const right = Math.max(...items.map(([x, , w]) => (x - minX) * sx + w * kx));
  const low = Math.max(...items.map(([, y, , h]) => (y - minY) * sy + h * ky));
  return {
    sx, sy, minX, minY,
    ox: (W - right) / 2,
    oy: top + (H - top - bottom - low) / 2,
  };
}
function px(figmaX) {
  const L = layout();
  return L.ox + (figmaX - L.minX) * L.sx;
}
function py(figmaY) {
  const L = layout();
  return L.oy + (figmaY - L.minY) * L.sy;
}
function pw(figmaW) {
  return (figmaW / FW) * window.innerWidth;
}
function ph(figmaH) {
  return (figmaH / FH) * window.innerHeight;
}

const MAGNETS = [
  {
    id: "F",
    src: "/assets/F.png",
    fx: 545,
    fy: 315,
    fw: 66,
    fh: 98,
    rotate: -6,
  },
  {
    id: "A1",
    src: "/assets/A1.png",
    fx: 620,
    fy: 322,
    fw: 62,
    fh: 80,
    rotate: 0.8,
  },
  {
    id: "B1",
    src: "/assets/B1.png",
    fx: 697,
    fy: 350,
    fw: 60,
    fh: 80,
    rotate: 2.3,
  },
  {
    id: "I1",
    src: "/assets/I1.png",
    fx: 765,
    fy: 330,
    fw: 30,
    fh: 80,
    rotate: -4.5,
  },
  {
    id: "A2",
    src: "/assets/A2.png",
    fx: 813,
    fy: 330,
    fw: 63,
    fh: 83,
    rotate: 0.8,
  },
  {
    id: "N",
    src: "/assets/N.png",
    fx: 890,
    fy: 327,
    fw: 65,
    fh: 83,
    rotate: 7,
  },
  {
    id: "A3",
    src: "/assets/A3.png",
    fx: 960,
    fy: 305,
    fw: 67,
    fh: 84,
    rotate: -1.6,
  },
  {
    id: "B2",
    src: "/assets/B2.png",
    fx: 849,
    fy: 471,
    fw: 56,
    fh: 83,
    rotate: -3,
  },
  {
    id: "A4",
    src: "/assets/A4.png",
    fx: 930,
    fy: 456,
    fw: 65,
    fh: 83,
    rotate: 1,
  },
  {
    id: "R1",
    src: "/assets/R1.png",
    fx: 1015,
    fy: 450,
    fw: 67,
    fh: 90,
    rotate: 9,
  },
  {
    id: "R2",
    src: "/assets/R2.png",
    fx: 1097,
    fy: 453,
    fw: 65,
    fh: 88,
    rotate: -2,
  },
  {
    id: "I2",
    src: "/assets/I2.png",
    fx: 1188,
    fy: 451,
    fw: 20,
    fh: 80,
    rotate: 0,
  },
  {
    id: "O",
    src: "/assets/O.png",
    fx: 1232,
    fy: 465,
    fw: 65,
    fh: 83,
    rotate: 2,
  },
  {
    id: "S",
    src: "/assets/S.png",
    fx: 1307,
    fy: 445,
    fw: 70,
    fh: 95,
    rotate: 2,
  },
  {
    id: "venezuela",
    src: "/assets/venezuela.png",
    fx: 200,
    fy: 55,
    fw: 99,
    fh: 109,
    rotate: -5,
  },
  {
    id: "portugal",
    src: "/assets/portugal.png",
    fx: 410,
    fy: 286,
    fw: 97,
    fh: 161,
    rotate: 0,
  },
  {
    id: "london",
    src: "/assets/london.png",
    fx: 750,
    fy: 23,
    fw: 130,
    fh: 200,
    rotate: 1,
  },
  {
    id: "madrid",
    src: "/assets/madrid.png",
    fx: 893,
    fy: 140,
    fw: 170,
    fh: 147,
    rotate: 15,
  },
  {
    id: "malta",
    src: "/assets/malta.png",
    fx: 1350,
    fy: 305,
    fw: 95,
    fh: 105,
    rotate: 0,
  },
  {
    id: "me",
    src: "/assets/me.png",
    fx: 1137,
    fy: 100,
    fw: 227,
    fh: 295,
    rotate: 7,
  },
  {
    id: "star",
    src: "/assets/star.png",
    fx: 1330,
    fy: 133,
    fw: 70,
    fh: 72,
    rotate: -5,
  },
  {
    id: "lasvegas",
    src: "/assets/lasvegas.png",
    fx: 1027,
    fy: 14,
    fw: 241,
    fh: 173,
    rotate: -2.6,
  },
  {
    id: "abudhabi",
    src: "/assets/abudhabi.png",
    fx: 700,
    fy: 615,
    fw: 137,
    fh: 120,
    rotate: -6.2,
  },
  {
    id: "dublin",
    src: "/assets/dublin.png",
    fx: 605,
    fy: 800,
    fw: 155,
    fh: 159,
    rotate: -10.8,
  },
  {
    id: "smiley",
    src: "/assets/smiley.png",
    fx: 204,
    fy: 870,
    fw: 80,
    fh: 82,
    rotate: -1.3,
  },
  {
    id: "singapore",
    src: "/assets/singapore.png",
    fx: 1249,
    fy: 780,
    fw: 180,
    fh: 175,
    rotate: 9.2,
  },
  {
    id: "switzerland",
    src: "/assets/switzerland.png",
    fx: 963,
    fy: 800,
    fw: 181,
    fh: 129,
    rotate: -1.0,
  },
  {
    id: "arsenal",
    src: "/assets/arsenal.png",
    fx: 1258,
    fy: 560,
    fw: 160,
    fh: 212,
    rotate: 1.9,
  },
  {
    id: "paperclip",
    src: "/assets/paperclip.png",
    fx: 577,
    fy: 461,
    fw: 35,
    fh: 85,
    rotate: 4.9,
  },
  {
    id: "concert",
    src: "/assets/concert ticket.png",
    fx: 320,
    fy: 30,
    fw: 391,
    fh: 213,
    rotate: 5,
  },
  {
    id: "button",
    src: "/assets/button.png",
    fx: 1235,
    fy: 578,
    fw: 64,
    fh: 64,
    rotate: 18.1,
  },
  {
    id: "photostrip",
    src: "/assets/photostrip.png",
    fx: 254,
    fy: 500,
    fw: 255,
    fh: 374,
    rotate: 1.3,
  },
  {
    id: "mexico",
    src: "/assets/mexico.png",
    fx: 259,
    fy: 460,
    fw: 114,
    fh: 125,
    rotate: -7.0,
  },
  {
    id: "postit",
    src: "/assets/postit.png",
    fx: 425,
    fy: 698,
    fw: 220,
    fh: 133,
    rotate: 0,
  },
];

const LETTERS = new Set(["F", "A1", "B1", "I1", "A2", "N", "A3", "B2", "A4", "R1", "R2", "I2", "O", "S"]);
const CARDS = [
  { id: "musicbox", src: "/assets/timemachine.mp4", fx: 220, fy: 215, rotate: -15 },
  { id: "brose", src: "/assets/brose.mp4", fx: 558, fy: 493, rotate: 5.1 },
  { id: "fbf", src: "/assets/fbf.gif", fx: 1075, fy: 577, rotate: 3.1 },
  { id: "royallib", src: "/assets/royallib.png", fx: 759, fy: 625, rotate: -2 },
];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const out = (t) => 1 - Math.pow(1 - t, 3);

// Magnet engine: after the intro the magnets pop and drop onto the fridge by themselves,
// then keep gently floating in 3D and tilt with the mouse.
// It only moves the inner ".m3d" / ".card-float" boxes, so dragging, clicks and all magnet animations keep working.
function useFloatingMagnets(stageRef, startRef, sheenRef) {
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tmx = 0, tmy = 0, mx = 0, my = 0, raf;

    function onMove(e) {
      tmx = e.clientX / window.innerWidth - 0.5;
      tmy = e.clientY / window.innerHeight - 0.5;
      if (sheenRef.current) sheenRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    }
    window.addEventListener("pointermove", onMove);

    const info = MAGNETS.map((m, i) => ({
      m,
      letter: LETTERS.has(m.id),
      i,
      hrx: ((i * 23) % 50) - 25,
      hry: ((i * 37) % 70) - 35,
      hrz: ((i * 17) % 40) - 20,
      sp: 0.6 + ((i * 13) % 7) / 10,
      ph: i * 1.3,
      el: null,
    }));
    const cards = CARDS.map((c) => ({ c, el: null }));

    function tick(now) {
      raf = requestAnimationFrame(tick);
      const stage = stageRef.current;
      if (!stage) return;
      if (stage.getBoundingClientRect().bottom <= 0) return; // off screen: do nothing
      const H = window.innerHeight;
      const time = now / 1000;
      // seconds since the magnets started arriving (null = still behind the ID card intro)
      const e = calm ? 99 : startRef.current == null ? -1 : (now - startRef.current) / 1000;
      mx += (tmx - mx) * 0.06;
      my += (tmy - my) * 0.06;

      for (const it of info) {
        if (!it.el || !it.el.isConnected) it.el = stage.querySelector(`[data-float="${it.m.id}"]`);
        const el = it.el;
        if (!el) continue;
        if (el.dataset.still) {
          el.style.transform = "";
          el.style.opacity = "";
          continue;
        }
        let dy = 0, dz = 0, rx = 0, ry = 0, rz = 0, sc = 1, t;
        if (it.letter) {
          // letters drop in one after another
          t = out(seg(e, 0.6 + it.i * 0.06, 1.2 + it.i * 0.06));
          dy = -(1 - t) * H * 1.2;
          dz = (1 - t) * 200;
          rx = (1 - t) * 40;
          rz = (1 - t) * 50;
        } else {
          // the other magnets pop out of the fridge
          t = out(seg(e, (it.i - 14) * 0.03, 0.7 + (it.i - 14) * 0.03));
          dz = (1 - t) * 400;
          rx = it.hrx * 2 * (1 - t);
          ry = it.hry * 2 * (1 - t);
          rz = it.hrz * (1 - t);
          sc = 0.4 + 0.6 * t;
        }
        const bob = calm ? 0 : Math.sin(time * it.sp + it.ph) * 5;
        const rock = calm ? 0 : Math.sin(time * it.sp * 0.7 + it.ph) * 6;
        el.style.opacity = t > 0 ? "" : "0";
        el.style.transform = `translate3d(${-mx * 14}px, ${dy + bob - my * 10}px, ${dz + 8}px) rotateX(${rx - my * 16}deg) rotateY(${ry + mx * 22 + rock}deg) rotateZ(${rz}deg) scale(${sc})`;
      }

      cards.forEach((cd, i) => {
        if (!cd.el || !cd.el.isConnected) cd.el = stage.querySelector(`[data-card="${cd.c.id}"]`);
        const el = cd.el;
        if (!el) return;
        const t = out(seg(e, 1.6 + i * 0.12, 2.3 + i * 0.12));
        el.parentElement.style.opacity = t;
        el.parentElement.style.pointerEvents = t > 0.5 ? "auto" : "none";
        if (el.dataset.still) {
          el.style.transform = "";
          return;
        }
        const bob = calm ? 0 : Math.sin(time * 1.1 + i * 2.1) * 4;
        el.style.transform = `translate3d(${-mx * 10}px, ${(1 - t) * 120 + bob}px, ${(1 - t) * 300 + 12}px) rotateX(${(1 - t) * -50 - my * 12}deg) rotateY(${mx * 16}deg)`;
      });
    }
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, [stageRef, startRef, sheenRef]);
}

function App() {
  const [intro, setIntro] = useState(() => !sessionStorage.getItem("introSeen"));
  const stageRef = useRef(null);
  const sheenRef = useRef(null);
  const tipRef = useRef(null);
  // When the magnets start arriving: right away, or once the ID card intro is done
  const startRef = useRef(null);
  if (startRef.current == null && !intro) {
    startRef.current = sessionStorage.getItem("backToFridge") ? -100000 : performance.now();
  }
  function endIntro() {
    sessionStorage.setItem("introSeen", "1");
    startRef.current = performance.now();
    setIntro(false);
  }
  const [, forceUpdate] = useState(0);
  useEffect(() => {
    const onResize = () => forceUpdate((n) => n + 1);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // No scrolling while the ID card intro is showing
  useEffect(() => {
    document.documentElement.classList.toggle("lock", intro);
    return () => document.documentElement.classList.remove("lock");
  }, [intro]);

  // Coming back from a project: the magnets are already on the fridge
  useEffect(() => {
    sessionStorage.removeItem("backToFridge");
  }, []);

  useFloatingMagnets(stageRef, startRef, sheenRef);

  // Little "drag the magnets" label that follows the mouse on the fridge
  useEffect(() => {
    let down = false;
    function move(e) {
      const tip = tipRef.current, st = stageRef.current;
      if (!tip || !st) return;
      const r = st.getBoundingClientRect();
      const inside = e.clientY >= r.top && e.clientY <= r.bottom && !intro && !down;
      tip.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 18}px)`;
      tip.style.opacity = inside ? "1" : "0";
    }
    const press = () => {
      down = true;
      if (tipRef.current) tipRef.current.style.opacity = "0";
    };
    const release = () => (down = false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
    };
  }, [intro]);

  return (
    <>
      <div className="metal metal-bg" />
      <div className="sheen" ref={sheenRef} />
      {intro && <IdIntro onDone={endIntro} />}
      <div className="drag-tip" ref={tipRef} aria-hidden="true">
        drag the magnets
      </div>

      <section className="stage" ref={stageRef} aria-label="My fridge">
        <div className="fridge-container">
          {CARDS.map((c) => (
            <ProjectCard
              key={c.id}
              src={c.src}
              startX={px(c.fx)}
              startY={py(c.fy)}
              width={pw(186)}
              height={ph(182)}
              rotate={c.rotate}
              projectId={c.id}
            />
          ))}

          {MAGNETS.map((m) => (
            <Magnet
              key={m.id}
              id={m.id}
              src={m.src}
              startX={px(m.fx)}
              startY={py(m.fy)}
              width={pw(m.fw)}
              height={ph(m.fh)}
              rotate={m.rotate}
              zIndexOverride={5}
            />
          ))}

          <div className="stage-foot">
            <span>Eindhoven, NL</span>
            <span>Scroll ↓</span>
          </div>
        </div>
      </section>

      <Marquee />
      <BoardingPass />
    </>
  );
}

export default App;
