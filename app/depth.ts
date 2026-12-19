import { attachTrace } from "./trace";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
const initialSkillsLink =
  typeof window !== "undefined" && location.hash === "#expertise";
let alignedSkills = false;

export function start(host: HTMLButtonElement) {
  let removed = false,
    dispose: (() => void) | undefined;
  const hero = host.closest<HTMLElement>(".hero")!;
  const reel = hero.parentElement!;
  const playhead = { progress: 0 };
  const events = new AbortController();
  const options = { signal: events.signal };
  const ctx = gsap.context(() => {
    if (scrollY < 30) {
      gsap
        .timeline({ defaults: { ease: "power4.out", duration: 1.35 } })
        .from(
          ".mast",
          { yPercent: 48, clipPath: "inset(0 0 100% 0)", duration: 1.5 },
          0,
        )
        .from("header .wrap", { y: -70, opacity: 0 }, 0.05)
        .from(
          ".identity",
          { yPercent: 65, clipPath: "inset(0 0 100% 0)", stagger: 0.13 },
          0.08,
        )
        .from(".actions a,.foot", { y: 35, opacity: 0, stagger: 0.09 }, 0.22);
    }
    const film = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        id: "hero-sculpture",
        trigger: hero,
        pin: true,
        pinSpacing: true,
        start: () =>
          hero.offsetHeight > innerHeight ? "bottom bottom" : "top top",
        end: () => "+=" + Math.round(Math.max(1050, innerHeight * 1.75)),
        anticipatePin: 1,
        scrub: 0.48,
        invalidateOnRefresh: true,
      },
    });
    film
      .to(playhead, { progress: 1, duration: 1 }, 0)
      .to(".mast", { scale: 1.8, yPercent: -82, opacity: 0, duration: 0.55 }, 0)
      .to(".lead", { y: 95, autoAlpha: 0, duration: 0.24 }, 0)
      .fromTo(
        ".photo",
        {
          autoAlpha: 0,
          xPercent: 32,
          scale: 1.5,
          clipPath: "inset(48% 0 48% 0)",
        },
        {
          autoAlpha: 1,
          xPercent: 0,
          scale: 1,
          clipPath: "inset(0% 0 0% 0)",
          duration: 0.42,
        },
        0.54,
      )
      .to(".space", { autoAlpha: 0, duration: 0.26 }, 0.68)
      .fromTo(
        ".nextFrame",
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: 0.2 },
        0.47,
      )
      .fromTo(
        ".nextFrame > *",
        { y: 80, clipPath: "inset(0 0 100% 0)" },
        { y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.27, stagger: 0.075 },
        0.47,
      );
    gsap.to(".reading", {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: true },
    });
    gsap.fromTo(
      hero,
      { "--exit": 0 },
      {
        "--exit": 1,
        ease: "none",
        scrollTrigger: {
          id: "hero-about",
          trigger: "#about",
          start: "top bottom",
          end: "top top",
          scrub: true,
        },
      },
    );
    // Scrub each composition over its own viewport range so reversing the scroll reverses it.
    function reveal(
      target: HTMLElement,
      vars: gsap.TweenVars,
      start = "top 94%",
      end = "top 58%",
    ) {
      gsap.from(target, {
        ...vars,
        ease: "none",
        scrollTrigger: { trigger: target, start, end, scrub: 0.36 },
      });
    }
    all(".content section:not(#expertise) h2").forEach((el) =>
      reveal(
        el,
        { clipPath: "inset(0 100% 0 0)", x: -38 },
        "top 98%",
        "clamp(top 68%)",
      ),
    );
    all(".content section:not(#expertise) .label").forEach((el) =>
      reveal(el, { x: -75, opacity: 0.1 }, "top 100%", "clamp(top 76%)"),
    );
    all("#about > div:nth-child(2)>p").forEach((el) =>
      reveal(el, { y: 68, clipPath: "inset(0 0 90% 0)", color: "#338cff" }),
    );
    all("#projects article").forEach((section, i) => {
      const film = section.querySelector(".film")!;
      const story = section.querySelector(".story")!;
      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 95%",
            end: "top 21%",
            scrub: 0.35,
          },
        })
        .from(
          film,
          {
            clipPath: "inset(44% 8% 44% 8%)",
            scale: 0.84,
            rotation: i ? 5 : -5,
            duration: 0.7,
          },
          0,
        )
        .from(
          story.children,
          { opacity: 0, y: 48, stagger: 0.07, duration: 0.4 },
          0.08,
        );
      gsap.fromTo(
        film.querySelector("video"),
        { scale: 1.24 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });
    all("#workflow details").forEach((el) =>
      reveal(
        el,
        {
          rotationX: 85,
          transformPerspective: 700,
          transformOrigin: "top",
          opacity: 0.2,
        },
        "top 94%",
        "top 66%",
      ),
    );
    gsap.from("#ai .film", {
      clipPath: "inset(45% 25% 45% 25%)",
      scrollTrigger: {
        trigger: "#ai .film",
        start: "top 94%",
        end: "center 56%",
        scrub: 0.38,
      },
    });
    gsap.fromTo(
      "#ai video",
      { scale: 1.4, yPercent: -6 },
      {
        scale: 1,
        yPercent: 6,
        scrollTrigger: {
          trigger: "#ai .film",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
    all("#ai article").forEach((el, i) => {
      reveal(
        el,
        {
          y: 78,
          rotationY: i % 2 ? 28 : -28,
          transformPerspective: 780,
          opacity: 0.18,
        },
        "top 95%",
        "top 54%",
      );
      gsap.from(el.querySelector("svg"), {
        rotation: -145,
        scale: 0.1,
        ease: "back.out(1.5)",
        duration: 0.9,
        scrollTrigger: {
          trigger: el,
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      });
    });
    gsap.fromTo(
      "#journey ol",
      { "--fill": "0%" },
      {
        "--fill": "100%",
        ease: "none",
        scrollTrigger: {
          trigger: "#journey ol",
          start: "top 76%",
          end: "bottom 62%",
          scrub: 0.2,
        },
      },
    );
    all("#journey li").forEach((el) =>
      reveal(el, { x: 52, opacity: 0.16 }, "top 84%", "top 61%"),
    );
    all("#approach p").forEach((el) =>
      reveal(
        el,
        { y: 55, clipPath: "inset(0 0 100% 0)" },
        "top 96%",
        "clamp(top 64%)",
      ),
    );
    gsap
      .timeline({
        scrollTrigger: {
          trigger: "#contact",
          start: "top 96%",
          end: "max",
          scrub: 0.32,
        },
      })
      .fromTo("#contact", { "--flare": 0.05 }, { "--flare": 1, duration: 1 }, 0)
      .fromTo(
        ".email",
        { y: 45, clipPath: "inset(0 0 100% 0)" },
        { y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.58 },
        0,
      )
      .from("#contact div a", { y: 65, opacity: 0, stagger: 0.065 }, 0.18);
  });
  document.addEventListener(
    "toggle",
    (e) => {
      const el = e.target;
      if (!(el instanceof HTMLDetailsElement)) return;
      if (el.open)
        gsap.fromTo(
          el.querySelectorAll("p"),
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.045,
            duration: 0.4,
            clearProps: "transform,opacity",
          },
        );
      ScrollTrigger.refresh();
    },
    { ...options, capture: true },
  );
  const removeTrace = attachTrace(hero);
  ScrollTrigger.refresh();
  // Pinning the Hero changes the fragment's position after the browser first resolves it.
  if (initialSkillsLink && !alignedSkills) {
    requestAnimationFrame(() => {
      if (removed || location.hash !== "#expertise") return;
      alignedSkills = true;
      document
        .getElementById("expertise")
        ?.scrollIntoView({ behavior: "instant" });
      ScrollTrigger.update();
    });
  }
  if (process.env.NODE_ENV === "development")
    reel.dataset.triggers = String(ScrollTrigger.getAll().length);
  const reset = interactions(options);
  import("./orbit")
    .then(({ createScene }) => {
      if (!removed) dispose = createScene(host, playhead);
    })
    .catch((error) => {
      console.error("3D scene initialization failed", error);
      if (!removed) {
        host.hidden = true;
        hero.classList.add("fallback");
      }
    });
  return () => {
    removed = true;
    events.abort();
    delete reel.dataset.triggers;
    removeTrace();
    reset();
    dispose?.();
    ctx.revert();

    hero.style.removeProperty("--exit");
    hero.classList.remove("fallback");
  };
}

function interactions(options: { signal: AbortSignal }) {
  if (!matchMedia("(hover:hover) and (pointer:fine)").matches) return () => {};
  const halo = document.querySelector<HTMLElement>(".pointerHalo")!;
  const moveX = gsap.quickTo(halo, "x", { duration: 0.22 }),
    moveY = gsap.quickTo(halo, "y", { duration: 0.22 });
  document.addEventListener(
    "pointermove",
    (e) => {
      moveX(e.clientX);
      moveY(e.clientY);
      halo.style.opacity = "1";
    },
    options,
  );
  document.documentElement.addEventListener(
    "pointerleave",
    () => {
      halo.style.opacity = "0";
    },
    options,
  );
  const targets = all(".hero .btn,#projects .film,#ai article");
  targets.forEach((el) => {
    const card = el.tagName !== "A";
    const x = gsap.quickTo(el, card ? "rotationY" : "x", { duration: 0.38 });
    const y = gsap.quickTo(el, card ? "rotationX" : "y", { duration: 0.38 });
    if (card) gsap.set(el, { transformPerspective: 950 });
    el.addEventListener(
      "pointermove",
      (e) => {
        const r = el.getBoundingClientRect(),
          dx = e.clientX - r.left,
          dy = e.clientY - r.top;
        x((dx / r.width - 0.5) * (card ? 12 : 22));
        y((dy / r.height - 0.5) * (card ? -10 : 14));
        el.style.setProperty("--mx", dx + "px");
        el.style.setProperty("--my", dy + "px");
      },
      options,
    );
    el.addEventListener(
      "pointerleave",
      () => {
        x(0);
        y(0);
      },
      options,
    );
  });
  return () => {
    gsap.killTweensOf([...targets, halo]);
    gsap.set(targets, { clearProps: "transform" });
  };
}
