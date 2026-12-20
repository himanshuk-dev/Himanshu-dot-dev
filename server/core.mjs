import { readSSE } from './stream.mjs';
import { readFileSync } from 'node:fs';
const read = name => JSON.parse(readFileSync(new URL(`../src/content/${name}.json`, import.meta.url)));
const { profile, competencies } = read('profile');
export const records = [
  { id:'profile', title:'Professional profile', url:'/v1#v1-hero', text:`${profile.name}. ${profile.designation}. ${profile.summary} Public contact: ${profile.contact.email}, ${profile.contact.linkedin}` },
  ...read('knowledge'),
  ...competencies.map(c => ({id:c.id,title:c.title,url:`/v1/projects/${c.project}`,text:`${c.description} Demonstrated technologies: ${c.skills.join(', ')}. Evidence: ${c.evidence}.`}))
];
export const instructions = readFileSync(new URL('./instructions.txt', import.meta.url),'utf8');
export function validateRequest(body) {
  if (!body || typeof body !== 'object' || !['chat','recruiter'].includes(body.mode) || typeof body.message !== 'string' || !body.message.trim() || body.message.length > (body.mode === 'recruiter' ? 10000 : 2000)) throw new Error('invalid');
  return {mode:body.mode,message:body.message.trim()};
}
export function retrieve(message, mode) {
  if (mode === 'recruiter') return records;
  const stop = new Set(['what','does','have','with','about','tell','himanshu','experience','the','and','for','his']);
  const terms=[...new Set(message.toLowerCase().match(/[a-z0-9]+/g)||[])].filter(t=>t.length>2&&!stop.has(t));
  return records.map(r=>({r,score:terms.reduce((n,t)=>n+(r.title+' '+r.text).toLowerCase().includes(t),0)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,4).map(x=>x.r);
}
export function createLimiter({limit=10,windowMs=60000,maxKeys=1000}={}) {
 const entries=new Map();
 return (key,now=Date.now())=>{for(const [k,v] of entries)if(v.until<=now)entries.delete(k);let v=entries.get(key);if(!v){if(entries.size>=maxKeys)return false;v={count:0,until:now+windowMs};entries.set(key,v);}return ++v.count<=limit;};
}
export function createProvider(env=process.env, fetcher=fetch) {
  if (env.AI_PROVIDER === 'mock') return {
    name: 'mock',
    async generate({evidence, mode}) {
      return mode === 'recruiter'
        ? 'Demo mode: automated role analysis is unavailable. Review the published evidence below; requirements not explicitly documented remain unestablished.'
        : evidence.map(record => record.text).join('\n\n');
    },
    async *stream(input) { yield await this.generate(input); }
  };
  if (env.AI_PROVIDER !== 'openai' || !env.OPENAI_API_KEY || !env.AI_MODEL) return null;
  const request = async (input, streaming) => {
    const response = await fetcher('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {Authorization: `Bearer ${env.OPENAI_API_KEY}`, 'Content-Type': 'application/json'},
      signal: AbortSignal.any([AbortSignal.timeout(25000), ...(input.signal ? [input.signal] : [])]),
      body: JSON.stringify({model: env.AI_MODEL, store: false, instructions,
        max_output_tokens: 1200, ...(streaming ? {stream: true} : {}),
        input: JSON.stringify({mode: input.mode, visitorText: input.message, publicEvidence: input.evidence})})
    });
    if (!response.ok) throw new Error('provider');
    return response;
  };
  return {
    name: 'openai',
    async generate(input) {
      const data = await (await request(input, false)).json();
      if (data.status && data.status !== 'completed') throw new Error('Incomplete provider response');
      const text = (data.output || []).filter(x => x.type === 'message')
        .flatMap(x => x.content || []).filter(x => x.type === 'output_text')
        .map(x => x.text).join('\n');
      if (!text.trim() || text.length > 12000) throw new Error('provider');
      return text;
    },
    async *stream(input) {
      const response = await request(input, true);
      let completed = false;
      for await (const event of readSSE(response.body)) {
        if (event.type === 'response.output_text.delta') yield event.delta;
        if (event.type === 'response.completed') completed = true;
        if (['error', 'response.failed', 'response.incomplete'].includes(event.type)) throw new Error('provider');
      }
      if (!completed) throw new Error('Incomplete provider stream');
    }
  };
}
