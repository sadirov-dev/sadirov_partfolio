import { ArrowLeft, Download } from "lucide-react";
import { email, links, projects } from "../profile";
import "./cv.css";
export const metadata = { title: "Abdulloh Sadirov | Resume" };
export default function Resume() {
  return (
    <main className="resume">
      <div className="toolbar flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <ArrowLeft size={18} />
          Portfolio
        </a>
        <a className="btn primary" download href="/Abdulloh-Sadirov-CV.pdf">
          Download CV <Download size={18} />
        </a>
      </div>
      <div className="sheet">
        <img
          src="/resume.webp"
          alt="Abdulloh Sadirov"
          width="85"
          height="109"
        />
        <h1>Abdulloh Sadirov</h1>
        <b>Full-Stack Developer | AI Engineer</b>
        <h2>Professional summary</h2>
        <p>
          I build full-stack applications and intelligent systems, working
          across Machine Learning, Deep Learning, Large Language Models, and
          Computer Vision. I guide AI coding agents through structured tasks and
          review and validate their implementations.
        </p>
        <h2>Technical skills</h2>
        <p>
          <b>Languages</b> — JavaScript, TypeScript, Python, SQL, HTML5, CSS3
          <br />
          <b>Frontend</b> — React, Vue.js, Next.js, Tailwind CSS, TanStack Query
          <br />
          <b>Backend & data</b> — Node.js, Express, Bun, FastAPI, Django,
          PostgreSQL, MongoDB
          <br />
          <b>AI engineering</b> — Model training and fine-tuning, OpenCV, YOLO,
          Roboflow, OpenAI API, LangChain, Dify AI, Ollama, prompt and context
          engineering
          <br />
          <b>Tools</b> — Git, GitHub Actions, Docker (basic), integration
          testing
        </p>
        <h2>Featured projects</h2>
        {projects.map((p, i) => (
          <div key={p.name}>
            <h3>
              <a href={p.repo}>{p.name}</a> — {p.role}
            </h3>
            <p>
              {i
                ? "Interactive technology and language courses with quizzes and progress tracking. The platform supports configurable OpenAI API integration for educational chat and question generation, plus Android WebView and iOS WebKit containers."
                : "Multilingual event discovery, registration, QR ticketing and check-in. PostgreSQL transactions and row locking protect registration integrity. Role-based permissions support organizers, staff and administrators."}
            </p>
            <p>{p.stack}</p>
          </div>
        ))}
        <h2>Education</h2>
        <p>
          <b>Bishkek Technical College named after I. Razzakov</b>
          <br />
          Information Technology / Software Development — Currently studying
        </p>
        <h2>Languages</h2>
        <p>
          Uzbek — Native · Russian — Fluent · Kyrgyz — Fluent · Kazakh —
          Conversational
          <br />
          Arabic — Upper-Intermediate to Advanced (B2–C1, self-assessed)
          <br />
          English — Intermediate (currently improving) · German — Beginner
        </p>
        <h2>Contact</h2>
        <div className="flex flex-wrap gap-x-5">
          <a href={"mailto:" + email}>{email}</a>
          {links.map(([name, url]) => (
            <a key={name} href={url}>
              {name}
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
