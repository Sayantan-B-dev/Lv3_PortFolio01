"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const y = window.scrollY || doc.scrollTop;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
      setVisible(y > window.innerHeight * 0.6);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <a
      href="#top"
      aria-label="Back to top"
      className={visible ? "back-to-top back-to-top--show" : "back-to-top"}
    >
      <svg className="back-to-top__ring" viewBox="0 0 36 36" aria-hidden="true">
        <circle className="back-to-top__track" cx="18" cy="18" r="16" pathLength="100" />
        <circle
          className="back-to-top__bar"
          cx="18"
          cy="18"
          r="16"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset={100 - progress * 100}
        />
      </svg>
      <ArrowUp className="back-to-top__icon" aria-hidden="true" />
    </a>
  );
}
