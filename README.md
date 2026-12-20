# Himanshu Kumar — engineering portfolio

React portfolio featuring engineering case studies, evidence-linked competencies,
professional experience, technical leadership, and an AI assistant MVP.

## Development

```sh
npm ci
npm start
```

Primary portfolio: `/v1`. Assistant: `/v1/assistant`. Legacy routes: `/v0`.
The default assistant runs evidence search entirely in the browser. Visitors can
opt into WebLLM inference if their device supports WebGPU. No API key or backend is
required for browser mode. See [browser agent architecture](docs/browser-agent.md).

```sh
CI=true npm test -- --watchAll=false --runInBand
npm run test:api
BUILD_PATH=/private/tmp/himanshu-portfolio-validation npm run build
```

See [content management](docs/content-management.md),
[assistant architecture and operational limits](docs/ai-assistant.md), and
[redesign notes](docs/redesign-2027.md).

The optional server-provider path requires server-side configuration. Recruiter Mode
is an evidence-comparison MVP, not a hiring recommendation system. Conversation
storage is disabled. Production deployment and live model evaluation remain pending.

The assistant supports incremental responses and cancellation. Deployment preparation
is documented in [deployment.md](docs/deployment.md). CI runs tests and build only.

Release preparation and remaining review gates: [release status](docs/release-status.md).
Project metadata is generated at build time. Use `npm run check:artifacts` with the
same BUILD_PATH to verify the output. See [dependency review](docs/dependency-review.md)
for the remaining CRA/tooling advisories; do not expose the dev server publicly.
