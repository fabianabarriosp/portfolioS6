import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ProjectCard({
  src,
  startX,
  startY,
  width,
  height,
  rotate,
  projectId,
}) {
  const [clicked, setClicked] = useState(false);
  const navigate = useNavigate();

  function handleClick() {
    setClicked(true);
    setTimeout(() => navigate(`/project/${projectId}`), 600);
  }

  const isVideo =
    src.endsWith(".mov") || src.endsWith(".mp4") || src.endsWith(".webm");

  const mediaStyle = {
    display: "block",
    width: "100%",
    height: "100%",
    cursor: "pointer",
    userSelect: "none",
    borderRadius: 12,
    objectFit: "cover",
    transform: clicked
      ? "perspective(1200px) rotateY(-90deg) scale(1.1)"
      : `rotate(${rotate || 0}deg)`,
    transformOrigin: "left center",
    transition: clicked
      ? "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)"
      : "transform 0.3s",
  };

  return (
    // The outer box holds the spot on the fridge; the inner one floats in 3D (moved by App.jsx)
    <div
      className="card-hold"
      style={{
        position: "absolute",
        left: startX,
        top: startY,
        width,
        height,
        perspective: 1000,
        zIndex: clicked ? 999 : 2,
      }}
    >
      <div
        className="card-float"
        data-card={projectId}
        data-still={clicked ? "1" : undefined}
      >
        {isVideo ? (
          <video
            src={src}
            onClick={handleClick}
            style={mediaStyle}
            autoPlay
            loop
            muted
            playsInline
            draggable={false}
          />
        ) : (
          <img
            src={src}
            onClick={handleClick}
            style={mediaStyle}
            alt=""
            draggable={false}
          />
        )}
      </div>
    </div>
  );
}

export default ProjectCard;
