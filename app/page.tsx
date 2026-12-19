import { Film } from "./film";
import Hero from "./hero";
import { ArrowUpRight, ArrowUp, ArrowRight, Plus } from "lucide-react";
import { email, links, projects } from "./profile";
import { Engineering } from "./engineering";
const journey = [
  ["Web Foundations", "HTML, CSS, JavaScript and responsive design"],
  ["Frontend Engineering", "React, TypeScript, Next.js and Tailwind CSS"],
  [
    "Backend & Databases",
    "Python, FastAPI, Django, Node.js, PostgreSQL and MongoDB",
  ],
  [
    "Software Architecture",
    "System design, authentication, databases and infrastructure",
  ],
  [
    "Machine Learning & Deep Learning",
    "Model training, fine-tuning and configuration",
  ],
  ["Computer Vision", "OpenCV, YOLO, Roboflow and object detection"],
  ["LLMs & AI Engineering", "LLM integration, LangChain, Dify AI and Ollama"],
  [
    "AI-Assisted Engineering",
    "Prompt engineering, context engineering, AI agents and validation",
  ],
  ["Expanding Horizons", "iOS, Android and Blender"],
];
export default function Home() {
  return (
    <>
      <a className="sr-only focus:not-sr-only" href="#about">
        Skip to content
      </a>
      <Hero />
      <main className="wrap content">
        <section id="about" className="split">
          <div>
            <div className="label">01 / About</div>
            <h2>The developer behind the work.</h2>
          </div>
          <div>
            <p>
              I'm Abdulloh Sadirov, a Full-Stack Developer and AI Engineer
              interested in building software that connects modern interfaces,
              backend infrastructure, and artificial intelligence.
            </p>
            <p>
              Combining software architecture, AI integration, and AI-assisted
              engineering to bring complex ideas to life.
            </p>
            <details>
              <summary>
                More about me <Plus />
              </summary>
              <p>
                My work and technical knowledge span frontend development,
                backend engineering, databases, system design, Machine Learning,
                Deep Learning, and Computer Vision.
              </p>
              <p>
                I work with Large Language Models, object detection, model
                training, fine-tuning, AI integration, and agent-based
                workflows. I'm particularly interested in controlling model
                behavior through configuration, prompt engineering, and context
                engineering.
              </p>
              <p>
                AI-assisted software development is also an important part of my
                engineering approach. I use structured requirements, project
                context, and human review to guide AI coding agents.
              </p>
              <p>
                Alongside these specializations, I'm developing my iOS and
                Android engineering skills and exploring Blender.
              </p>
            </details>
          </div>
        </section>
        <section id="projects">
          <div className="label">02 / Work</div>
          <h2>Selected Projects</h2>
          <div className="showcase">
            {projects.map((p, index) => (
              <article key={p.name}>
                <Film
                  name={index ? "edutc" : "iku"}
                  title={p.name + " concept film"}
                />
                <div className="story">
                  <small>
                    0{index + 1} / {p.category} / {p.role}
                  </small>
                  <h3>{p.name}</h3>
                  <div className="diagram">
                    <small>Conceptual flow</small>
                    <div className="flex justify-between items-center">
                      {p.flow.map((f, i) => (
                        <div className="contents" key={f}>
                          {i > 0 && <ArrowRight size={16} />}
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>

                  <p>{p.summary}</p>
                  <p className="stack">{p.stack}</p>
                  <details>
                    <summary>
                      Engineering details <Plus />
                    </summary>
                    {p.details.map(([title, info]) => (
                      <p key={title}>
                        <strong>{title}</strong>
                        {info}
                      </p>
                    ))}
                  </details>
                  <div className="flex gap-6 mt-6">
                    <a href={p.repo}>
                      Repository <ArrowUpRight />
                    </a>
                    {p.live && (
                      <a href={p.live}>
                        Website <ArrowUpRight />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <Engineering />
        <section className="split" id="journey">
          <div>
            <div className="label">06 / Development Journey</div>
            <h2>Continuous evolution.</h2>
            <p>
              My development journey spans web fundamentals, full-stack
              applications, software architecture, and artificial intelligence.
            </p>
          </div>
          <ol>
            {journey.map(([title, body], i) => (
              <li key={title} className="flex gap-5">
                <small>0{i + 1}</small>
                <div>
                  <strong>{title}</strong>
                  <p>{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <section id="approach" className="split">
          <div>
            <div className="label">07 / Engineering Approach</div>
            <h2>How I make decisions.</h2>
          </div>
          <div>
            <p>
              <strong>Start with constraints</strong>Before changing code, I map
              the requirements to the existing architecture and identify the
              decisions that need human review.
            </p>
            <p>
              <strong>Protect the data</strong>What happens when two people
              register for the last place at an event? In IKU Events,
              transactions and row locking address that question at the database
              level.
            </p>
            <p>
              <strong>Check the result</strong>I review generated code,
              investigate unexpected behavior and test the implementation
              against the original requirements.
            </p>
          </div>
        </section>
        <section id="contact">
          <div className="closing-mark" aria-hidden="true" />
          <div className="label">08 / Contact</div>
          <h2>Get in touch.</h2>
          <a className="email" href={"mailto:" + email}>
            {email}
            <ArrowUpRight />
          </a>
          <div className="flex flex-wrap gap-6 mt-10">
            {[
              ...links,
              ["Resume", "/resume"],
              ["Previous portfolio", "https://sadirov.vercel.app"],
            ].map(([title, url]) => (
              <a key={title} href={url}>
                {title}
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </section>
      </main>
      <footer className="wrap flex justify-between py-8 border-t border-slate-800">
        SADIROV.
        <a href="#home" aria-label="Back to top">
          <ArrowUp />
        </a>
      </footer>
    </>
  );
}
