import test from 'node:test';
import assert from 'node:assert/strict';
import {validateRequest,retrieve,createLimiter,createProvider} from './core.mjs';
test('request limits and mode validation',()=>{assert.throws(()=>validateRequest({mode:'chat',message:'x'.repeat(2001)}));assert.throws(()=>validateRequest({mode:'tools',message:'hello'}));assert.equal(validateRequest({mode:'recruiter',message:'React developer'}).mode,'recruiter');});
test('retrieval returns relevant public evidence and no invented credentials',()=>{assert.equal(retrieve('CtxSplice migration','chat')[0].id,'ctxsplice');assert.equal(retrieve('Kubernetes certification','chat').length,0);assert.ok(retrieve('requirements','recruiter').length>4);});
test('rate limits expire and bound memory',()=>{const allow=createLimiter({limit:1,windowMs:10,maxKeys:1});assert.equal(allow('a',0),true);assert.equal(allow('a',1),false);assert.equal(allow('b',1),false);assert.equal(allow('b',11),true);});
test('mock is deterministic and explicitly avoids fabricated recruiter matching',async()=>{const provider=createProvider({AI_PROVIDER:'mock'});const evidence=retrieve('CtxSplice','chat');assert.equal(await provider.generate({evidence}),await provider.generate({evidence}));assert.match(await provider.generate({evidence,mode:'recruiter'}),/Demo mode/);assert.equal(createProvider({}),null);});
test('OpenAI adapter disables storage and tools and extracts text',async()=>{let sent;const provider=createProvider({AI_PROVIDER:'openai',OPENAI_API_KEY:'test',AI_MODEL:'test'},async(url,options)=>{sent=JSON.parse(options.body);return {ok:true,json:async()=>({output:[{type:'message',content:[{type:'output_text',text:'Supported answer'}]}]})};});assert.equal(await provider.generate({message:'hello',mode:'chat',evidence:[]}), 'Supported answer');assert.equal(sent.store,false);assert.equal(sent.tools,undefined);assert.equal(sent.max_output_tokens,1200);});
test('representative and adversarial retrieval cases stay within the public corpus',async()=>{
 const {readFileSync}=await import('node:fs');
 const cases=JSON.parse(readFileSync(new URL('./evaluations.json',import.meta.url)));
 for(const item of cases){const evidence=retrieve(item.question,'chat');if(item.expectedSource)assert.ok(evidence.some(r=>r.id===item.expectedSource),item.question);else assert.equal(evidence.length,0,item.question);}
});
test('SSE parser handles chunk boundaries and Unicode',async()=>{
 const {readSSE}=await import('./stream.mjs');const bytes=new TextEncoder().encode('data: {"type":"response.output_text.delta","delta":"café"}\r\n\r\ndata: [DONE]\n');
 async function* body(){for(const byte of bytes)yield new Uint8Array([byte]);}
 const events=[];for await(const event of readSSE(body()))events.push(event);
 assert.equal(events[0].delta,'café');
});
test('OpenAI stream rejects truncated completion and returns text deltas',async()=>{
 const encoder=new TextEncoder();const events='data: {"type":"response.output_text.delta","delta":"Evidence"}\n\ndata: {"type":"response.completed"}\n\n';
 const provider=createProvider({AI_PROVIDER:'openai',OPENAI_API_KEY:'test',AI_MODEL:'test'},async()=>({ok:true,body:(async function*(){yield encoder.encode(events);})()}));
 const chunks=[];for await(const chunk of provider.stream({message:'test',evidence:[]}))chunks.push(chunk);assert.equal(chunks.join(''),'Evidence');
});

test('provider streaming fails closed when the completion event is absent',async()=>{
 const provider=createProvider({AI_PROVIDER:'openai',OPENAI_API_KEY:'test',AI_MODEL:'test'},async()=>({ok:true,body:(async function*(){yield new TextEncoder().encode('data: {"type":"response.output_text.delta","delta":"partial"}\n');})()}));
 await assert.rejects(async()=>{for await(const text of provider.stream({message:'test',evidence:[]})){}},/Incomplete/);
});
test('non-streaming provider refuses incomplete responses',async()=>{
 const p=createProvider({AI_PROVIDER:'openai',OPENAI_API_KEY:'test',AI_MODEL:'test'},async()=>({ok:true,json:async()=>({status:'incomplete',output:[{type:'message',content:[{type:'output_text',text:'Partial'}]}]})}));
 await assert.rejects(p.generate({message:'test',evidence:[]}),/Incomplete/);
});
