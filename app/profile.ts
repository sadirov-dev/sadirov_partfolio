export const email = "sadirovabduloh@gmail.com";
export const links = [
  ["GitHub", "https://github.com/sadirovabduloh-ux"],
  ["LinkedIn", "https://www.linkedin.com/in/abdulloh-sadirov-96274b399"],
  ["Telegram", "https://t.me/sadirovdev"],
];
export const projects = [
  {
    name: "IKU Events",
    role: "Project owner",
    category: "Full-stack application",
    summary:
      "IKU Events brings event discovery, registration, ticketing, check-in, announcements, and administration into a single multilingual platform.",
    stack: "React 19 · TypeScript · Bun · Express 5 · PostgreSQL",
    repo: "https://github.com/sadirov-dev/iku-event",
    flow: ["Discover", "Register", "QR ticket", "Check-in"],
    details: [
      [
        "Event access",
        "Students can browse events by date and category in English, Russian, Kyrgyz and Arabic. Organizers submit proposals for approval. Staff permissions apply to individual events.",
      ],
      [
        "Registration integrity",
        "TanStack Query and Axios connect the React interface to an Express API on Bun. PostgreSQL transactions and row locking protect capacity during concurrent registrations and help prevent duplicates.",
      ],
      [
        "Ticket lifecycle",
        "Registration generates a QR ticket with react-qr-code. Staff scan it with ZXing for check-in validation. Bun integration tests and GitHub Actions support verification.",
      ],
    ],
  },
  {
    name: "EduTC",
    role: "Developer",
    category: "Educational application",
    summary:
      "EduTC combines interactive technology and language courses with quizzes, learning progress, user profiles, and AI-assisted educational features.",
    stack: "React 18 · JavaScript · Node.js · Express · MongoDB",
    repo: "https://github.com/sadirovabduloh-ux/EduTC",
    live: "https://edu-tc.vercel.app/",
    flow: ["Course", "Lesson", "Quiz", "Progress"],
    details: [
      [
        "Learning paths",
        "Interactive learning trees organize IT and language lessons. Profiles track learning statistics, and learners can compare progress through leaderboards.",
      ],
      [
        "AI integration",
        "An Express route combines learner input with lesson context. When configured, the OpenAI API supports chat, question generation and explanations. Local fallback content is also available.",
      ],
      [
        "Mobile access",
        "Kotlin on Android and Swift on iOS wrap the web application in WebView and WebKit containers with offline fallback pages.",
      ],
    ],
  },
];
