Objective: Refresh the personal portfolio from the updated CV, in English, with a restrained Neovim-inspired detail and current dependencies.
Branch: `feat/portfolio-refresh` · Delivery: `ask-on-risk` · Runner: `./node_modules/.bin/astro build` (no test script is defined).
Engram mirror: pending; the resolved project key `portfolio` is not available in the Engram store.

## Specs

1. **S1 — Use the updated CV for portfolio content.** The user asked: “Okay, check the current project. It's my personal portfolio, I would like to update it. Here is a cv I have newly updated. [PDF 1] Attached file: /home/blurp/Documents/cvs/Flavius_Catalin_Neacsu_Resume.pdf”

   Source details used from the CV:
   - “Software engineer with hands-on ownership of frontend architecture and end-to-end product development.”
   - “Experience modernizing enterprise applications, building Python APIs, and delivering software for 7,000+ active users worldwide.”
   - “Axpo Iberia — Madrid, Spain” and the roles “Software Engineer”, “Frontend Developer”, and “Software Engineering Intern”, dated “Mar 2026 – Present”, “Sep 2025 – Mar 2026”, and “Mar 2025 – Sep 2025”.
   - “Build and evolve Axpo Hub, an enterprise IT platform serving 7,000+ active users worldwide, within a three-engineer international team.”
   - “Helped transform a Django template-based MVP into a React and TypeScript SPA, contributing to the delivery of a production-ready platform within three months.”
   - “Defined a feature-based frontend architecture and guided adoption of TanStack Query, Tailwind CSS, and shared UI abstractions.”
   - “Built a Confluence-integrated knowledge base, global catalog search, and AI-powered chat end-to-end using React, TypeScript, and Python/Django APIs.”
   - “Established frontend testing with Vitest and Playwright, covering business-critical Jira-integrated service request workflows.”
   - “Implemented frontend authorization in a Keycloak-backed authentication system; contributed to cross-stack code reviews, CI/CD, and deployments with Docker, AWS, and Argo CD.”
   - “Helped reduce software licensing costs by replacing third-party tools with in-house solutions.”
   - “Maayan — E-commerce platform (independent project)” and “Built and deployed a live e-commerce platform (maayan.shop) with Next.js, TypeScript, PostgreSQL, Stripe, and Redis.”
   - “Implemented transactional inventory reservations, payment webhooks, idempotency, rate limiting, and background reconciliation jobs.”
   - “IES Maestre de Calatrava — Spain”, “2022 – 2024”, and “Higher Technician Diploma in Web Application Development (CFGS)”.
   - “Spoken languages: English (full professional proficiency), Spanish and Romanian (native/bilingual)”.
   - Acceptance: the portfolio reflects the CV's recent experience, Maayan project, education, languages, and relevant technical skills without adding unsupported claims.

2. **S2 — Keep the portfolio impactful and simple.** The user said: “I want the portfolio to be impactfull but simple. I was thinkin about adding some nvim touches to it, idk, to reflect my love for it.”

   Acceptance: use a restrained Neovim-inspired visual detail that does not turn the page into a terminal imitation or overwhelm the portfolio content.

3. **S3 — English portfolio.** The user said: “lo quiero en ingles todo”.

   Acceptance: all visible portfolio copy and accessibility labels are in English.

4. **S4 — Update dependencies.** The user said: “actualiza todas las dependencias”.

   Acceptance: update direct dependencies and the lockfile to current compatible releases; migrate required framework integrations and retain a buildable project. Do not execute blocked package build scripts without approval.

## Tasks

- T1 — S1-S3; route: inline; status: in progress; Risk: item 6 (no automated test covers public copy or visual presentation); commit: pending.
- T2 — S4; route: inline; status: in progress; Risk: item 5 (framework/runtime dependency and integration changes); commit: pending.
- T3 — S4; route: inline; status: in progress; Risk: item 5 (development-tool dependency changes); commit: pending.

## Log

- L1 (2026-12-23): “Okay, check the current project. It's my personal portfolio, I would like to update it. Here is a cv I have newly updated. [PDF 1] Attached file: /home/blurp/Documents/cvs/Flavius_Catalin_Neacsu_Resume.pdf”
- L2 (2026-12-23): “I want the portfolio to be impactfull but simple. I was thinkin about adding some nvim touches to it, idk, to reflect my love for it.”
- L3 (2026-12-23): “lo quiero en ingles todo”
- L4 (2026-12-23): “actualiza todas las dependencias”
- L5 (2026-12-23): “si” — authorized contacting the configured package registry with the existing pnpm session to check and download dependency updates.
- The candidate now uses Astro 7, Tailwind CSS 4 with the Vite plugin, and current direct tooling dependencies. Astro build and targeted JS/TS lint passed; peer checks passed and `pnpm outdated` returned no outdated direct dependencies.
- `pnpm install` exits `ERR_PNPM_IGNORED_BUILDS` because esbuild's build script is blocked by the existing pnpm policy; no build script was approved. `cz-conventional-changelog@6.1.3` warns that it requires Node `>=26.13.1`, while the environment is Node `26.12.0`.
- Native review START refused the accumulated candidate with `lens_context_budget_exceeded`; no review authority was created. Work must be split into smaller committed candidates and assessed separately.
- Next: complete CV coverage, split and verify T1-T3 into reviewable local work-unit commits, then follow native review for each applicable candidate. Do not push or publish.
