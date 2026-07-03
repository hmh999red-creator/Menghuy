"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const total = scrollHeight - clientHeight;
      setProgress(total > 0 ? scrollTop / total : 0);
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-[200] h-[2px]" style={{ backgroundColor: "var(--border)" }}>
      <div
        className="h-full"
        style={{
          width: `${progress * 100}%`,
          backgroundColor: "#475569",
          transition: "width 0.05s linear",
        }}
      />
    </div>
  );
}
