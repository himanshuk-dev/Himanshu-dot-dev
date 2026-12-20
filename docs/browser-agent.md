# Browser portfolio agent

The default public assistant runs without a paid API. It performs deterministic
search over explicit public profile records. Visitors may opt into WebLLM with
Qwen3-1.7B-q4f32_1-MLC for local generation in a dedicated Web Worker.

## Actual workflow

1. Route chat versus role comparison from the selected UI mode.
2. If a browser model is loaded, request a structured tool plan.
3. Validate the plan against a two-tool allowlist: `search_public_profile` for chat,
   `compare_role` for recruiter requests. Only a bounded query string is accepted.
4. Execute the corresponding local retrieval function against public records.
   Role comparison receives the small complete corpus; chat receives top matches.
5. For chat, generate a plain-text answer from the request and evidence. Stream visible text.
   Role comparison instead returns deterministic evidence checks for recognized
   technology/qualification terms; unrecognized requirements require manual review.
6. Attach source links from the tool result. This checks link provenance, not truth
   of every generated sentence. No semantic verifier or self-correction is claimed.

This is a bounded single-agent workflow, not a multi-agent system or autonomous
external-action service. A local recruiter evaluation found a false negative for documented React/Node.js
experience. Role evidence labels now come from deterministic tool checks rather than
model judgments. This intentionally trades broad natural-language matching for
transparent, bounded coverage. A malformed model plan falls back to the original question
and the fixed tool contract. The UI shows executed stages, never hidden reasoning.

## Boundaries

No shell, arbitrary URL fetching, browser control, private documents, HomeAI runtime,
or government systems are available as tools. The model and any user-edited browser
code are untrusted. Client restrictions protect product behaviour, not secret data:
all supplied records are explicitly public. Prompt instructions do not guarantee
factuality or injection resistance.

## Loading and privacy

WebGPU, sufficient GPU memory and a compatible browser are required. The first
model download can exceed 1 GB. Files are fetched from the package's configured
Hugging Face/MLC hosts and may persist in browser-managed caches. No model download
starts until opt-in. Questions stay in the browser; this UI never calls the OpenAI
endpoint. The server adapter remains optional for future use and has no role in
browser execution. WebLLM is pinned in package-lock.json. Its runtime is lazy-loaded;
large inference chunks are intentionally separate from the initial portfolio bundle.
Production source maps are disabled; dev maps remain available.

Reset interrupts generation and clears visible state. Cancel model loading terminates
the loading worker. Unload terminates the runtime but does not clear model caches.
The worker is terminated on page unmount. Smaller devices should use evidence search.
Recruiter input is capped at 4,000 characters to fit the 4,096-token model context;
long inputs and tokenization variation may still exhaust it, yielding an error.

## Verification and remaining work

Tests cover allowed tool plans, invalid-plan fallback, public retrieval, cancellation,
escaped output and UI errors. No API key is required. A Chrome/WebGPU run loaded Qwen3 1.7B and completed
model planning, retrieval, answer generation and source linking for CtxSplice.
Reasoning delimiters are filtered before displaying streaming output. Browser inference quality and
prompt-injection resistance require direct device/model evaluation before public
release. Package installation reported advisories in the existing dependency tree;
no broad automatic dependency upgrade was performed.

Official runtime guide: https://webllm.mlc.ai/docs/user/get_started.html

## Implemented architecture

```mermaid
flowchart TD
  V[Visitor opts into browser inference] --> W[Web Worker: WebLLM + Qwen]
  Q[Question or job description] --> O[Bounded orchestrator]
  O --> P[Model proposes tool plan]
  P --> C[Validate tool name and query]
  C --> T[Read-only public-content tool]
  T --> K[Explicit public records]
  K --> D[Draft answer in browser worker]
  D --> F[Hide reasoning delimiters and escape output]
  F --> S[Attach server-independent source links]
  O --> E[Evidence-only fallback]
```

This records architecture and one successful local run, not broad model quality or
cross-device certification. Model downloads remain opt-in and resource-intensive.
