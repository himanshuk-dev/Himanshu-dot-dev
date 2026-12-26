# Himanshu Kumar — engineering portfolio

An open-source React portfolio presenting engineering case studies, professional
experience, and a read-only assistant grounded in published evidence.

[View portfolio](https://himanshu.dev/v1) · [Report an issue](https://github.com/himanshuk-dev/Himanshu-dot-dev/issues) · [Contribute](.github/CONTRIBUTING.md)

![Portfolio homepage with the Ask AI navigation and Ask Himanshu AI invitation](public/logo512.JPG)

## Features

- Three featured engineering case studies, with more projects available through filters and an expandable collection.
- Case studies covering problems, design decisions, outcomes, diagrams, and responsive demo videos.
- Evidence-linked competencies, current and earlier IT experience, education, certifications, and a printable résumé.
- Light and dark themes, keyboard navigation, reduced-motion support, and an optional torch cursor.
- Browser-only evidence search with source links and bounded follow-up context.
- Optional WebLLM inference in a Web Worker, enabled explicitly by the visitor.
- Retained `/v0` routes alongside the primary `/v1` portfolio.

The frontend uses React 18, Create React App, React Router, and Material UI. The
optional browser model uses WebLLM and WebGPU. A separate Node.js provider adapter
is available for API experiments; the public UI does not call it.

## Quick start

Requires **Node.js 22 or newer** and npm.

```sh
git clone https://github.com/himanshuk-dev/Himanshu-dot-dev.git
cd Himanshu-dot-dev
npm ci
npm start
```

Open `http://localhost:3000/v1`. No API key, environment file, or backend is required
for the portfolio or default evidence search.

| Route | Purpose |
| --- | --- |
| `/v1` | Primary portfolio |
| `/v1/projects/:projectKey` | Engineering case study |
| `/v1/assistant` | Public-evidence assistant and optional browser AI |
| `/v1/resume` | Printable résumé / save as PDF |
| `/v0` | Earlier portfolio UI and retained project links |

### Optional browser AI

Select **Enable browser AI** above the assistant's chatbox to download the model.
The first download can exceed **1 GB** and requires a compatible browser, WebGPU,
and sufficient GPU memory. Browser inference requires HTTPS or localhost. Model
files come from third-party hosts and may remain in browser-managed caches.

Questions are processed on the visitor's device. Evidence search remains available
without a download and while loading. Recruiter Mode uses deterministic checks for
recognized requirements; it does not run inference or produce hiring scores.
Generated answers can be wrong—check the linked evidence.

For the separate API adapter, configuration, and limits, see
[optional API documentation](docs/ai-assistant.md). Keep provider credentials on
the server, never in client environment variables or public assets.

## Project structure

```text
src/
  content/       Shared profile, employment, project, and public-evidence records
  v1/            Primary portfolio, case-study views, résumé, and component styles
  assistant/     Retrieval orchestration, chat UI, runtime hooks, and model worker
  project/       Detailed project records, shared video player, and legacy views
  legacy/        Route shell for the archived portfolio
server/          Optional read-only provider API and its tests
scripts/         Build metadata, artifact checks, audits, and browser smoke tests
docs/            Contributor, architecture, and deployment guides
public/          Static HTML template, icons, and preview images
```

The homepage uses a lightweight catalog; secondary routes load separately.
`src/v1/tokens.css` owns theme values. Shared factual records drive cards, case
studies, résumé content, metadata, and assistant evidence.

## Customize a fork

1. Replace identity, contact links, and competencies in `src/content/profile.json`.
2. Update `experience.json`, `background.json`, `professionalImpact.json`, `portfolio.js`, and
   `leadership.js` under `src/content/` for your own background and featured work.
3. Update `projectSummaries.json`, the detailed records in
   `src/project/projectData/`, and their registry and thumbnail mappings.
4. Review `knowledge.json` and the curated copy in `src/content/retrieval.mjs`;
   replacing profile fields alone does not replace all assistant talking points.
5. Replace personal photos, branding, preview screenshots, and manifest metadata.
6. Update the canonical domain in `public/index.html`,
   `src/common/SiteMetadata.js`, and `scripts/generate-pages.cjs` before publishing.
   Also update absolute profile URLs and other owner-specific links.

Keep published claims tied to evidence and distinguish planned work from delivered
capabilities. Do not add private documents, conversations, credentials, or internal
operational information to the repository or retrieval corpus. See
[content management](docs/content-management.md) for the record schema and validation.

## Validation

The commands below use POSIX shell environment-variable syntax.

```sh
CI=true npm test -- --watchAll=false --runInBand
npm run test:api
npm run test:build
BUILD_PATH=/tmp/himanshu-portfolio-validation npm run build
BUILD_PATH=/tmp/himanshu-portfolio-validation npm run check:artifacts
BUILD_PATH=/tmp/himanshu-portfolio-validation npm run test:browser
```

Build output is tracked, so use a temporary `BUILD_PATH` for local validation.
Browser checks require Chrome/Chromium; set `CHROME_BIN` if it is not found
automatically. They use an isolated temporary profile and loopback server and do
not download a model or call a paid API. Video geometry checks block third-party
playback; actual playback and browser-model quality require separate manual checks.

To build for a repository subpath, set `PUBLIC_URL` consistently for the build and
subsequent artifact/browser checks, for example `PUBLIC_URL=/Himanshu-dot-dev`.

`npm run audit:browser` matches installed browser-runtime dependencies against npm's
advisory report. Review build/development-tool findings separately. Passing checks
does not establish complete security, accessibility, or cross-device compatibility.

## Deployment

Publish generated static assets to an HTTPS host. The browser assistant does not
require a server or API key. Do not expose the development server publicly.

- [Verification workflow](.github/workflows/verify.yml) runs tests, a production build, artifact checks, and browser regressions on PRs and configured branch pushes.
- [Pages workflow](.github/workflows/pages.yml) validates and deploys pushes to `main`, using the repository's configured base path.
- [`render.yaml`](render.yaml) provides an alternative static-host configuration.

See [deployment instructions](docs/deployment.md) for direct-route handling,
custom domains, response headers, and optional API hosting.

## Contributing

Bug reports, documentation improvements, and focused pull requests are welcome.
Read the [contribution guidelines](.github/CONTRIBUTING.md),
[development guide](.github/DEVELOPMENT.md), and
[code of conduct](.github/CODE_OF_CONDUCT.md). For UI changes, describe the affected
route and include relevant desktop/mobile verification. Keep factual-content
changes separate from implementation changes when practical.

## Documentation

- [Content management](docs/content-management.md): records, case studies, and public-data boundaries.
- [Browser assistant](docs/browser-agent.md): retrieval, optional inference, and runtime lifecycle.
- [Optional API](docs/ai-assistant.md): server configuration, HTTP contracts, and operational limits.
- [Deployment](docs/deployment.md): hosting, base paths, and release checks.

## License

[MIT](LICENSE). Retain the copyright and license notice when reusing the software.
See the customization steps above when adapting a fork for your own portfolio.
