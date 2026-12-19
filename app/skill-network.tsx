"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import "./skills.css";

const systems = [
  {
    title: "Frontend Engineering",
    tools: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "React",
      "Vue.js",
      "Tailwind CSS",
      "Sass",
    ],
    groups: [0, 1],
  },
  {
    title: "Backend Engineering",
    tools: [
      "Python",
      "Django",
      "Django REST Framework",
      "FastAPI",
      "REST APIs",
      "Node.js",
    ],
    groups: [2],
  },
  {
    title: "Databases & Infrastructure",
    tools: [
      "PostgreSQL",
      "MongoDB",
      "Docker",
      "Nginx",
      "Git",
      "GitLab",
      "CI/CD",
    ],
    groups: [3, 6, 8],
  },
  {
    title: "AI Engineering",
    tools: [
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "LLMs",
      "AI Agents",
    ],
    groups: [4],
  },
];
function SurfaceDefs() {
  return (
    <svg aria-hidden width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="glass" x2=".8" y2="1">
          <stop stopColor="#9bdbff" stopOpacity=".77" />
          <stop offset=".23" stopColor="#2676ec" stopOpacity=".75" />
          <stop offset=".69" stopColor="#062874" stopOpacity=".92" />
          <stop offset="1" stopColor="#2861ff" stopOpacity=".82" />
        </linearGradient>
        <linearGradient id="facet">
          <stop stopColor="#1f5fd6" />
          <stop offset=".42" stopColor="#09235c" />
          <stop offset=".56" stopColor="#274eae" />
          <stop offset=".92" stopColor="#04183e" />
          <stop offset="1" stopColor="#7fd8ff" />
        </linearGradient>
        <linearGradient id="edge" x2="1" y2=".65">
          <stop stopColor="#e0faff" />
          <stop offset=".34" stopColor="#73d5ff" />
          <stop offset=".7" stopColor="#245dff" />
          <stop offset="1" stopColor="#b7f5ff" />
        </linearGradient>
        <radialGradient id="orb" cx=".32" cy=".26" r=".8">
          <stop stopColor="#fff" />
          <stop offset=".22" stopColor="#6be6ff" />
          <stop offset=".64" stopColor="#0c6aff" />
          <stop offset="1" stopColor="#092567" />
        </radialGradient>
        <radialGradient id="power">
          <stop stopColor="white" />
          <stop offset=".18" stopColor="#9ffaff" />
          <stop offset=".42" stopColor="#1f92ff" />
          <stop offset=".7" stopColor="#1044ff" stopOpacity=".52" />
          <stop offset="1" stopColor="#0023cb" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}
function Panels() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g
          key={i}
          transform={`translate(${19 + i * 20} ${66 + i * 11}) skewY(-19)`}
        >
          <g className="part">
            <rect
              width="125"
              height="92"
              rx="7"
              fill="url(#glass)"
              stroke="url(#edge)"
              strokeWidth="1.8"
            />
            <path d="M1 17H124" stroke="#8bddff" />
            {[9, 16, 23].map((x) => (
              <circle key={x} cx={x} cy="9" r="1.8" fill="#d5fcff" />
            ))}
            <path
              fill="none"
              stroke="#75dfff"
              strokeWidth="3"
              d="M9 28H28 M9 37H23 M9 46H29 M9 55H20"
            />
            <rect
              x="39"
              y="25"
              width="77"
              height="33"
              rx="3"
              fill="#081f60"
              stroke="#53aaff"
            />
            <path
              d="m40 51 20-12 13 6 21-13 20 8"
              fill="none"
              stroke="#81edff"
              strokeWidth="2"
            />
            {[39, 66, 93].map((x) => (
              <rect
                key={x}
                x={x}
                y="65"
                width="23"
                height="18"
                rx="2"
                fill="#448cff"
                stroke="#a5edff"
              />
            ))}
            <path
              fill="#d4fbff"
              opacity=".15"
              d="M5 1H77L14 91H5Q1 91 1 85V6Q1 1 5 1"
            />
          </g>
        </g>
      ))}
    </>
  );
}
function Cube({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g
        className="part"
        stroke="url(#edge)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        <path fill="url(#facet)" d="M-27 -13 0 0 27 -13V16L0 30 -27 16Z" />
        <path fill="url(#glass)" d="M-27 -13 0 -27 27 -13 0 0Z" />
        <path d="M0 0V30 M-19 0l11 5m-11 2 11 5" stroke="#83ebff" />
      </g>
    </g>
  );
}
function Services() {
  return (
    <>
      {[
        "M110 93 31 53V97L110 138 189 97V53Z",
        "M31 53 110 14 189 53",
        "M110 138V93M31 97v25l79 41 79-41V97",
      ].map((d) => (
        <path className="wire" key={d} d={d} pathLength="1" />
      ))}
      <circle className="packet" r="4" fill="#d9ffff" />
      <Cube x={110} y={39} s={0.61} />
      <Cube x={34} y={68} s={0.73} />
      <Cube x={185} y={68} s={0.73} />
      <Cube x={110} y={89} s={1.28} />
      <Cube x={110} y={149} s={0.7} />
      <g className="part" fill="#caffff">
        {[31, 189].map((x) => (
          <circle key={x} cx={x} cy="119" r="4" />
        ))}
      </g>
    </>
  );
}
function Storage() {
  return (
    <>
      <path
        className="wire"
        pathLength="1"
        d="M24 92v40l86 44 85-44V92 M25 132l85-44 84 44"
      />
      {[114, 76, 38].map((y) => (
        <g transform={`translate(110 ${y})`} key={y}>
          <g className="part">
            <path
              d="M-61 0V24A61 23 0 0 0 61 24V0"
              fill="url(#facet)"
              stroke="url(#edge)"
              strokeWidth="2"
            />
            <path
              d="M-60 20A60 23 0 0 0 60 20"
              stroke="#61dbff"
              fill="none"
              strokeWidth="2"
            />
            <ellipse
              rx="61"
              ry="23"
              fill="url(#glass)"
              stroke="url(#edge)"
              strokeWidth="2"
            />
            <ellipse rx="43" ry="15" stroke="#82dfff" fill="#0f4eca" />
            <ellipse rx="27" ry="8" fill="#69cfff" opacity=".73" />
            {[25, 33, 41].map((x) => (
              <circle
                key={x}
                cx={x}
                cy={33 - (x - 25) * 0.25}
                r="2.1"
                fill="#cbffff"
              />
            ))}
          </g>
        </g>
      ))}
      {[24, 195].map((x) => (
        <circle
          className="part"
          key={x}
          cx={x}
          cy="92"
          r="7"
          fill="url(#orb)"
        />
      ))}
    </>
  );
}
function Neural() {
  const points = Array.from({ length: 16 }, (_, i) => {
    const t = (i * Math.PI) / 8;
    return [110 + 84 * Math.cos(t), 92 + 74 * Math.sin(t)];
  });
  points.push([77, 60], [134, 48], [153, 110], [86, 128], [110, 89]);
  return (
    <>
      {points.slice(0, 20).map(([x, y], i) => {
        const link = points[i < 16 ? 16 + Math.floor(((i + 9) % 16) / 4) : 20];
        return (
          <path
            key={i}
            className="wire"
            pathLength="1"
            d={`M${points[(i + 3) % 16]}L${x} ${y}L${link}`}
          />
        );
      })}
      {points.map(([cx, cy], i) => (
        <circle
          key={i}
          className="part"
          cx={cx}
          cy={cy}
          r={i === 20 ? 16 : i >= 16 ? 9 : 4 + (i % 3)}
          fill="url(#orb)"
          stroke="#95efff"
        />
      ))}
      <circle className="packet" r="4" fill="#fff" />
      <circle className="spark" cx="110" cy="89" r="34" fill="url(#power)" />
    </>
  );
}
function Reactor() {
  return (
    <svg className="reactor" viewBox="0 0 200 200" aria-hidden>
      <g fill="none" transform="translate(100 100)">
        <circle r="97" stroke="#398cff" opacity=".5" strokeDasharray="1 4" />
        <circle
          r="84"
          stroke="#3d82ff"
          strokeDasharray="96 36"
          strokeWidth="2"
        />
        <circle
          r="75"
          stroke="url(#edge)"
          strokeDasharray="1 6"
          strokeWidth="7"
        />
        <circle r="64" fill="#010d31" stroke="#68d9ff" />
        <circle r="59" stroke="#106eff" strokeWidth="5" />
        <circle r="68" fill="url(#power)" />
        <ellipse rx="49" ry="21" stroke="#aafaff" transform="rotate(55)" />
        <ellipse rx="49" ry="21" stroke="#aafaff" transform="rotate(-55)" />
        <circle r="13" fill="#edffff" />
      </g>
    </svg>
  );
}
export function SkillNetwork({ skills }: { skills: string[][] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, set] = useState(0);
  return (
    <>
      <SurfaceDefs />
      <div className="skill-run">
        <div className="skill-stage">
          <div className="skill-heading">
            <h2 className="label">03 / Technical Expertise</h2>
          </div>
          <div className="skill-field" aria-hidden />
          <svg className="feed" aria-hidden />
          <div className="skill-plane">
            <svg
              aria-hidden
              className="conduits"
              viewBox="0 0 1000 1000"
              preserveAspectRatio="none"
            >
              {systems.map(({ title }, i) => {
                const sx = i % 2 ? 1 : -1,
                  sy = i < 2 ? -1 : 1;
                return (
                  <g
                    className="branch"
                    style={{ "--sx": sx, "--sy": sy } as React.CSSProperties}
                    key={title}
                    transform={`translate(500 500) scale(${sx} ${sy})`}
                  >
                    {[-1, 1].map((side) => (
                      <path
                        key={side}
                        className="lane"
                        pathLength="1"
                        d={`M0 ${side * 10} H67 Q83 ${side * 10} 94 ${side * 10 + 30} L154 ${side * 10 + 185} Q166 ${side * 10 + 210} 183 ${side * 10 + 210} H235`}
                      />
                    ))}
                    <path
                      className="trunk"
                      pathLength="1"
                      d="M0 0H67Q84 0 95 30L155 185Q167 210 184 210H235"
                    />
                    <path
                      className="pulse"
                      pathLength="1"
                      d="M0 0H67Q84 0 95 30L155 185Q167 210 184 210H235"
                    />
                  </g>
                );
              })}
            </svg>
            <Reactor />
            {systems.map(({ title, tools }, i) => {
              const Art = [Panels, Services, Storage, Neural][i];
              return (
                <button
                  key={title}
                  type="button"
                  className="system"
                  aria-haspopup="dialog"
                  onClick={() => {
                    set(i);
                    dialog.current?.showModal();
                  }}
                >
                  <span className="system-copy">
                    <span className="system-index">
                      0{i + 1}
                      <ArrowUpRight size={17} />
                    </span>
                    <span className="system-title">{title}</span>
                    <span className="tools">
                      {tools.map((tool) => (
                        <span key={tool}>{tool}</span>
                      ))}
                    </span>
                  </span>
                  <svg className="assembly" viewBox="0 0 220 184" aria-hidden>
                    <Art />
                  </svg>
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <dialog
        ref={dialog}
        className="skill-detail"
        aria-labelledby="selected-system"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <button
            type="button"
            aria-label="Close details"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <div className="label">0{active + 1} / Technical Expertise</div>
          <h3 id="selected-system">{systems[active].title}</h3>
          {systems[active].groups.map((index) => {
            const [heading, ...rows] = skills[index];
            return (
              <div key={heading}>
                <h4>{heading}</h4>
                {rows.map((row) => {
                  const [level, tools] = row.split("|");
                  return (
                    <p key={level}>
                      <b>{level}</b> {tools}
                    </p>
                  );
                })}
              </div>
            );
          })}
        </div>
      </dialog>
    </>
  );
}
