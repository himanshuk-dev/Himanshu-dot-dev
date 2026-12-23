# Himanshu Kumar — engineering portfolio

React 18 portfolio with engineering case studies, professional experience, and a
read-only assistant. Primary routes live under `/v1`; `/v0` retains the earlier UI.

## Development

Requires Node.js 22 or newer.

```sh
npm ci
npm start
```

Open `/v1` for the portfolio, `/v1/assistant` for the assistant, or `/v1/resume`
for the printable résumé. Evidence search runs entirely in the browser. Visitors
can opt into browser-local WebLLM inference on compatible WebGPU devices; no API
key or backend is required.

The homepage uses a lightweight project catalog. Case studies, the assistant,
résumé, and legacy routes load separately. Shared theme values live in
`src/v1/tokens.css`; component styles live alongside their UI.

## Validation

```sh
CI=true npm test -- --watchAll=false --runInBand
npm run test:api
npm run test:build
BUILD_PATH=/private/tmp/himanshu-portfolio-validation npm run build
BUILD_PATH=/private/tmp/himanshu-portfolio-validation npm run check:artifacts
BUILD_PATH=/private/tmp/himanshu-portfolio-validation npm run test:browser
```

Build output is tracked, so use a temporary `BUILD_PATH` for validation. Browser
checks require Chrome/Chromium; set `CHROME_BIN` if it is not found automatically.
They use an isolated temporary profile and loopback server, with no model download
or paid API calls. Use the same `PUBLIC_URL` for building and testing a subpath deployment.

`npm run audit:browser` checks installed browser-runtime dependencies against npm's
advisory report. Review tooling findings separately; publish static assets rather
than exposing the development server.

## Documentation

- [Content management](docs/content-management.md): shared records, case studies, and public-data rules.
- [Browser assistant](docs/browser-agent.md): retrieval, optional inference, and runtime lifecycle.
- [Optional API](docs/ai-assistant.md): server configuration, HTTP contracts, and operational limits.
- [Deployment](docs/deployment.md): static hosting, base paths, and release checks.

`.github/workflows/verify.yml` validates changes. `.github/workflows/pages.yml`
tests, builds, runs browser checks, and deploys static assets on pushes to `main`.
