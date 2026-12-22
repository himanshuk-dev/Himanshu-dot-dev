import { withDeploymentPath } from "../common/siteMeta";
import { runAgent } from './agent';
import React, { useEffect, useRef, useState } from 'react';
import V1Nav from '../v1/V1Nav';
import { profile } from '../content/profile';
import knowledge from '../content/knowledge.json';
import './assistant.css';
const starters = [
  'Who is Himanshu, and what is his background?',
  'What are Himanshu’s main engineering skills?',
  'What does Himanshu do at Shared Services Canada?',
  'What is his technical leadership and mentoring experience?',
  'Which projects demonstrate his AI and infrastructure experience?',
  'How does CtxSplice reflect his approach to reliability and data integrity?',
];
export default function AssistantPage(){
 const [mode,setMode]=useState('chat'),[message,setMessage]=useState(''),[replies,setReplies]=useState([]),[busy,setBusy]=useState(false),[error,setError]=useState(''),[partial,setPartial]=useState('');const questionInput=useRef(null);const controller=useRef(null);const runtime=useRef(null);const modelLoad=useRef(null);
 const [loadingModel,setLoadingModel]=useState(false),[modelReady,setModelReady]=useState(false),[progress,setProgress]=useState(''),[trace,setTrace]=useState([]);
 const loadModel=async()=>{const request=new AbortController();modelLoad.current=request;setLoadingModel(true);setError('');try{const {createBrowserRuntime}=await import('./webllmRuntime');const loaded=await createBrowserRuntime(setProgress,request.signal);if(request.signal.aborted){loaded.dispose();return;}runtime.current=loaded;setModelReady(true);}catch(error){if(error.name!=='AbortError')setError('Unable to load browser AI. This device may lack WebGPU or enough GPU memory. Evidence search remains available.');}finally{if(modelLoad.current===request){setLoadingModel(false);modelLoad.current=null;}}};
 const cancelLoad=()=>{modelLoad.current?.abort();modelLoad.current=null;setLoadingModel(false);setProgress('');};
 const unloadModel=()=>{reset();runtime.current?.dispose();runtime.current=null;setModelReady(false);setProgress('');};
 useEffect(()=>()=>{controller.current?.abort();modelLoad.current?.abort();runtime.current?.dispose();},[]);
 const reset=()=>{controller.current?.abort();runtime.current?.engine.interruptGenerate();controller.current=null;setBusy(false);setMessage('');setReplies([]);setError('');setPartial('');setTrace([]);};
 const submit=async(event)=>{event.preventDefault();if(!message.trim()||busy||loadingModel)return;const question=message.trim();const request=new AbortController();controller.current=request;setBusy(true);setError('');setPartial('');setTrace([]);
 try{const result=await runAgent({engine:runtime.current?.engine,message:question,mode,history:replies.slice(-1).map(({question,topicIds})=>({question,topicIds})),signal:request.signal,onDelta:text=>{if(controller.current===request)setPartial(text);},onTrace:step=>{if(controller.current===request)setTrace(items=>[...items,step]);}});if(controller.current!==request)return;setReplies(items=>[...items,{question,...result}]);setMessage('');}
 catch(e){if(e.name!=='AbortError'&&controller.current===request)setError(e?.message || String(e) || 'Browser inference failed. Try evidence search.');}
 finally{if(controller.current===request){setBusy(false);setPartial('');controller.current=null;}}
 };
 return <div className="v1-page"><a className="engineering-skip" href="#assistant-main">Skip to assistant</a><V1Nav/><main className="assistant-page" id="assistant-main"><p className="v1-eyebrow">Published experience. Supporting evidence.</p><h1>Ask Himanshu AI</h1><p>An AI assistant representing Himanshu’s public professional information. It is not Himanshu and cannot act on his behalf.</p>
 <div className="engineering-filters" role="group" aria-label="Assistant mode">{[['chat','Ask a question'],['recruiter','Recruiter Mode']].map(([id,label])=><button key={id} aria-pressed={mode===id} onClick={()=>{reset();setMode(id);}}>{label}</button>)}</div>
 {mode==='recruiter'?<p>Paste a job description to find evidence for recognized technology and qualification terms. Other requirements need manual review. No match percentage or hiring recommendation is produced.</p>:<div className="assistant-starters">{starters.map(s=><button key={s} disabled={busy} onClick={()=>{setMessage(s);questionInput.current?.focus();}}>{s}</button>)}</div>}
 <details className="assistant-runtime"><summary>{modelReady?'Browser AI enabled — runtime details':'Optional browser AI — download and runtime details'}</summary><h2>Read-only portfolio agent</h2><p>Plan → public tools → answer → source links</p><p>Default: evidence search, no model download. Optional browser AI uses Qwen3 1.7B through WebLLM in a worker. The first download can exceed 1 GB and needs substantial GPU memory. Model files may be cached by your browser.</p>{!modelReady?<button onClick={loadModel} disabled={loadingModel||busy}>{loadingModel?'Loading browser model…':'Enable browser AI — download model'}</button>:<button onClick={unloadModel}>Unload browser model</button>}{loadingModel&&<><p role="status">{progress||'Checking WebGPU support…'}</p><button onClick={cancelLoad}>Cancel model loading</button></>}<p className="assistant-privacy">Questions and job descriptions are processed on this device. No paid API is called. Model files are fetched from third-party hosts; those hosts receive ordinary download requests. Do not enter confidential information. Reset clears the visible conversation; unloading releases the worker but does not delete cached model files.</p></details>
 {trace.length>0&&<details className="assistant-trace"><summary>Agent activity — {modelReady?'browser model':'evidence-only'}</summary><ol>{trace.map((step,index)=><li key={index}><strong>{step.phase}</strong><p>{step.detail}</p></li>)}</ol></details>}
 <div aria-live="polite" aria-busy={busy}>{replies.map((reply,index)=><article className="assistant-reply" key={index}><h2>{reply.question}</h2>{reply.provider==='evidence'&&<p>Written from published portfolio information.</p>}<p className="assistant-answer">{reply.answer}</p>{reply.provider!=='evidence'&&<p>AI-generated answers can be wrong. Confirm details against the linked evidence.</p>}{reply.sources.length>0&&<><h3>Explore the supporting work</h3><ul>{reply.sources.map(source=><li key={source.id}><a href={withDeploymentPath(source.url)}>{source.title}</a></li>)}</ul></>}</article>)}{busy&&<><p role="status">Reviewing published evidence…</p>{partial&&<p className="assistant-answer">{partial}</p>}</>}</div>
 {error&&<p role="alert">{error}</p>}
 <p className="assistant-mode-note">{modelReady?'Browser model active. Answers use public portfolio evidence.':'Ask about his work, impact or approach. Follow-up questions stay in this conversation.'}</p>
 <form onSubmit={submit}><label htmlFor="assistant-message">{mode==='recruiter'?'Job description':'Your question'}</label><textarea ref={questionInput} id="assistant-message" value={message} onChange={e=>setMessage(e.target.value)} maxLength={mode==='recruiter'?4000:2000} rows={mode==='recruiter'?8:3} required disabled={busy}/><div className="assistant-actions"><button type="submit" disabled={busy||loadingModel||!message.trim()}>{mode==='recruiter'?'Compare published evidence':'Ask question'}</button><button type="button" onClick={reset}>Reset conversation</button></div></form>
 <p><a href={withDeploymentPath("/v1/projects/portfolio-ai")}>How this agent is built →</a></p>
 <aside><h2>Explore without AI</h2><p>The portfolio stays available when the assistant is offline.</p><ul>{knowledge.map(r=><li key={r.id}><a href={withDeploymentPath(r.url)}>{r.title}</a></li>)}</ul><a href={profile.contact.linkedin}>Contact Himanshu on LinkedIn</a></aside>
 </main></div>;
}
