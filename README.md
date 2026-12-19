# SADIROV.

**Abdulloh Sadirov · Full-Stack Developer | AI Engineer**

A personal portfolio built with Next.js, TypeScript, Tailwind CSS, Three.js and GSAP ScrollTrigger. The site presents two featured projects, [IKU Events](https://github.com/sadirov-dev/iku-event) and [EduTC](https://github.com/sadirovabduloh-ux/EduTC), alongside my technical background and AI-assisted development workflow.

[Download my CV](public/Abdulloh-Sadirov-CV.pdf) · [GitHub](https://github.com/sadirovabduloh-ux) · [LinkedIn](https://www.linkedin.com/in/abdulloh-sadirov-96274b399)

## Run locally

Use Node.js 22 and npm. The model, fonts, videos and résumé are bundled with the project. No API keys are required.

```sh
git clone https://github.com/sadirov-dev/sadirov_partfolio.git
cd sadirov_partfolio
npm ci
npm run dev
```

Open the [homepage](http://127.0.0.1:3043/), [interactive skills network](http://127.0.0.1:3043/#expertise) or [résumé](http://127.0.0.1:3043/resume).

## Explore the site

- The 3D sculpture starts rotating on load. Drag to rotate it or click to spin it. Scrolling moves the camera, separates the layers and reveals the portrait.
- A glowing SVG line connects the sections. In Technical Expertise it branches into four systems. Select a system to inspect its technologies and proficiency levels.
- Muted videos play when visible and pause when offscreen or when the tab is hidden. Each video has a static poster.
- With reduced motion enabled, choose **Start experience** to opt into animation or **Continue without motion** to read the static portfolio. Development and production use the same startup behavior.

## Checks

```sh
npm run check
npm run build
```

For browser checks, leave the development server running and use a second terminal in the repository root.

```sh
npx playwright install chromium
mkdir -p output/playwright
node studio/scroll-check.mjs
node studio/skills-check.mjs
node studio/responsive-check.mjs
```

The checks cover 3D rotation, forward and reverse scrolling, skill dialogs, navigation and responsive layouts. Screenshots are saved under `output/playwright/` and excluded from Git.

## Project structure

| Path | Contents |
| --- | --- |
| [app/page.tsx](app/page.tsx) and [app/profile.ts](app/profile.ts) | Homepage, project descriptions and contact links |
| [app/hero.tsx](app/hero.tsx), [app/orbit.ts](app/orbit.ts) and [app/depth.ts](app/depth.ts) | Hero, Three.js scene and scroll timelines |
| [app/trace.ts](app/trace.ts) and [app/skill-motion.ts](app/skill-motion.ts) | SVG line and skills network animation |
| [app/resume/](app/resume/) | Web résumé and print styles |
| [public/](public/) | GLB model, portraits, WebM videos, posters and downloadable PDF |
| [studio/](studio/) | Blender source, rendering scripts and browser checks |
