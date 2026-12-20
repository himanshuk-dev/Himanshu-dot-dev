# Repository guidance

- React 18 / Create React App. Primary portfolio: `/v1`; retain `/v0` links.
- Public identity and competency data: `src/content/profile.js`. Editorial content:
  `src/content/portfolio.js`. Project records: `src/project/projectData/`.
- Keep factual claims bounded by evidence; do not infer qualifications from career strategy.
- Never add private planning documents, credentials, government internals, household
  endpoints or conversations to source, public assets, build output or retrieval.
- Assistant API: `server/`; UI: `src/assistant/`; knowledge: `src/content/knowledge.json`. Provider secrets belong only
  on a server; it must remain read-only and independent of private HomeAI systems.
- Validate with `CI=true npm test -- --watchAll=false --runInBand` and
  `BUILD_PATH=/private/tmp/himanshu-portfolio-validation npm run build`.
- Build output is tracked: use a temporary BUILD_PATH for validation.
- Backend tests: `npm run test:api`. See `docs/ai-assistant.md` for deployment limitations.
- Do not deploy or create PRs without user authorization.

- Default public assistant: `src/assistant/agent.js`, bounded local tools; optional
  opt-in WebLLM runtime in a worker. See `docs/browser-agent.md`. No paid calls
  from this UI. Preserve evidence-search fallback and accurate activity tracing.
