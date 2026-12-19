import { SkillNetwork } from "./skill-network";
import { Film } from "./film";
import {
  Plus,
  BrainCircuit,
  Network,
  ScanEye,
  MessagesSquare,
  Boxes,
  SlidersHorizontal,
} from "lucide-react";
const skills = [
  [
    "Programming languages",
    "Confident|JavaScript, Python, HTML5, CSS3",
    "Independent working level|TypeScript",
    "Applied|SQL",
    "Developing|Swift, Kotlin",
  ],
  [
    "Frontend development",
    "Independent working level|React, Vue.js",
    "Confident|JavaScript DOM / BOM",
    "Working knowledge|Next.js, shadcn/ui",
    "Applied|Tailwind CSS, Sass / SCSS, Radix UI primitives, React Router, React Context, TanStack Query, Axios, Framer Motion, Vite, responsive web design, component architecture, REST API integration",
  ],
  [
    "Backend development",
    "Confident|Python, FastAPI",
    "Independent working level|Node.js, Express.js, Bun, Django, Django REST Framework",
    "Working knowledge|WebSocket",
    "Applied|REST API design, JWT authentication, OAuth, Google authentication, role-based access control, Pydantic, Zod, API validation, file uploads, rate limiting",
  ],
  [
    "Databases & data architecture",
    "Confident|PostgreSQL",
    "Independent working level|MongoDB",
    "Working knowledge|Redis",
    "Applied|Relational and NoSQL databases, SQLAlchemy, Mongoose, Alembic, database schema design, transactions, migrations, row locking",
  ],
  [
    "AI Engineering",
    "Core technical knowledge|Machine Learning, Deep Learning, Computer Vision, OpenCV, YOLO, object detection, Roboflow, model training, model fine-tuning, Large Language Models",
    "Applied|OpenAI API, AI integration",
    "Supporting tools|LangChain, Dify AI, Ollama",
    "Core capabilities|Prompt engineering, context engineering, system prompt design, AI agent workflows",
  ],
  [
    "System design & architecture",
    "Architectural knowledge|System design, monolithic architecture, microservices, client-server architecture, API, component, authentication and database architecture, role-based authorization, internationalization",
  ],
  [
    "DevOps & infrastructure",
    "Basic|Docker, Nginx",
    "Supporting knowledge|Linux, HTTPS",
    "Independent working level|CI/CD",
    "Applied|GitHub Actions, Vercel, deployment, environment configuration, integration testing",
    "Repository configuration|Render",
  ],
  [
    "Mobile development",
    "Currently developing|I’m currently expanding my mobile development skills through Swift, SwiftUI, UIKit, iOS interface design, and Android development. My mobile exploration also includes the Android and iOS web-container implementations within EduTC.",
    "iOS|Application development, WebKit integration, WKWebView",
    "Android|Kotlin, WebView integration, mobile application structure",
  ],
  [
    "Design, collaboration & tooling",
    "Confident|Git, GitHub",
    "Applied|npm, Bun",
    "Supporting technology|Figma, Slack, GitLab, pnpm, Yarn",
    "Beginner|Blender",
  ],
];
const panels = [
  [
    "Machine Learning",
    "Machine Learning is one of my core AI Engineering disciplines. My technical knowledge includes model training, fine-tuning, configuration, and working with model behavior for different application requirements.",
    "Data → Configuration → Training → Evaluation → Refinement",
  ],
  [
    "Deep Learning",
    "Deep Learning is an important part of my AI Engineering knowledge, including neural network concepts, model training, fine-tuning, and applications in visual intelligence.",
    "Neural networks · Model configuration · Behavior control",
  ],
  [
    "Computer Vision",
    "I work with Computer Vision technologies for image processing, object detection, dataset preparation, and model training. My toolkit includes OpenCV, YOLO, and Roboflow.",
    "Images → Dataset preparation → Training → Detection → Visual output",
  ],
  [
    "Large Language Models",
    "I work with Large Language Models, model configuration, behavior control, and application integration. I explore how instructions, context, and model settings influence AI-generated responses.",
    "LLM engineering · Fine-tuning · Local model workflows",
  ],
  [
    "AI frameworks & platforms",
    "I use LangChain for LLM orchestration, Dify AI for workflow configuration and Ollama for local models. Roboflow supports dataset preparation, OpenCV handles image processing and YOLO detects objects.",
    "OpenAI API · Application integration",
  ],
  [
    "Model training & behavior control",
    "Training learns parameters from data. Fine-tuning adapts a pretrained model through additional training. Configuration adjusts runtime settings. To guide behavior, I design prompts, organize relevant context and set persistent instructions in system prompts.",
    "Prompt engineering · Context engineering · System prompt design",
  ],
];
const stages = [
  ["Requirements", "Define the behavior, constraints and acceptance criteria."],
  [
    "Context engineering",
    "Select relevant files and explain how the existing architecture works.",
  ],
  [
    "System prompt & task design",
    "Set persistent instructions and break the change into reviewable tasks.",
  ],
  [
    "AI agent execution",
    "Guide the coding agent through each task within the agreed scope.",
  ],
  [
    "Human code review",
    "Read the changes and check assumptions, edge cases and consistency with the architecture.",
  ],
  [
    "Testing & validation",
    "Run checks, reproduce failures and compare behavior with the requirements.",
  ],
  [
    "Iteration & improvement",
    "Use the findings to direct debugging and refactoring, then validate again.",
  ],
];
export function Engineering() {
  return (
    <>
      <section id="expertise" aria-label="Technical Expertise">
        <SkillNetwork skills={skills} />
        <details className="skill-list">
          <summary>
            All technologies & proficiency levels <Plus />
          </summary>
          {skills.map(([title, ...rows]) => (
            <details key={title}>
              <summary>
                {title}
                <Plus />
              </summary>
              {rows.map((row) => {
                const [label, text] = row.split("|");
                return (
                  <p key={label}>
                    <strong>{label}</strong>
                    {text}
                  </p>
                );
              })}
            </details>
          ))}
        </details>
      </section>
      <section id="ai">
        <div className="label">04 / Primary specialization</div>
        <h2>AI Engineering</h2>
        <Film name="neural" title="Neural field animation" />
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {panels.map(([title, body, tags], i) => {
            const Icon = [
              BrainCircuit,
              Network,
              ScanEye,
              MessagesSquare,
              Boxes,
              SlidersHorizontal,
            ][i];
            return (
              <article key={title}>
                <Icon className="text-blue-400 mb-8" size={32} />
                <h3>{title}</h3>
                <p>{body}</p>
                <p className="stack">{tags}</p>
              </article>
            );
          })}
        </div>
      </section>
      <section id="workflow" className="split">
        <div>
          <div className="label">05 / AI-Assisted Development Workflow</div>
          <h2>Engineering with AI agents.</h2>
          <p>
            AI-assisted software development is a core part of my engineering
            approach. I use structured prompts, relevant project context, and
            clearly defined constraints to guide AI coding agents through
            development tasks.
          </p>
          <p>
            My approach includes understanding existing architecture, breaking
            down complex requirements, reviewing generated implementations,
            investigating problems, and validating the resulting software.
          </p>
          <p>
            I maintain responsibility for engineering decisions, code quality,
            and the final implementation.
          </p>
        </div>
        <div>
          {stages.map(([title, body], i) => (
            <details name="workflow" key={title} open={i === 0}>
              <summary>
                <small>0{i + 1}</small>
                <span className="mr-auto ml-3">{title}</span>
                <Plus />
              </summary>
              <p>{body}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
