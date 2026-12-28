import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import "./projectpage.css";

const PROJECTS = {
  musicbox: {
    title: "Time Machine",
    full: "www.time-machine.com",
    tag: "Web development",
    year: "2026",
    color: "#2f5bea",
    light: true,
    line: "I turned the history of the World Wide Web into a time machine you can travel through.",
    description:
      "A tribute to the World Wide Web, built as an interactive time machine. Every era of the internet is a stop you can visit, from the first page to today.",
    media: "/assets/timemachine.mp4",
    link: "https://www-tribute.vercel.app",
    tools: ["Figma", "React", "Vercel"],
    skills: ["Concept", "Interaction design", "Web development"],
  },
  brose: {
    title: "Forging Brosé",
    full: "Forging Brosé",
    tag: "Branding · 3D",
    year: "2026",
    color: "#e0463a",
    light: true,
    line: "I forged a 3D crest for a rosé brand where medieval knights meet wine.",
    description:
      "A 3D logo and showcase landing page for Brosé, a wine brand where medieval knights meet rosé. I modelled the crest in Blender, tested it with users and iterated on the feedback.",
    media: "/assets/brose.mp4",
    tools: ["Figma", "Blender", "Vercel"],
    skills: ["Branding", "3D in Blender", "Web development", "User research", "Iterating on feedback"],
  },
  fbf: {
    title: "Frame by Frame",
    full: "Frame by Frame",
    tag: "Animation",
    year: "2026",
    color: "#f2a13a",
    line: "I drew a character to life, one frame at a time.",
    description: "A character animation project exploring frame-by-frame illustration and motion.",
    media: "/assets/fbf.gif",
    tools: ["FlipaClip"],
    skills: ["Animation", "Illustration", "Character design"],
  },
  royallib: {
    title: "KB × Amexio",
    full: "KB Library × Amexio",
    tag: "UX research",
    year: "2026",
    color: "#b99cff",
    line: "I helped the Royal Library recommend books to people who don't know what they want yet.",
    description:
      "An industry project with Amexio, rethinking how the Royal Library can recommend books without users knowing exactly what they want.",
    media: "/assets/royallib.png",
    tools: ["Figma", "Miro"],
    skills: ["User research", "Concept development", "Stakeholder advice"],
  },
};
const IDS = Object.keys(PROJECTS);

function Media({ src, alt }) {
  return /\.(mp4|mov|webm)$/i.test(src) ? (
    <video src={src} autoPlay muted loop playsInline aria-label={alt} />
  ) : (
    <img src={src} alt={alt} />
  );
}

function ProjectPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = PROJECTS[id];
  const pageRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [wipe, setWipe] = useState(null);

  // Fade in, and start at the top every time the project changes
  useEffect(() => {
    setVisible(false);
    if (pageRef.current) pageRef.current.scrollTop = 0;
    const t = setTimeout(() => setVisible(true), 50);
    return () => clearTimeout(t);
  }, [id]);


  function goBack() {
    setVisible(false);
    sessionStorage.setItem("backToFridge", "1");
    setTimeout(() => navigate("/"), 400);
  }

  // Clicking a row: its colour grows to fill the screen, then the next project opens
  function openOther(key, e) {
    const r = e.currentTarget.getBoundingClientRect();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) return navigate(`/project/${key}`);
    setWipe({ color: "#ffc1db", r, grow: false });
    requestAnimationFrame(() => requestAnimationFrame(() => setWipe((w) => w && { ...w, grow: true })));
    setTimeout(() => {
      navigate(`/project/${key}`);
      setTimeout(() => setWipe(null), 120);
    }, 650);
  }

  if (!project) return <div>Project not found</div>;
  const num = IDS.indexOf(id) + 1;

  return (
    <div
      ref={pageRef}
      className={visible ? "pp-page metal pp-visible" : "pp-page metal"}
      onScroll={(e) => {
        const el = e.currentTarget;
        setProgress(el.scrollTop / (el.scrollHeight - el.clientHeight || 1));
      }}
    >
      <div className="pp-bar" style={{ width: `${progress * 100}%` }} />
      <div className="pp-top">
        <button type="button" className="pp-back" onClick={goBack}>
          ← Back
        </button>
        <span className="pp-small">
          (0{num}) {project.tag}
        </span>
      </div>

      {/* Two columns: the story on the left, the work on the right */}
      <div className="pp-main">
        <div className="pp-info">
          <h1 className="pp-line">{project.line}</h1>
          <div>
            <h4 className="pp-label">Tools</h4>
            <div className="pp-chips">
              {project.tools.map((t) => (
                <span key={t} className="pp-chip">
                  {t}
                </span>
              ))}
              {project.link && (
                <a className="pp-live" href={project.link} target="_blank" rel="noreferrer">
                  visit the website ↗
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="pp-media">
          <Media src={project.media} alt={project.full} />
          <p className="pp-desc">{project.description}</p>
        </div>
      </div>

      <section className="pp-more" aria-label="More projects">
        <h2>More projects</h2>
        <div className="pp-rows">
          {IDS.filter((k) => k !== id).map((k) => {
            const p = PROJECTS[k];
            return (
              <button
                key={k}
                type="button"
                className="pp-row"
                onClick={(e) => openOther(k, e)}
              >
                <span className="pp-num">(0{IDS.indexOf(k) + 1})</span>
                <span className="pp-t">{p.title}</span>
                <span className="pp-chip">{p.tag}</span>
                <span className="pp-yr">{p.year}</span>
              </button>
            );
          })}
        </div>
      </section>


      {wipe && (
        <div
          className="pp-wipe"
          style={
            wipe.grow
              ? { background: wipe.color, left: 0, top: 0, width: "100vw", height: "100vh" }
              : { background: wipe.color, left: wipe.r.left, top: wipe.r.top, width: wipe.r.width, height: wipe.r.height }
          }
        />
      )}
    </div>
  );
}

export default ProjectPage;
