# Architecture review and local setup verification

The portfolio is a static React application with an optional separate read-only Node API. The active UI now uses a bounded
WebLLM browser agent with an evidence-only fallback; see browser-agent.md.
The API alone holds provider credentials. Retrieval uses an explicit small public
corpus; no private filesystem search, arbitrary URLs, tools or external actions.
Client-rendered plain text is escaped by React. Evidence links come from server
records. Prompts distinguish public evidence from visitor instructions.

## Changes from this review

- API startup now loads ignored `.env.local` / `.env` files with deployment env
  taking priority. Previously the startup command did not load the user's file.
- Non-streaming incomplete provider responses are rejected, consistent with the
  streaming completion requirement. Tests cover both and configuration precedence.

## Verified locally

- 14 frontend/content tests and 14 backend tests passed; production build passed.
- The configured key was not found in 239 source/static/build files checked.
- No REACT_APP_ key/secret/token variable was configured.
- .env is Git-ignored. No credential values were printed or committed.
- A live request reached OpenAI and returned HTTP 429, code
  `credit_balance_exhausted`. No generated answer was received. Further live
  testing stopped; model access, answer grounding and live streaming are unverified.

## Production requirements still outstanding

The architecture is suitable for this small MVP, not a certification of production
security. Before launch configure funded API billing, evaluate the chosen model,
add edge/shared rate limits and spending controls, and review proxy origin/TLS/CSP
and privacy settings. In-memory limits reset on restart and are not distributed.
The API trusts socket IP only, so a reverse proxy can share a rate bucket. Public
model output can still hallucinate or follow malicious instructions despite the
prompt: manual adversarial evaluation and evidence review remain necessary.

Provider store:false disables response storage, not every form of provider retention.
No application conversation persistence exists. See ai-assistant.md and deployment.md.
