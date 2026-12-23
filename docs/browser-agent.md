# Browser portfolio assistant

The default assistant performs deterministic search over explicit public records.
Visitors may opt into WebLLM with `Qwen3-1.7B-q4f32_1-MLC`, running in a dedicated
Web Worker. The public UI makes no paid API calls and does not use the optional
[server adapter](ai-assistant.md).

## Request flow

1. Route the selected chat or recruiter mode.
2. Search public records using the original question and bounded follow-up topics.
3. For unmatched chat with a loaded model, request a structured query rewrite.
   Validate the `search_public_profile` tool and bounded query string. Invalid
   rewrites retain the original search result.
4. Recruiter comparison uses deterministic checks for recognized requirement terms.
   It never invokes inference, even when a model is loaded. Unknown requirements
   need manual review; no match percentage or hiring recommendation is produced.
5. Chat with evidence can generate and stream a plain-text answer in the worker.
   Without a model or matching evidence, return deterministic copy.
6. Attach links from the selected evidence records. Links establish provenance,
   not the factual accuracy of every generated sentence.

```mermaid
flowchart TD
  Q[Question or job description] --> R[Direct public search]
  R -->|Recruiter mode| C[Deterministic requirement checks]
  R -->|Unmatched chat with loaded model| P[Validated query rewrite]
  P --> T[Search public records]
  R -->|Matched chat| E[Public evidence]
  T --> E
  E -->|Model enabled and evidence found| W[Worker drafts and streams answer]
  E -->|No model or no matches| D[Deterministic answer]
  C --> S[Attach public source links]
  W --> S
  D --> S
```

## Retrieval and conversation

`src/content/retrieval.mjs` prefers a named curated subject before broad intent
rules and public-term matching. `src/assistant/conversation.mjs` selects talking
points and caveats for the question. Only records used in the response receive
source links. Follow-up context contains at most two allowlisted topic IDs from
the last answer; reset clears it. Neither visitor statements nor generated output
updates the evidence corpus. See [content management](content-management.md).

`src/assistant/agent.js` owns bounded orchestration. `useBrowserRuntime` owns model
loading, cancellation, and disposal; `useAssistantConversation` owns requests,
reset, follow-up context, and stale-result protection.

## Visitor controls and lifecycle

The **Try browser AI** panel appears before the chat editor. Its enable button and
first-download notice are visible without expanding the runtime details. Loading
shows progress and cancellation; completion changes the heading to **Browser AI
ready** and exposes unloading. Errors appear beside the controls.

No model download starts before explicit opt-in. WebGPU, sufficient GPU memory,
and a compatible browser are required. The first download can exceed 1 GB. Model
files come from the package's configured Hugging Face/MLC hosts and may remain in
browser-managed caches. Questions are processed locally; download hosts receive
ordinary asset requests.

Evidence search remains usable during loading. Each request uses the engine
available when it starts. Recruiter mode does not promote a model download it
will not use, but retains cancellation/unload controls for an active runtime.

Reset interrupts generation and clears visible conversation state. Cancelling a
load or unloading terminates its worker; unloading does not delete model caches.
The worker is also disposed on unmount. The runtime is lazy-loaded separately
from the initial portfolio bundle.

## Boundaries and testing

Tools can read bundled public records only. They cannot execute shell commands,
fetch arbitrary URLs, browse, access private systems, or perform external actions.
The preflight request guard is not a guarantee against prompt injection. Output
is escaped by React, and reasoning delimiters are filtered from streamed text.
No semantic claim verifier or autonomous multi-agent system is implemented.

Chat input is capped at 2,000 characters and recruiter input at 4,000. Browser
model context is 4,096 tokens; chat requests can still exceed it after evidence
and instructions are added. Generated answers can be wrong. Model quality and
compatibility require evaluation on target devices in addition to automated tests.

Frontend tests cover retrieval, tool validation, missing qualifications, follow-ups,
reset, cancellation, stale completions, escaping, and errors. The browser smoke
suite checks the visible opt-in and evidence-only flow without downloading a model.
See [validation commands](../README.md#validation).
