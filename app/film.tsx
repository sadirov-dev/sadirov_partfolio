"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function Film({ name, title }: { name: string; title: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const manual = useRef<boolean | null>(null);
  const [playing, set] = useState(false);
  useEffect(() => {
    const el = video.current!;
    let visible = false;
    const update = () => {
      const enabled = document
        .querySelector(".reel")
        ?.classList.contains("playing");
      if (visible && (manual.current ?? enabled) && !document.hidden)
        el.play().catch(() => set(false));
      else el.pause();
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        update();
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    const config = new MutationObserver(() => {
      manual.current = null;
      update();
    });
    config.observe(document.querySelector(".reel")!, {
      attributeFilter: ["class"],
    });
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      config.disconnect();
      document.removeEventListener("visibilitychange", update);
      el.pause();
    };
  }, []);
  return (
    <figure className="film">
      <video
        ref={video}
        src={"/" + name + ".webm"}
        poster={"/" + name + ".webp"}
        preload="none"
        loop
        muted
        playsInline
        onPlay={() => set(true)}
        onPause={() => set(false)}
        aria-label={title}
      />
      <button
        aria-label={(playing ? "Pause " : "Play ") + title}
        onClick={() => {
          const el = video.current!;
          manual.current = el.paused;
          if (el.paused) el.play().catch(() => set(false));
          else el.pause();
        }}
      >
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
    </figure>
  );
}
