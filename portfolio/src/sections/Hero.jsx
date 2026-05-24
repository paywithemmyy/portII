import { useEffect, useRef } from "react";
import "./Hero.css";

const ROLES = ["Frontend Developer", "React Engineer", "UI Craftsman", "Web Builder"];

export default function Hero() {
  const roleRef = useRef(null);
  const idx = useRef(0);
  const charIdx = useRef(0);
  const deleting = useRef(false);
  const timer = useRef(null);

  useEffect(() => {
    function type() {
      const word = ROLES[idx.current];
      if (!deleting.current) {
        charIdx.current++;
        if (roleRef.current) roleRef.current.textContent = word.slice(0, charIdx.current);
        if (charIdx.current === word.length) {
          deleting.current = true;
          timer.current = setTimeout(type, 1800);
          return;
        }
      } else {
        charIdx.current--;
        if (roleRef.current) roleRef.current.textContent = word.slice(0, charIdx.current);
        if (charIdx.current === 0) {
          deleting.current = false;
          idx.current = (idx.current + 1) % ROLES.length;
          timer.current = setTimeout(type, 300);
          return;
        }
      }
      timer.current = setTimeout(type, deleting.current ? 60 : 90);
    }
    timer.current = setTimeout(type, 600);
    return () => clearTimeout(timer.current);
  }, []);

  return (
    <section className="hero">
      {/* Decorative grid */}
      <div className="hero__grid" aria-hidden="true">
        {Array.from({ length: 64 }).map((_, i) => <span key={i} className="hero__grid-cell" />)}
      </div>

      {/* Floating blobs */}
      <div className="hero__blob hero__blob--1" aria-hidden="true" />
      <div className="hero__blob hero__blob--2" aria-hidden="true" />

      <div className="hero__content">
        <div className="hero__badge">
          <span className="hero__badge-dot" />
          Available for opportunities
        </div>

        <h1 className="hero__name">
          <span className="hero__name-line hero__name-line--1">Olaide</span>
          <span className="hero__name-line hero__name-line--2">
            <em>Olamide</em>
            <span className="hero__name-dot">.</span>
          </span>
        </h1>

        <div className="hero__role-wrap">
          <span className="hero__role-prefix">I'm a </span>
          <span className="hero__role" ref={roleRef} />
          <span className="hero__cursor">|</span>
        </div>

        <p className="hero__desc">
          Crafting clean, interactive web experiences with React, JavaScript &amp; CSS.
          Turning ideas into pixels — one commit at a time.
        </p>

        <div className="hero__actions">
          <button
            className="hero__btn hero__btn--primary"
            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
          >
            View My Work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4 11v2h12l-5.5 5.5 1.42 1.42L19.84 12l-7.92-7.92L10.5 5.5 16 11H4z"/></svg>
          </button>
          <a className="hero__btn hero__btn--secondary" href="https://github.com/paywithemmyy" target="_blank" rel="noreferrer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
            GitHub
          </a>
        </div>

        <div className="hero__stats">
          <div className="hero__stat"><span>3+</span>Core Skills</div>
          <div className="hero__stat-div" />
          <div className="hero__stat"><span>5+</span>Projects Built</div>
          <div className="hero__stat-div" />
          <div className="hero__stat"><span>∞</span>Curiosity</div>
        </div>
      </div>

      <div className="hero__scroll-hint" aria-hidden="true">
        <span>scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}
