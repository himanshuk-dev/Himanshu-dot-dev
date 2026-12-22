# Conversational portfolio answers

## Gap and scope

The previous default returned whole retrieved records, often choosing generic skills
before a named project, and did not carry a topic into follow-up questions. Impact
and limitations were mixed into source prose rather than selected for the question.

The owner supplied a portfolio implementation brief and approved its professional
positioning for knowledge. It names a private professional-context document, but
that document was not available in this checkout. No private document or task brief
was indexed. Added public talking points derive from existing published project,
experience and leadership content, plus the owner's stated career direction.
Architecture responsibility is a direction; the current title remains Software
Engineer. No extra metrics, internal project details or qualifications were inferred.

## Information and answer architecture

`knowledge.json` retains explicit public record IDs and links, with optional aliases
and reviewed intro, contribution, impact and caveat fields. Keep these fields factual
and reader-facing; they are not model instructions. Project limitations remain part
of the answer contract. Context-dependent caveats can be scoped to relevant topics.

Shared local retrieval prefers a named, curated subject before broad intent rules,
then uses public-term matching. The small corpus does not need a vector database,
embedding service, repository crawl or extra infrastructure. Topic context contains
at most two allowlisted IDs from the last answer; reset clears it. User statements
and generated answers never update knowledge or become professional evidence.

The no-download mode assembles reviewed talking points according to the question:
contribution/outcome for impact, approach/tools for technical questions and a concise
introduction for background. It is deterministic composition, not model generation.
Only records used in the response receive source links. Recruiter mode groups
recognized technologies by evidence and explains missing evidence without fit scores.

Optional WebLLM receives the same selected records and explicit natural-language
writing guidance. Original question retrieval takes priority over a model-rephrased
query. The model remains replaceable; no paid API is required. The preserved server
shares retrieval but does not power the current UI. It retains its independent
provider and HTTP limits.

## Boundaries and validation

Browser input is bounded, one request runs at a time, and the model remains in its
worker. Private-data and instruction-override requests have a narrow preflight guard.
This is defense in depth, not a guarantee against every prompt injection. Tools can
only read the bundled public allowlist; no file, credential or external action tool
exists. Optional generated wording can still be wrong, so its accuracy notice stays.

Regression coverage includes relevant impact and caveats, named-project routing,
follow-up continuity, explicit topic changes, reset, unknown qualifications, private
requests, input limits, public contact information, and career/title distinctions.
UI text rendering remains escaped. Local API tests verify shared retrieval boundaries.


Browser review confirmed a CtxSplice conversation and impact follow-up, explicit
switch to Remplr technologies, a private-credential request with no sources, reset
and an SSC impact answer at 390px without overflow. Optional model generation was
verified with adapter mocks for its instruction and evidence contract; a new live
model download was not performed for this change. The production build and artifact
checks pass; 56 frontend/content tests, 14 API tests and one metadata test pass.


## Career-goal context

A subsequent owner-supplied career assessment informs a sanitized public goal:
hands-on AI-enabled engineering, developer experience and engineering productivity,
with a longer-term ambition toward Staff Software Engineer responsibilities. Answers
connect that direction to published HomeAI and CtxSplice work and retain the current
Software Engineer title. Target roles are not evidence of eligibility or seniority.
The private assessment, colleague names, government promotion strategy, geographic
search filters and application tactics were not copied into public knowledge.


The owner later approved public aggregate survey findings and résumé-reported
Iter Innovandi percentages. Shared professional-impact records now expose those
figures with their type and limitations; see `professional-impact.md`. They do not
change the current SSC employer or establish measured SSC productivity gains.
