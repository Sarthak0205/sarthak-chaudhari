# Sarthak – Software Engineering Portfolio

Hi, I’m Sarthak.

This portfolio showcases my work across **backend systems, databases, data analysis, and frontend interfaces**. The projects here focus on solving practical problems using clean system design, structured data, and well-reasoned engineering decisions.

I build projects end-to-end — from database schema and access control to backend logic, frontend presentation, and data-driven evaluation — with an emphasis on correctness, clarity, and scalability.

---

## What this portfolio reflects

- Systems designed with **clear data models and constraints**
- Backend-first thinking with deliberate access control and security choices
- Data-driven features evaluated using meaningful metrics
- Frontend interfaces built to support system behavior, not distract from it

---

## Selected Projects

### CineSense
A two-stage anime recommender retrieves titles by semantic similarity, reranks them using shared viewing patterns and filters franchise repeats.

**Focus areas:**
- Two-stage architecture: dense semantic candidate generation + collaborative graph reranking
- 384-dimensional Sentence-Transformer embeddings (`all-MiniLM-L6-v2`)
- [51.50% Hit Rate@10 on 1,000 validation users](https://github.com/Sarthak0205/Cine_Sense/blob/a9a8154edec59e7e9d5b6319deb9047a722da7f3/evaluation/results/cinesense_two_stage_validation.json)
- A separate [holdout comparison](https://github.com/Sarthak0205/Cine_Sense/blob/a9a8154edec59e7e9d5b6319deb9047a722da7f3/docs/audits/holdout_results.md) found six regression flags for candidate D against baseline C.

This project focuses on how recommendation logic fits into a system — including data preparation, evaluation, and presentation — rather than treating it as a standalone algorithm.

---

### StudyFlow
StudyFlow schedules study sessions around deadlines, remaining work and daily capacity.

**Focus areas:**
- Structured data modeling for subjects, tasks, schedules, and users
- Private copies of shared plan templates
- Backend logic for planning, constraints, and updates
- PostgreSQL persistence through Sequelize

The [scoring configuration](https://github.com/Sarthak0205/StudyFlow/blob/7e4e4d70547cba3358ba723574790f0d2359da32/backend/src/modules/scheduler/engine/scheduler.constants.js) weights deadline urgency at 30%, workload at 25%, difficulty and progress gap at 15% each, feedback at 10% and revision at 5%.

---

## Portfolio application

React 19, React Router, Framer Motion and CSS run in a Vite 7 application. Project case studies and their sources are in `src/data/projects.js`. Research and certificate details live in `src/data/credentials.js`. Internship details live in `src/data/experience.js`.

### Local development

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

### Verification

```sh
npm run lint
npx playwright install chromium
npm test
npm run preview
```

If Chromium is already installed, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to its executable and skip the browser installation. The tests run against a new local preview of the production build. They cover the seven main routes, five project URLs, dialog keyboard interactions, gallery controls, responsive layouts, downloads, metadata, failure states and axe checks at representative widths from 375 to 1920 pixels. They check the destinations in rendered links without contacting third-party sites. Review axe’s incomplete rules, PDF accessibility and real-device behavior separately.

### Images

The original screenshots and certificates remain available at full resolution. The checked-in WebP variants under `public/responsive` are generated from originals using `src/data/images.js`. After replacing an original, run `npm run images` with the WebP command-line tool `cwebp` installed, then review the regenerated files. The production build needs no image encoder.

### Vercel

Use `npm run build` and publish `dist`. The build generates route-specific HTML heads, a 404 page, sitemap and robots file using `src/data/metadata.js`. The React application renders the body. The configured canonical origin is `https://sarthak-chaudhari.vercel.app`. Update it if the public domain changes.

Keep clean URLs enabled. A blanket rewrite to the homepage would mask missing files and per-route metadata. When adding a page, update React Router, the metadata map and the route tests together. After an approved deployment, check direct navigation to all routes, the HTTP status and content of an unknown path, the sitemap and robots MIME types, PDF downloads and link previews on the deployed domain.

See the [Phase 4 validation record](docs/phase-4-validation.md) for before-and-after measurements, accessibility review and remaining production checks.
