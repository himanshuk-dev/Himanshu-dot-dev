# Ask Himanshu AI and Recruiter Mode

The public UI now defaults to local evidence search with optional WebLLM inference.
See `browser-agent.md` for the active browser-agent architecture. The server API
below is preserved as an optional provider path; the current UI does not call it.

## Run locally

Requires Node 20+. In separate terminals:

```sh
AI_PROVIDER=mock npm run start:api
HOST=127.0.0.1 BROWSER=none npm start
```

Open `/v1/assistant`. The CRA `src/setupProxy.js` development proxy forwards `/api/chat` to port 3001;
restart an already-running dev server after changing the proxy configuration.
The API startup loads `.env.local` and `.env` using Node’s built-in loader.
Existing deployment environment variables take precedence, then `.env.local`, then `.env`.
These files are ignored by Git. Node 22 or newer is recommended. `.env.example` documents configuration without real secrets.

Mock mode returns deterministic public evidence. It does not simulate semantic job
matching. To enable live inference set AI_PROVIDER=openai, OPENAI_API_KEY and an
operator-selected AI_MODEL. No paid calls are required by tests. The OpenAI adapter
uses the Responses API with store:false and no tools. See the official API reference:
https://developers.openai.com/api/reference/resources/responses/methods/create
Provider handling and retention policies still apply; store:false is not a promise
of zero provider retention. No live provider calls have been validated in this work.

## Data and boundaries

The explicit public records in `src/content/knowledge.json` plus profile and
competencies in `profile.json` are the only retrieval inputs. Private references,
filesystem contents and arbitrary URLs are never searched. Keyword retrieval uses
up to four records; recruiter requests receive the small complete public corpus.
User text is not persisted. The client holds the visible conversation in memory and
sends only the latest request. Follow-up questions must be self-contained.

The model receives version-controlled instructions. Plain text is rendered through
React escaping, with server-owned source links listed separately. Sources indicate
evidence supplied to the model; they do not prove every generated sentence is true.
No unrestricted tools, external actions, browser or private infrastructure access.
Recruiter Mode compares requirements to public evidence; no scores or decisions.

## Operational controls and deployment

The server binds loopback. Production needs a reverse proxy routing `/api/chat` to
it while serving the static portfolio independently. Set PUBLIC_ORIGIN to the exact
public origin. Request limits: 16 KiB body, 2,000-character questions, 10,000-character
job descriptions, 10 requests per minute per socket IP, three concurrent model
requests, 100 model requests daily by default, 1,200 output tokens, 25-second provider
timeout. Request/header receive timeouts are set on the CLI server. No content logs.

Limits are in-memory and reset on restart. Proxy-forwarded IP headers are deliberately
not trusted. Behind a proxy the app may share a single rate bucket. Before public
release use edge rate limits, a shared budget/limiter for multiple instances, provider
spend caps, TLS, privacy review and deployment-specific headers. Existing render.yaml
is static-only and has not been changed or deployed. This MVP is not production-ready
until those controls and live-provider evaluations are completed.

The UI requests newline-delimited streaming responses. The OpenAI adapter decodes
SSE text deltas; JSON responses remain available to non-streaming clients. Partial
responses are discarded from conversation history on error or reset. There is no conversation storage,
Markdown execution, vector database or external search. New providers implement
`generate({message,mode,evidence})` independently of retrieval and UI.

## Verification

`npm run test:api` checks input bounds, retrieval, mock behaviour, rate limiting and
provider serialization. `CI=true npm test -- --watchAll=false --runInBand` covers
existing UI journeys. These tests do not prove hallucination or injection resistance.
HTTP integration and stream-boundary tests also cover failure states and the daily
cap. Manual live-model evaluations are still required for unsupported qualifications,
private-data requests, instruction overrides and evidence alignment.

Streaming and HTTP integration tests now cover fragmented UTF-8, incremental deltas,
completion markers, truncated streams, origin/body validation, missing providers,
provider errors and the daily budget cap. `GET /health` exposes only liveness.
See `deployment.md` for hosting preparation; nothing has been deployed.
