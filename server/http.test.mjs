import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from './index.mjs';
async function run(options,callback){const server=createServer(options);await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));try{await callback(`http://127.0.0.1:${server.address().port}/api/chat`);}finally{server.closeAllConnections();await new Promise(resolve=>server.close(resolve));}}
const body=JSON.stringify({mode:'chat',message:'HomeAI'});
const post={method:'POST',headers:{'Content-Type':'application/json'},body};
test('HTTP rejects invalid origin, body, method and oversized requests',async()=>{await run({},async url=>{
 assert.equal((await fetch(url)).status,405);
 assert.equal((await fetch(url,{...post,headers:{...post.headers,Origin:'https://untrusted.test'}})).status,403);
 assert.equal((await fetch(url,{...post,body:'not json'})).status,400);
 assert.equal((await fetch(url,{...post,body:'x'.repeat(17000)})).status,413);
});});
test('HTTP handles missing providers, errors and unsupported questions',async()=>{
 await run({provider:null},async url=>{assert.equal((await fetch(url,post)).status,503);const response=await fetch(url,{...post,body:JSON.stringify({mode:'chat',message:'Kubernetes certification'})});assert.equal((await response.json()).provider,'none');});
 await run({provider:{name:'test',generate:async()=>{throw new Error('SECRET');}}},async url=>{const response=await fetch(url,post);assert.equal(response.status,502);assert.ok(!(await response.text()).includes('SECRET'));});
});
test('HTTP streams deltas, sources, completion and enforces daily cap',async()=>{
 await run({dailyLimit:1,provider:{name:'test',async *stream(){yield 'First ';yield 'answer';}}},async url=>{
 const response=await fetch(url,{...post,headers:{...post.headers,Accept:'application/x-ndjson'}});const events=(await response.text()).trim().split('\n').map(JSON.parse);assert.equal(events[0].type,'sources');assert.equal(events.at(-1).type,'done');assert.equal(events.filter(x=>x.type==='delta').map(x=>x.text).join(''),'First answer');assert.equal((await fetch(url,post)).status,429);
 });
});
