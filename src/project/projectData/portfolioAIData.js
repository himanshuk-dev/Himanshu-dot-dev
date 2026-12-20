import mark from '../../static/icons/logo.png';
const PortfolioAIData = {
 projectName:'Ask Himanshu AI',
 description:'An experimental read-only portfolio agent with public-content tools, optional browser-local inference and an inspectable execution trace. The default evidence-search mode requires no model download or paid API.',
 role:'Creator and Software Engineer',
 techStack:'React, JavaScript, WebLLM, WebGPU, Web Workers, Node.js, Jest, node:test',
 timeline:'In development · Browser agent evaluation',
 backgroundImage:mark,
 imageAlt:'Himanshu Kumar portfolio identity mark',
 backgroundColor:'#ebeee7',
 liveLink:'/v1/assistant',liveLinkLabel:'Try the portfolio agent',
 github:'https://github.com/himanshuk-dev/Himanshu-dot-dev',
 devFlow:{headings:[{heading:'A bounded single-agent workflow',steps:{
   problem:{header:'The problem',text:'Help visitors discover professional evidence while demonstrating applied AI engineering without relying on a paid inference API or exposing private infrastructure.'},
   plan:{header:'Plan and validate',text:'A browser model can propose a public search query through a structured tool contract. The orchestrator validates the tool name and query. Invalid plans fall back to the original request and fixed tool.'},
   retrieve:{header:'Execute read-only tools',text:'Public profile search and role comparison operate on an explicit local corpus. They cannot browse, execute code, read private files or act on external systems.'},
   compose:{header:'Compose and cite',text:'WebLLM runs a quantized Qwen model in a worker and streams chat responses. Recruiter Mode returns explicit evidence checks for recognized requirements rather than model-generated fit labels. Source links come from the retrieval result, not model-generated URLs. A visible activity panel reports executed stages.'}
 }}]},
 keyChallenges:[{header:'Device compatibility and download cost',solution:'Make model loading opt-in, keep inference in a worker, show loading progress and cancellation, and retain a lightweight evidence-only fallback.'},{header:'Grounding is not guaranteed',solution:'Constrain inputs to public evidence, make missing qualifications explicit, and attach source records. These controls do not prove factual accuracy; live model evaluation remains necessary.'}],
 learnings:[{header:'Agentic behaviour needs real boundaries',text:'A validated tool contract and observable execution path demonstrate engineering decisions more clearly than an unrestricted chatbot or a cosmetic agent label.'}],
 notes:[{text:'Experimental: browser model quality and cross-device behaviour remain under evaluation. The preserved server provider adapter is optional; browser mode does not use OpenAI or private HomeAI systems. No multi-agent orchestration or semantic claim verifier is implemented.'}],
};
export default PortfolioAIData;
