import { readResponse } from './readResponse';
import React, { useEffect, useRef, useState } from 'react';
import V1Nav from '../v1/V1Nav';
import { profile } from '../content/profile';
import knowledge from '../content/knowledge.json';
import './assistant.css';
const starters=['Tell me about HomeAI.','How does CtxSplice handle data integrity?','What is Himanshu’s leadership experience?'];
export default function AssistantPage(){
 const [mode,setMode]=useState('chat'),[message,setMessage]=useState(''),[replies,setReplies]=useState([]),[busy,setBusy]=useState(false),[error,setError]=useState(''),[partial,setPartial]=useState('');const controller=useRef(null);
 useEffect(()=>()=>controller.current?.abort(),[]);
 useEffect(()=>{const old=document.title;document.title='Ask Himanshu AI | Professional portfolio';return()=>{document.title=old;};},[]);
 const reset=()=>{controller.current?.abort();controller.current=null;setBusy(false);setMessage('');setReplies([]);setError('');setPartial('');};
 const submit=async(event)=>{event.preventDefault();if(!message.trim()||busy)return;const question=message.trim();const request=new AbortController();controller.current=request;setBusy(true);setError('');setPartial('');
 try{const response=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/x-ndjson'},signal:request.signal,body:JSON.stringify({mode,message:question})});const result=await readResponse(response, text=>{if(controller.current===request)setPartial(text);});if(controller.current!==request)return;setReplies(items=>[...items,{question,...result}]);setMessage('');}
 catch(e){if(e.name!=='AbortError')setError(e.message==='Failed to fetch'?'Unable to reach the assistant. Browse the published sources below.':e.message);}
 finally{if(controller.current===request){setBusy(false);setPartial('');controller.current=null;}}
 };
 return <div className="v1-page"><V1Nav/><main className="assistant-page"><p className="v1-eyebrow">Published experience. Supporting evidence.</p><h1>Ask Himanshu AI</h1><p>An AI assistant representing Himanshu’s public professional information. It is not Himanshu and cannot act on his behalf.</p>
 <div className="engineering-filters" role="group" aria-label="Assistant mode">{[['chat','Ask a question'],['recruiter','Recruiter Mode']].map(([id,label])=><button key={id} aria-pressed={mode===id} onClick={()=>{reset();setMode(id);}}>{label}</button>)}</div>
 {mode==='recruiter'?<p>Paste a job description to compare its requirements with published evidence. Missing qualifications will be identified without a match percentage or hiring recommendation.</p>:<div className="assistant-starters">{starters.map(s=><button key={s} disabled={busy} onClick={()=>setMessage(s)}>{s}</button>)}</div>}
 <p className="assistant-privacy">Messages are sent to the configured AI provider. This application does not save them; provider policies may apply. Do not submit personal, confidential or government information. Reset clears this page’s conversation.</p>
 <div aria-live="polite" aria-busy={busy}>{replies.map((reply,index)=><article className="assistant-reply" key={index}><h2>{reply.question}</h2>{reply.provider==='mock'&&<p>Deterministic demo response — no live model.</p>}<p className="assistant-answer">{reply.answer}</p><h3>Published evidence supplied to this response</h3><ul>{reply.sources.map(source=><li key={source.id}><a href={source.url}>{source.title}</a></li>)}</ul></article>)}{busy&&<><p role="status">Reviewing published evidence…</p>{partial&&<p className="assistant-answer">{partial}</p>}</>}</div>
 {error&&<p role="alert">{error}</p>}
 <form onSubmit={submit}><label htmlFor="assistant-message">{mode==='recruiter'?'Job description':'Your question'}</label><textarea id="assistant-message" value={message} onChange={e=>setMessage(e.target.value)} maxLength={mode==='recruiter'?10000:2000} rows={mode==='recruiter'?8:3} required disabled={busy}/><div className="assistant-actions"><button type="submit" disabled={busy||!message.trim()}>{mode==='recruiter'?'Compare published evidence':'Ask question'}</button><button type="button" onClick={reset}>Reset conversation</button></div></form>
 <aside><h2>Explore without AI</h2><p>The portfolio stays available when the assistant is offline.</p><ul>{knowledge.map(r=><li key={r.id}><a href={r.url}>{r.title}</a></li>)}</ul><a href={profile.contact.linkedin}>Contact Himanshu on LinkedIn</a></aside>
 </main></div>;
}
