# Himanshu Kumar — engineering portfolio

React portfolio featuring engineering case studies, evidence-linked competencies,
professional experience, technical leadership, and an AI assistant MVP.

## Development

```sh
npm ci
npm start
```

Primary portfolio: `/v1`. Assistant: `/v1/assistant`. Legacy routes: `/v0`.
For deterministic assistant development, run `AI_PROVIDER=mock npm run start:api`
in another terminal. No paid model calls are required for tests.

```sh
CI=true npm test -- --watchAll=false --runInBand
npm run test:api
BUILD_PATH=/private/tmp/himanshu-portfolio-validation npm run build
```

See [content management](docs/content-management.md),
[assistant architecture and operational limits](docs/ai-assistant.md), and
[redesign notes](docs/redesign-2027.md).

The AI provider requires server-side configuration for live answers. Recruiter Mode
is an evidence-comparison MVP, not a hiring recommendation system. Conversation
storage is disabled. Production deployment and live model evaluation remain pending.

The assistant supports incremental responses and cancellation. Deployment preparation
is documented in [deployment.md](docs/deployment.md). CI runs tests and build only.
