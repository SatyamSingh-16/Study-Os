// components/BackgroundEffects.jsx
import React, { useEffect, useRef } from "react";

const BackgroundEffects = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      containerRef.current.style.setProperty("--mouse-x", `${e.clientX}px`);
      containerRef.current.style.setProperty("--mouse-y", `${e.clientY}px`);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 pointer-events-none z-0">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(600px at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(139, 127, 249, 0.15), transparent 80%)`,
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1F1B2D_1px,transparent_1px),linear-gradient(to_bottom,#1F1B2D_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-40" />
    </div>
  );
};

export default BackgroundEffects;
