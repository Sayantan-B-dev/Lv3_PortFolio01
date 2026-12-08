"use client";

export function SkipLink() {
  return (
    <a
      href="#main-content"
      className="skip-link"
      onClick={(e) => {
        const el = document.getElementById("main-content");
        if (!el) return;
        e.preventDefault();
        el.focus({ preventScroll: true });
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      Skip to content
    </a>
  );
}
