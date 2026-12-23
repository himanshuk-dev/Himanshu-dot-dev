# Optional assistant API

The public UI uses the [browser assistant](browser-agent.md). The Node API in
`server/` is a separate provider adapter; running it does not switch the UI to
server inference. It is unnecessary for static hosting or local evidence search.

## Local configuration

Requires Node.js 22 or newer.

```sh
AI_PROVIDER=mock npm run start:api
```

The server binds to `127.0.0.1:3001` by default. `API_HOST`, `API_PORT`, and `PORT`
can override this. `GET /health` returns liveness only. The CRA development proxy
in `src/setupProxy.js` forwards `/api/chat` to port 3001 for clients that use the API.

Startup loads ignored `.env.local` and `.env` files. Existing environment variables
take precedence, followed by `.env.local`, then `.env`. `.env.example` documents
the configuration without credentials. Keep provider secrets on the server; never
put them in `REACT_APP_` variables, public assets, or committed files.

Mock mode returns deterministic public evidence, without semantic job matching.
The OpenAI adapter requires `AI_PROVIDER=openai`, `OPENAI_API_KEY`, and `AI_MODEL`.
It uses the Responses API with `store:false` and no tools. Provider retention
policies still apply; this setting does not promise zero retention. Tests use
mocks and make no paid calls.

## HTTP contract

`POST /api/chat` accepts JSON with `mode` (`chat` or `recruiter`) and `message`.
The default response contains `answer`, `sources`, and `provider`. Requests with
`Accept: application/x-ndjson` receive `sources`, `delta`, and `done` events when
the provider supports streaming; an interrupted stream emits `error`.

Retrieval shares the explicit public corpus with the browser assistant, including
profile, competencies, curated knowledge, project summaries, employment, and
contribution records. Unsupported questions return an evidence-missing answer.
The API does not persist conversations or accept follow-up history; callers must
supply self-contained questions. It does not search private files or arbitrary URLs.
Sources indicate supplied evidence, not verification of generated wording.

## Limits and hosting

Default limits are a 16 KiB body, 2,000-character questions, 10,000-character job
descriptions, 10 requests per minute per socket IP, three concurrent provider
requests, 100 daily provider requests, 1,200 output tokens, and a 25-second provider
timeout. `AI_DAILY_REQUEST_LIMIT` overrides the daily cap. Output is bounded to
12,000 characters. The CLI sets request and header receive timeouts. No content
logs or conversation storage are implemented.

Limits are in memory and reset on restart. Forwarded IP headers are not trusted,
so a reverse proxy can cause users to share a rate bucket. A public deployment
needs same-origin routing, `PUBLIC_ORIGIN`, HTTPS, edge/shared rate limits, provider
spending controls, and a privacy review. Static hosting configurations do not run
this API. See [deployment](deployment.md).

`npm run test:api` covers input validation, public retrieval, mock and provider
contracts, rate limits, HTTP errors, fragmented streams, completion markers, and
truncated responses. Automated tests do not establish model factuality or
prompt-injection resistance.
