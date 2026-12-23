import React, { useRef } from 'react';
import { Link } from 'react-router';
import { withDeploymentPath } from '../common/siteMeta';
import V1Nav from '../v1/V1Nav';
import AIIcon from '../v1/AIIcon';
import { profile } from '../content/profile';
import knowledge from '../content/knowledge.json';
import useBrowserRuntime from './useBrowserRuntime';
import useAssistantConversation from './useAssistantConversation';
import './assistant.css';

const starters = [
  'Who is Himanshu, and what is his background?',
  'What are Himanshu’s main engineering skills?',
  'What does Himanshu do at Shared Services Canada?',
  'What is his technical leadership and mentoring experience?',
  'Which projects demonstrate his AI and infrastructure experience?',
  'How does CtxSplice reflect his approach to reliability and data integrity?',
];

function BrowserAIInvitation({ runtime, onUnload, mode }) {
  const { modelReady, loadingModel, progress, loadModel, cancelLoad } = runtime;
  // Recruiter comparison does not use inference; retain controls for an active load/runtime.
  if (mode === 'recruiter' && !modelReady && !loadingModel) return null;
  return (
    <section className="assistant-runtime" aria-labelledby="browser-ai-title">
      <h2 id="browser-ai-title">{modelReady ? 'Browser AI ready' : loadingModel ? 'Loading browser AI…' : 'Try browser AI'}</h2>
      <p id="browser-ai-notice">Generate answers locally on your device. First download can exceed 1 GB and requires a compatible browser with WebGPU and sufficient GPU memory.</p>
      {mode === 'recruiter' && <p>Browser AI is available for chat. Recruiter comparison uses evidence checks without model inference.</p>}
      <div className="assistant-actions">
        {modelReady ? <button type="button" onClick={onUnload}>Unload browser model</button> : (
          <button type="button" className="assistant-enable-ai" onClick={loadModel} disabled={loadingModel || runtime.busy} aria-describedby="browser-ai-notice">
            <AIIcon />{loadingModel ? 'Loading browser AI…' : 'Enable browser AI'}
          </button>
        )}
        {loadingModel && <button type="button" onClick={cancelLoad}>Cancel model loading</button>}
      </div>
      {(loadingModel || modelReady) && <p role="status">{modelReady ? 'Ready to answer chat questions on this device.' : progress || 'Checking WebGPU support…'}</p>}
      {!modelReady && <p className="assistant-runtime-fallback">You can ask questions using evidence search without downloading a model, including while the download runs.</p>}
      {runtime.error && <p role="alert">{runtime.error}</p>}
      <details className="assistant-runtime-details">
        <summary>Download and runtime details</summary>
        <p>Public search → optional query rewrite → answer → source links</p>
        <p>Browser AI uses Qwen3 1.7B through WebLLM in a worker. Model files may be cached by your browser. AI-generated answers can be wrong; check the linked evidence.</p>
        <p className="assistant-privacy">Questions and job descriptions are processed on this device. No paid API is called. Model files are fetched from third-party hosts; those hosts receive ordinary download requests. Do not enter confidential information. Reset clears the visible conversation; unloading releases the worker but does not delete cached model files.</p>
      </details>
    </section>
  );
}

function Reply({ reply }) {
  return (
    <article className="assistant-reply">
      <h2>{reply.question}</h2>
      {reply.provider === 'evidence' && <p>Written from published portfolio information.</p>}
      <p className="assistant-answer">{reply.answer}</p>
      {reply.provider !== 'evidence' && <p>AI-generated answers can be wrong. Confirm details against the linked evidence.</p>}
      {reply.sources.length > 0 && <><h3>Explore the supporting work</h3><ul>{reply.sources.map(source => <li key={source.id}><a href={withDeploymentPath(source.url)}>{source.title}</a></li>)}</ul></>}
    </article>
  );
}

export default function AssistantPage() {
  const runtime = useBrowserRuntime();
  const conversation = useAssistantConversation(runtime.getEngine);
  const questionInput = useRef(null);
  const { mode, message, setMessage, replies, busy, partial, trace, changeMode } = conversation;
  const reset = () => { conversation.reset(); runtime.clearError(); };
  const submit = event => {
    event.preventDefault();
    runtime.clearError();
    conversation.submit();
  };

  return (
    <div className="v1-page">
      <a className="engineering-skip" href="#assistant-main">Skip to assistant</a>
      <V1Nav />
      <main className="assistant-page" id="assistant-main">
        <p className="v1-eyebrow">Published experience. Supporting evidence.</p>
        <h1>Ask Himanshu AI</h1>
        <p>An AI assistant representing Himanshu’s public professional information. It is not Himanshu and cannot act on his behalf.</p>
        <div className="engineering-filters" role="group" aria-label="Assistant mode">
          {[['chat', 'Ask a question'], ['recruiter', 'Recruiter Mode']].map(([id, label]) => <button key={id} aria-pressed={mode === id} onClick={() => { changeMode(id); runtime.clearError(); }}>{label}</button>)}
        </div>
        {mode === 'recruiter' ? <p>Paste a job description to find evidence for recognized technology and qualification terms. Other requirements need manual review. Comparison is deterministic and never runs the browser model. No match percentage or hiring recommendation is produced.</p> : <div className="assistant-starters">{starters.map(question => <button key={question} disabled={busy} onClick={() => { setMessage(question); questionInput.current?.focus(); }}>{question}</button>)}</div>}
        <BrowserAIInvitation runtime={{ ...runtime, busy }} mode={mode} onUnload={() => { reset(); runtime.unloadModel(); }} />
        <form onSubmit={submit}>
          <label htmlFor="assistant-message">{mode === 'recruiter' ? 'Job description' : 'Your question'}</label>
          <textarea ref={questionInput} id="assistant-message" value={message} onChange={event => setMessage(event.target.value)} maxLength={mode === 'recruiter' ? 4000 : 2000} rows={mode === 'recruiter' ? 8 : 3} required disabled={busy} />
          <div className="assistant-actions">
            <button type="submit" disabled={busy || !message.trim()}>{mode === 'recruiter' ? 'Compare published evidence' : 'Ask question'}</button>
            <button type="button" onClick={reset}>Reset conversation</button>
          </div>
        </form>
        {conversation.error && <p role="alert">{conversation.error}</p>}
        <p className="assistant-mode-note">{mode === 'recruiter' ? 'Published evidence checks; browser inference is not used.' : runtime.modelReady ? 'Browser model active. Answers use public portfolio evidence.' : 'Ask about his work, impact or approach. Follow-up questions stay in this conversation.'}</p>
        <div aria-live="polite" aria-busy={busy}>
          {replies.map((reply, index) => <Reply reply={reply} key={index} />)}
          {busy && <><p role="status">Reviewing published evidence…</p>{partial && <p className="assistant-answer">{partial}</p>}</>}
        </div>
        {trace.length > 0 && <details className="assistant-trace"><summary>Agent activity</summary><ol>{trace.map((step, index) => <li key={index}><strong>{step.phase}</strong><p>{step.detail}</p></li>)}</ol></details>}
        <p><Link to="/v1/projects/portfolio-ai">How this agent is built →</Link></p>
        <aside>
          <h2>Explore without AI</h2><p>The portfolio stays available when the assistant is offline.</p>
          <ul>{knowledge.map(record => <li key={record.id}><a href={withDeploymentPath(record.url)}>{record.title}</a></li>)}</ul>
          <a href={profile.contact.linkedin}>Contact Himanshu on LinkedIn</a>
        </aside>
      </main>
    </div>
  );
}
