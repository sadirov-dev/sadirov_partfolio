"use client";
import { useEffect, useState, useRef } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  FileText,
  Menu,
  X,
  Pause,
  Play,
} from "lucide-react";

export default function Hero() {
  const [open, toggle] = useState(false);
  const [motion, set] = useState(false);
  const canvas = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion:no-preference)");
    // The owner explicitly requests full motion in the local development preview.
    // Production follows the OS preference. A manual choice always wins in this tab.
    const localPreview =
      process.env.NODE_ENV === "development" &&
      ["127.0.0.1", "localhost"].includes(location.hostname);
    const change = () => {
      let choice: string | null = null;
      try {
        choice = sessionStorage.getItem("sadirov-motion");
      } catch {}
      set(choice === null ? localPreview || mq.matches : choice === "on");
    };
    change();
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    if (!motion) return;
    let alive = true,
      stop: undefined | (() => void);
    import("./depth").then(({ start }) => {
      if (alive && canvas.current) stop = start(canvas.current);
    });
    return () => {
      alive = false;
      stop?.();
    };
  }, [motion]);
  return (
    <>
      {motion && (
        <>
          <div className="reading" aria-hidden />
          <div className="pointerHalo" aria-hidden />
        </>
      )}
      <div className={motion ? "reel playing" : "reel"}>
        <section aria-label="Introduction" id="home" className="hero">
          <div className="mast" aria-hidden>
            SADIROV<span>.</span>
          </div>
          <div
            className="photo"
            role="img"
            aria-label="Abdulloh Sadirov at his workstation"
          />
          {motion && (
            <button
              className="space"
              aria-label="Rotate Sadirov sculpture"
              ref={canvas}
            />
          )}
          <header
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                toggle(false);
                menu.current?.focus();
              }
            }}
          >
            <div className="wrap flex items-center justify-between">
              <a href="#home" className="logo flex items-center">
                <img alt="" src="/icon.svg" width="34" />
                SADIROV<span>.</span>
              </a>
              <nav
                id="nav"
                className={open ? "open" : ""}
                onClick={() => toggle(false)}
              >
                {[
                  "About",
                  "Projects",
                  "Expertise",
                  "AI Engineering",
                  "Journey",
                ].map((n) => (
                  <a key={n} href={"#" + n.split(" ")[0].toLowerCase()}>
                    {n}
                  </a>
                ))}
              </nav>
              <a
                className="btn contact"
                href="#contact"
                onClick={() => toggle(false)}
              >
                Get in touch <ArrowUpRight size={18} />
              </a>
              <button
                className="menu"
                ref={menu}
                aria-expanded={open}
                aria-controls="nav"
                aria-label="Navigation menu"
                onClick={() => toggle(!open)}
              >
                {open ? <X /> : <Menu />}
              </button>
            </div>
          </header>
          <div className="wrap lead">
            <div className="identity">
              <h1>Abdulloh Sadirov.</h1>
              <div className="label">Full-Stack Developer | AI Engineer</div>
            </div>
            <div className="flex actions">
              <a className="btn primary" href="#projects">
                Explore My Work <ArrowDown size={18} />
              </a>
              <a className="btn" href="/resume">
                <FileText size={18} /> View Resume
              </a>
            </div>
          </div>
          <div className="nextFrame">
            <div className="label">Abdulloh Sadirov</div>
            <h2>
              Full-Stack
              <br />
              <em>Development</em>
              <br />
              AI Engineering
            </h2>
            <p>
              I build full-stack applications and intelligent systems, working
              across Machine Learning, Deep Learning, Large Language Models, and
              Computer Vision.
            </p>
          </div>
          <div className="wrap foot flex justify-between items-center">
            <a href="#about" className="flex gap-3 items-center">
              <ArrowDown size={17} />
              Scroll to explore
            </a>
            <div className="controls">
              <span>
                {motion ? "Drag to rotate · Click to spin" : "Enable 3D motion"}
              </span>
              <button
                aria-label={motion ? "Pause motion" : "Enable motion"}
                onClick={() => {
                  try {
                    sessionStorage.setItem(
                      "sadirov-motion",
                      motion ? "off" : "on",
                    );
                  } catch {}
                  set(!motion);
                }}
              >
                {motion ? <Pause size={15} /> : <Play size={15} />}
              </button>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
