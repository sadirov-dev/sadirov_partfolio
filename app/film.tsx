"use client";
import { useEffect, useRef } from "react";

export function Film({ name, title }: { name: string; title: string }) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = video.current!;
    let visible = false;
    const update = () => {
      const enabled = document
        .querySelector(".reel")
        ?.classList.contains("playing");
      if (visible && enabled && !document.hidden)
        void el.play().catch(() => {
          /* Keep the poster if autoplay is blocked. */
        });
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
    const config = new MutationObserver(update);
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
        aria-label={title}
      />
    </figure>
  );
}
