import { getProjectRecord } from '../../content/projects';
import mark from '../../static/icons/logo.png';
const PortfolioAIData = {
  ...getProjectRecord("portfolio-ai"),

 backgroundImage:mark,

 liveLink:'/v1/assistant',liveLinkLabel:'Try the portfolio agent',
 github:'https://github.com/himanshuk-dev/Himanshu-dot-dev',
 devFlow:{headings:[{heading:'Search first, generate only when useful',steps:{
   problem:{header:'The problem',text:'Help visitors discover professional evidence while demonstrating applied AI engineering without relying on a paid inference API or exposing private infrastructure.'},
   plan:{header:'Search, then optionally rewrite',text:'Direct public search runs first. Only chat without matches may use a model to rewrite the query through a validated contract. Recruiter comparison never invokes inference; invalid rewrites retain the original search result.'},
   retrieve:{header:'Execute read-only tools',text:'Public profile search and role comparison operate on an explicit local corpus. They cannot browse, execute code, read private files or act on external systems.'},
   compose:{header:'Compose and cite',text:'WebLLM runs a quantized Qwen model in a worker and streams chat responses. Recruiter Mode returns explicit evidence checks for recognized requirements rather than model-generated fit labels. Source links come from the retrieval result, not model-generated URLs. A visible activity panel reports executed stages.'}
 }}]},
 keyChallenges:[{header:'Device compatibility and download cost',solution:'Make model loading opt-in, keep inference in a worker, show loading progress and cancellation, and retain a lightweight evidence-only fallback.'},{header:'Grounding is not guaranteed',solution:'Constrain inputs to public evidence, make missing qualifications explicit, and attach source records. These controls do not prove factual accuracy; live model evaluation remains necessary.'}],
 learnings:[{header:'Agentic behaviour needs real boundaries',text:'A validated tool contract and observable execution path demonstrate engineering decisions more clearly than an unrestricted chatbot or a cosmetic agent label.'}],
 notes:[{text:'Experimental: browser model quality and cross-device behaviour remain under evaluation. The preserved server provider adapter is optional; browser mode does not use OpenAI or private HomeAI systems. No multi-agent orchestration or semantic claim verifier is implemented.'}],
};
export default PortfolioAIData;
