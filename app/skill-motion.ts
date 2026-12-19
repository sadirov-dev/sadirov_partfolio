const clamp = (v: number) => Math.min(1, Math.max(0, v));
function ease(v: number) {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
}

// Driven by the existing trace-expertise playhead. All layout reads happen at refresh.
export function skillMotion(
  width: number,
  gutter: number,
  sectionHeight: number,
) {
  const stage = document.querySelector<HTMLElement>(".skill-stage")!;
  const runway = stage.parentElement!;
  const feed = stage.querySelector<SVGSVGElement>(".feed")!;
  const w = stage.offsetWidth,
    h = stage.offsetHeight,
    mid = w / 2,
    cy = h / 2;
  const shift = (width - w) / 2 - gutter;
  const tall = getComputedStyle(
    stage.querySelector(".system")!,
  ).flexDirection.startsWith("column");
  const draw = (d: string) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    path.setAttribute("pathLength", "1");
    feed.append(path);
    return path;
  };
  feed.replaceChildren();
  const inlet = draw(
    `M${w + shift} 0 V${cy - 48} Q${w + shift} ${cy} ${w + shift - 48} ${cy} H${mid}`,
  );
  const outlet = draw(
    `M${mid} ${cy} H${48 - shift} Q${-shift} ${cy} ${-shift} ${cy + 48} V${h}`,
  );
  const paths = [inlet, outlet].map((path) => {
    const dot = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "circle",
    );
    dot.setAttribute("r", "4");
    dot.setAttribute("fill", "#d9ffff");
    feed.append(dot);
    const len = path.getTotalLength();
    return (p: number) => {
      path.style.strokeDashoffset = String(1 - p);
      dot.style.opacity = String(ease(p * 8) * ease((1 - p) * 12));
      if (p > 0 && p < 1) {
        const pt = path.getPointAtLength(len * p);
        dot.setAttribute("cx", String(pt.x));
        dot.setAttribute("cy", String(pt.y));
      }
    };
  });
  const branches = Array.from(stage.querySelectorAll<SVGGElement>(".branch"));
  const systems = Array.from(
    stage.querySelectorAll<HTMLButtonElement>(".system"),
  ).map((button, i) => {
    const branch = branches[i];
    const pulse = branch.querySelector<SVGPathElement>(".pulse")!;
    const art = button.querySelector<SVGSVGElement>(".assembly")!;
    const parts = Array.from(art.querySelectorAll<SVGElement>(".part"));
    const words = Array.from(
      button.querySelectorAll<HTMLElement>(
        ".system-index,.system-title,.tools span",
      ),
    );
    const spark = art.querySelector<SVGElement>(".spark");
    const packet = art.querySelector<SVGCircleElement>(".packet");
    const wires = Array.from(art.querySelectorAll<SVGPathElement>(".wire"));
    const signal = wires[i === 3 ? 6 : 0];
    const length = signal?.getTotalLength();
    let previous = -1;
    const sx = i % 2 ? 1 : -1,
      sy = i < 2 ? -1 : 1;
    const dx = tall ? 255 : 133;
    const dy = tall
      ? Math.round(
          (Math.abs(
            button.offsetTop +
              (i < 2
                ? button.offsetHeight - art.clientHeight * 0.5
                : art.clientHeight * 0.5) -
              cy,
          ) /
            h) *
            1000,
        )
      : 210;
    branch.setAttribute(
      "transform",
      `translate(500 500) scale(${(sx * dx) / 235} ${(sy * dy) / 210})`,
    );
    return (p: number) => {
      const local = clamp(p - i * 0.038);
      if (previous === local) return;
      previous = local;
      const travel = ease((local - 0.29) / 0.232);
      branch.style.setProperty("--gap", String(1 - travel));
      pulse.style.strokeDashoffset = String(0.163 - travel * 1.163);
      pulse.style.opacity = String(
        ease(travel * 8) * (1 - ease((travel - 0.89) * 9)),
      );
      const build = ease((local - 0.455) / 0.238);
      if (packet && signal) {
        const point = signal.getPointAtLength(
          ease((local - 0.61) / 0.255) * length,
        );
        packet.setAttribute("cx", String(point.x));
        packet.setAttribute("cy", String(point.y));
        packet.style.opacity = String(build);
      }
      for (const line of wires)
        line.style.opacity = String(build * (i === 3 ? 0.72 : 1));
      art.style.setProperty("--gap", String(1 - build));
      parts.forEach((el, j) => {
        const v = ease((local - 0.45 - (0.103 * j) / parts.length) / 0.185);
        el.style.opacity = String(0.14 + v * 0.86);
        el.style.transform = `translate(${-sx * 32 * (1 - v)}px,${-sy * (20 + 3 * j) * (1 - v)}px) scale(${0.32 + v * 0.68})`;
      });
      if (spark) {
        const v = clamp((local - 0.5) / 0.29);
        spark.style.opacity = String(build);
        spark.style.transform = `translate(${-83 + 83 * v}px,${Math.sin(v * Math.PI * 2) * 32}px) scale(${0.42 + 0.58 * v})`;
      }
      words.forEach((el, j) => {
        const v = ease((local - 0.53 - (0.125 * j) / words.length) / 0.145);
        el.style.opacity = String(v);
        el.style.transform = `translate(${-16 * sx * (1 - v)}px,${12 * (1 - v)}px)`;
      });
      button.inert = local < 0.56;
    };
  });
  const distance = runway.offsetHeight - h;
  const view = innerHeight;
  const duration = distance + view * 0.68 + Math.max(0, h - view);
  const finish = duration / sectionHeight;
  let last = -1;
  const paint = (progress: number) => {
    const p = clamp(progress / finish);
    if (p === last) return;
    last = p;
    const arrival = 1 - (1 - clamp(p / 0.26)) ** 2;
    paths[0](arrival);
    paths[1](ease((p - 0.91) / 0.09));
    const charge = ease((p - 0.147) / 0.17);
    stage.style.setProperty(
      "--charge",
      String(
        0.14 +
          charge * 0.86 +
          Math.sin(ease((p - 0.255) / 0.14) * Math.PI) * 0.19,
      ),
    );
    stage.style.setProperty("--turn", p * 160 + charge * 100 + "deg");
    stage.style.setProperty("--shift", (p - 0.5) * 76 + "px");
    const camera = ease((p - 0.28) / 0.62);
    stage.style.setProperty(
      "--zoom",
      String(1 + (tall ? 0.08 : 0.19) * (1 - camera)),
    );
    stage.style.setProperty("--tilt", (1 - camera) * 14 + "deg");
    for (const update of systems) update(p);
  };
  return { paint, stageEnd: runway.offsetHeight, finish };
}

export function clearSkills() {
  const stage = document.querySelector<HTMLElement>(".skill-stage");
  if (!stage) return;
  stage.removeAttribute("style");
  stage.querySelector(".feed")?.replaceChildren();
  stage
    .querySelectorAll(".system")
    .forEach((el) => el.removeAttribute("inert"));
  stage
    .querySelectorAll("[style]:not(.branch)")
    .forEach((el) => el.removeAttribute("style"));
  stage
    .querySelectorAll<SVGGElement>(".branch")
    .forEach((el) => el.style.removeProperty("--gap"));
}
