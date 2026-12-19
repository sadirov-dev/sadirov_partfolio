import { clearSkills, skillMotion } from "./skill-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Point = [number, number];
type Scene = { progress: number; paint: (progress: number) => void };
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => {
  const t = clamp(n);
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const at = (a: Point, b: Point, t: number): Point => [
  mix(a[0], b[0], t),
  mix(a[1], b[1], t),
];
const element = (q: string) => document.querySelector<HTMLElement>(q)!;
function svg<K extends keyof SVGElementTagNameMap>(
  parent: Element,
  name: K,
  props: Record<string, string | number> = {},
) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", name);
  for (const [key, value] of Object.entries(props))
    el.setAttribute(key, String(value));
  parent.appendChild(el);
  return el;
}
function position(el: SVGElement, [x, y]: Point) {
  el.setAttribute("transform", `translate(${x} ${y})`);
}
// Measure the resting layout, ignoring transforms applied by entrance and hover tweens.
function box(el: HTMLElement) {
  let x = 0,
    y = 0;
  for (
    let node: HTMLElement | null = el;
    node;
    node = node.offsetParent as HTMLElement | null
  ) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return {
    x,
    y,
    w: el.offsetWidth,
    h: el.offsetHeight,
    right: x + el.offsetWidth,
    bottom: y + el.offsetHeight,
  };
}

export function attachTrace(hero: HTMLElement) {
  const container = document.createElement("div");
  container.className = "story-trace";
  container.setAttribute("aria-hidden", "true");
  document.body.appendChild(container);
  const ids = [
    "portrait",
    "about",
    "projects",
    "expertise",
    "ai",
    "workflow",
    "journey",
    "approach",
    "contact",
  ];
  const scenes = new Map<string, Scene>();
  const tracks: gsap.core.Timeline[] = [];
  for (const id of ids) {
    const state: Scene = { progress: 0, paint: () => {} };
    scenes.set(id, state);
    const first = id === "portrait",
      last = id === "contact";
    const timeline = gsap.timeline({
      scrollTrigger: {
        id: "trace-" + id,
        trigger: first ? hero : "#" + id,
        start: first
          ? () => {
              const pin = ScrollTrigger.getById("hero-sculpture")!;
              return mix(pin.start, pin.end, 0.59);
            }
          : id === "about"
            ? "top bottom"
            : last
              ? "top 83%"
              : "top 68%",
        end: first
          ? () => ScrollTrigger.getById("hero-sculpture")!.end
          : last
            ? "max"
            : id === "approach"
              ? "bottom 83%"
              : "bottom 68%",
        scrub: 0.28,
        refreshPriority: -2,
      },
    });
    timeline.to(state, {
      progress: 1,
      duration: 1,
      ease: "none",
      onUpdate: () => state.paint(state.progress),
    });
    tracks.push(timeline);
  }
  let portrait: SVGSVGElement;
  let pinEnd = 0;
  const sync = () => {
    if (portrait)
      portrait.style.transform =
        "translateY(" + Math.min(0, scrollY - pinEnd) + "px)";
  };
  function layout() {
    container.replaceChildren();
    const W = document.documentElement.clientWidth;
    const main = box(element("#about"));
    const L = Math.round(main.x * 0.51),
      R = W - L;
    const small =
      W < 760 && !getComputedStyle(hero).getPropertyValue("--side-portrait");
    const about = box(element("#about"));
    const H = hero.offsetHeight;
    pinEnd = about.y - H;
    // Each path uses local coordinates with identical endpoints at the section boundaries.
    function scene(id: string) {
      const b =
        id === "portrait" ? { y: pinEnd, h: H } : box(element("#" + id));
      const root = svg(container, "svg", { width: W, height: b.h });
      root.style.top = b.y + "px";
      root.dataset.scene = id;
      const callbacks: Array<(p: number) => void> = [];
      const state = scenes.get(id)!;
      state.paint = (p) => callbacks.forEach((fn) => fn(p));
      const route = (d: string, from = 0, to = 1) => {
        const path = svg(root, "path", { d, class: "trace-line" });
        const len = path.getTotalLength();
        const glow = svg(root, "path", { d, class: "trace-hot" });
        const head = svg(root, "g");
        svg(head, "circle", { r: 11, fill: "#237cff", opacity: ".21" });
        svg(head, "circle", { r: 4, fill: "#d7fcff" });
        const followers = [1, 2, 3].map((i) =>
          svg(root, "circle", { r: 3 - i * 0.54, fill: "#81dfff" }),
        );
        path.style.strokeDasharray = String(len);
        callbacks.push((t) => {
          const p = clamp((t - from) / (to - from)),
            length = p * len;
          path.style.strokeDashoffset = String(len - length);
          const live = p > 0 && p < 1;
          const intensity = smooth(p * 20) * smooth((1 - p) * 18);
          head.style.opacity = glow.style.opacity = String(intensity);
          glow.style.strokeDasharray = `${Math.min(length, 95)} ${len + 1}`;
          glow.style.strokeDashoffset = String(-Math.max(0, length - 95));
          if (live) {
            const pt = path.getPointAtLength(length);
            position(head, [pt.x, pt.y]);
          }
          followers.forEach((dot, i) => {
            dot.style.opacity = String(intensity * (0.84 - 0.17 * i));
            if (live) {
              const pt = path.getPointAtLength(
                Math.max(0, length - 16 * (i + 1)),
              );
              position(dot, [pt.x, pt.y]);
            }
          });
        });
      };
      return { root, route, callbacks, h: b.h, y: b.y };
    }
    {
      const { root, route, callbacks } = scene("portrait");
      portrait = root;
      const x = small ? W * 0.5 : W * 0.75;
      const cy = small ? Math.min(H * 0.282, W * 0.61) : H * 0.46;
      const rx = small ? W * 0.466 : Math.min(W * 0.206, H * 0.39);
      const ry = small ? cy - 80 : cy - (H <= 650 ? 60 : 98);
      // Route the mobile arc above the headline and below the navigation.
      const entry = small
        ? `M${W * 0.42} ${Math.min(H * 0.44, cy + ry)} Q${x - rx} ${cy + ry} ${x - rx} ${cy}`
        : `M${x - rx * 0.52} ${cy + ry * 0.87} Q${x - rx} ${cy + ry * 0.6} ${x - rx} ${cy}`;
      route(
        entry +
          ` A${rx} ${ry} 0 0 1 ${x + rx} ${cy} C${x + rx} ${cy + ry} ${R} ${H * 0.68} ${R} ${H}`,
      );
      callbacks.push((p) => (root.style.opacity = String(smooth(p * 6))));
    }
    {
      const { h, route, root, callbacks } = scene("about");
      const x = main.x + main.w * 0.34;
      route(
        `M${R} 0 C${R} 80 ${x} 10 ${L + 38} 58 Q${L} 63 ${L} 108 V${h - 72} Q${L} ${h - 32} ${L + 38} ${h - 32} H${x} Q${x + 32} ${h - 32} ${x + 32} ${h}`,
      );
      const echo = svg(root, "path", {
        class: "trace-echo",
        d: `M${R} 0 Q${R - 30} 55 ${L + 34} 56`,
      });
      callbacks.push((p) => {
        echo.style.opacity = String(Math.sin(p * Math.PI) * 0.75);
        position(echo, [0, 25 * p - 12]);
      });
    }
    {
      const { h, y, route } = scene("projects");
      const x = main.x + main.w * 0.34 + 32;
      const [a, b] = Array.from(
        document.querySelectorAll<HTMLElement>(".showcase .film"),
        box,
      );
      const mid = box(element(".showcase article:nth-child(2)")).y - y;
      // Follow the film gates on three sides. Cross the spread in its empty gutter.
      route(
        `M${x} 0 Q${x} 34 ${x - 40} 34 H${L + 28} Q${L} 34 ${L} 62 V${a.y - y - 10} H${a.right + 9} V${a.bottom - y + 10} H${L} V${mid - 25} Q${L} ${mid} ${L + 25} ${mid} H${R - 25} Q${R} ${mid} ${R} ${mid + 25} V${b.y - y - 10} H${b.x - 9} V${b.bottom - y + 10} H${R} V${h}`,
      );
    }
    {
      const { h, route, callbacks } = scene("expertise");
      const network = skillMotion(W, L, h);
      callbacks.push(network.paint);
      route(`M${L} ${network.stageEnd} V${h}`, network.finish, 1);
    }
    {
      const { h, y, root, route, callbacks } = scene("ai");
      const f = box(element("#ai .film"));
      const cy = f.y - y + f.h / 2;
      const network = svg(root, "g");
      const nodes = Array.from({ length: 15 }, (_, i) =>
        svg(network, "circle", { r: i % 3 === 1 ? 4 : 3, fill: "#c5f8ff" }),
      );
      const links = Array.from({ length: 28 }, () =>
        svg(network, "line", { class: "trace-branch" }),
      );
      const enter = (f.y - y) / h,
        leave = (f.bottom - y) / h;
      route(
        `M${L} 0 V${cy - 35} Q${L} ${cy} ${f.x} ${cy} H${f.x + f.w * 0.12}`,
        0,
        enter,
      );
      route(
        `M${f.right - f.w * 0.12} ${cy} H${f.right} Q${R} ${cy} ${R} ${cy + 35} V${h}`,
        leave,
        1,
      );
      callbacks.push((p) => {
        const t = clamp((p - enter) / (leave - enter));
        const spread = smooth(t * 1.25);
        network.style.opacity = String(
          smooth(t * 5) * (1 - 0.55 * smooth((p - leave) * 4)),
        );
        const points = nodes.map((dot, i) => {
          const col = Math.floor(i / 3),
            row = (i % 3) - 1;
          const pos: Point = [
            f.x + f.w * (0.12 + 0.19 * col * spread),
            cy +
              spread *
                f.h *
                (row * 0.29 + 0.075 * Math.sin(i * 3 + p * 19)) *
                Math.sin((Math.PI * col) / 4),
          ];
          position(dot, pos);
          return pos;
        });
        let n = 0;
        for (let i = 0; i < 12; i++)
          for (let j = 0; j < 3; j++) {
            if (Math.abs((i % 3) - j) > 1) continue;
            const line = links[n++],
              a = points[i],
              b = points[(Math.floor(i / 3) + 1) * 3 + j];
            line.setAttribute("x1", String(a[0]));
            line.setAttribute("y1", String(a[1]));
            line.setAttribute("x2", String(b[0]));
            line.setAttribute("y2", String(b[1]));
          }
      });
    }
    {
      const { h, y, route } = scene("workflow");
      const rows = Array.from(
        document.querySelectorAll<HTMLElement>("#workflow summary"),
        box,
      );
      const ticks = rows
        .map((r) => `V${r.y - y + 16} l-7 7 v12 l7 7`)
        .join(" ");
      route(`M${R} 0 ${ticks} V${h}`);
    }
    {
      const { h, y, route } = scene("journey");
      const rail = box(element("#journey ol")),
        x = rail.x + 7;
      route(
        `M${R} 0 Q${R} 36 ${R - 36} 36 H${x + 34} Q${x} 36 ${x} 70 V${rail.bottom - y + 12} Q${x} ${h - 34} ${x + 32} ${h - 34} H${R - 34} Q${R} ${h - 34} ${R} ${h}`,
      );
    }
    {
      const { h, route } = scene("approach");
      route(
        `M${R} 0 V${h - 66} Q${R} ${h - 36} ${R - 34} ${h - 36} H${L + 34} Q${L} ${h - 36} ${L} ${h}`,
      );
    }
    {
      const { root, route, y, callbacks } = scene("contact");
      const slot = box(element(".closing-mark"));
      const size = Math.min(slot.w, slot.h) * 0.9;
      const cx = slot.x + slot.w * 0.5,
        cy = slot.y - y + slot.h * 0.5;
      const outline: Point[] = [
        [10, 3],
        [39, 3],
        [32, 11],
        [12, 11],
        [9, 15],
        [30, 15],
        [38, 23],
        [28, 37],
        [0, 37],
        [7, 29],
        [26, 29],
        [29, 25],
        [8, 25],
        [1, 17],
        [10, 3],
      ].map(([x, y]) => [
        cx + ((x - 20) * size) / 40,
        cy + ((y - 20) * size) / 40,
      ]);
      const [x, y0] = outline[0];
      route(
        `M${L} 0 Q${L} 32 ${L + 32} 32 H${x - 36} Q${x} 32 ${x} ${y0}`,
        0,
        0.46,
      );
      route("M" + outline.join(" L"), 0.46, 0.98);
      const sparks = outline.map(() =>
        svg(root, "circle", { fill: "#8beaff", r: 2.5 }),
      );
      callbacks.push((p) =>
        sparks.forEach((dot, i) => {
          const angle = i * 2.4 + p * (i % 2 ? 1 : -1);
          const radius = size * (0.58 + 0.18 * (i % 3));
          const q = smooth((p - 0.14 - i * 0.018) / 0.54);
          position(
            dot,
            at(
              [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)],
              outline[i],
              q,
            ),
          );
          dot.style.opacity = String(smooth(p * 3) * (0.25 + 0.75 * q));
        }),
      );
    }
    for (const state of scenes.values()) state.paint(state.progress);
    sync();
  }
  layout();
  ScrollTrigger.addEventListener("refresh", layout);
  window.addEventListener("scroll", sync, { passive: true });
  return () => {
    ScrollTrigger.removeEventListener("refresh", layout);
    window.removeEventListener("scroll", sync);
    tracks.forEach((t) => {
      t.scrollTrigger?.kill();
      t.kill();
    });
    clearSkills();
    container.remove();
  };
}
