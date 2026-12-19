"use client";
import { useEffect, useState, useRef } from "react";
import { ArrowUpRight, ArrowDown, FileText, Menu, Play, X } from "lucide-react";

export default function Hero() {
  const [open, toggle] = useState(false);
  const [mode, setMode] = useState<
    "initial" | "play" | "prompt" | "failed" | "static"
  >("initial");
  const motion = mode === "play";
  const entry = useRef<HTMLDialogElement>(null);
  const canvas = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion:no-preference)");
    setMode(mq.matches ? "play" : "prompt");
    const change = () => setMode(mq.matches ? "play" : "static");
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    const dialog = entry.current;
    if (!dialog) return;
    dialog.showModal();
    return () => dialog.close();
  }, [mode]);
  useEffect(() => {
    if (!motion) return;
    let alive = true,
      stop: undefined | (() => void);
    const failed = (error: unknown) => {
      if (!alive) return;
      console.error("Portfolio animation failed to start", error);
      setMode("failed");
    };
    import("./depth")
      .then(({ start }) => {
        if (alive && canvas.current) stop = start(canvas.current, failed);
      })
      .catch(failed);
    return () => {
      alive = false;
      stop?.();
    };
  }, [motion]);
  return (
    <>
      {(mode === "prompt" || mode === "failed") && (
        <dialog
          ref={entry}
          className="motion-entry"
          aria-labelledby="entry-title"
          onCancel={() => setMode("static")}
        >
          <button className="launch" onClick={() => setMode("play")}>
            <span className="logo">
              SADIROV<span>.</span>
            </span>
            <span className="launch-icon">
              <Play fill="currentColor" size={40} aria-hidden />
            </span>
            <span id="entry-title">
              {mode === "failed" ? "Retry 3D animation" : "Start experience"}
            </span>
            <small>
              {mode === "failed"
                ? "The 3D scene couldn’t load."
                : "Enable 3D and scroll animations"}
            </small>
          </button>
          <button className="skip-motion" onClick={() => setMode("static")}>
            Continue without motion
          </button>
        </dialog>
      )}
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
            {motion && (
              <div className="controls">
                <span>Drag to rotate · Click to spin</span>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
}
