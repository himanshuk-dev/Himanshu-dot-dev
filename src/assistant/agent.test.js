import {runAgent,parsePlan,searchPublicEvidence,visibleAnswer,compareRoleEvidence} from './agent';
test('tool contracts reject unsupported tools and malformed arguments',()=>{
 expect(()=>parsePlan('{"tool":"execute_code","query":"x"}','chat')).toThrow();
 expect(()=>parsePlan('{"tool":"search_public_profile","query":""}','chat')).toThrow();
 expect(searchPublicEvidence('CtxSplice')[0].id).toBe('ctxsplice');
});
test('evidence fallback makes no model calls and reports actual steps',async()=>{
 const trace=jest.fn();const result=await runAgent({message:'HomeAI',mode:'chat',signal:new AbortController().signal,onTrace:trace,onDelta:jest.fn()});
 expect(result.provider).toBe('evidence');expect(result.sources.some(s=>s.id==='homeai')).toBe(true);expect(trace).toHaveBeenCalledWith(expect.objectContaining({phase:'Retrieve'}));
});
test('invalid model plans fall back to original query and cannot invoke arbitrary tools',async()=>{
 const create=jest.fn().mockResolvedValueOnce({choices:[{message:{content:'{"tool":"shell","query":"private files"}'}}]}).mockResolvedValueOnce((async function*(){yield {choices:[{delta:{content:'A bounded answer.'}}]};})());
 const trace=jest.fn();const result=await runAgent({engine:{chat:{completions:{create}}},message:'CtxSplice',mode:'chat',signal:new AbortController().signal,onTrace:trace,onDelta:jest.fn()});
 expect(result.answer).toBe('A bounded answer.');expect(trace).toHaveBeenCalledWith(expect.objectContaining({phase:'Plan fallback'}));expect(result.sources.some(s=>s.id==='ctxsplice')).toBe(true);
});
test('aborted requests never start inference',async()=>{
 const controller=new AbortController();controller.abort();const engine={interruptGenerate:jest.fn()};
 await expect(runAgent({engine,message:'HomeAI',mode:'chat',signal:controller.signal,onTrace:jest.fn(),onDelta:jest.fn()})).rejects.toHaveProperty('name','AbortError');
});

test('reasoning delimiters and partial reasoning never enter visible streaming text',()=>{
 expect(visibleAnswer('<think>private draft')).toBe('');
 expect(visibleAnswer('<thi')).toBe('');
 expect(visibleAnswer('<think>private draft</think>\nSupported answer')).toBe('Supported answer');
});

test('role comparison retains documented skills and does not invent certifications',()=>{
 const answer=compareRoleEvidence('React, Node.js, PostgreSQL, Kubernetes certification');
 expect(answer).toMatch(/React: Published project/);expect(answer).toMatch(/Node.js: Published project/);
 expect(answer).toMatch(/Kubernetes: Not established/);expect(answer).toMatch(/Certifications: Not established/);
});

test('common discovery questions return meaningful evidence without a model',()=>{
 expect(searchPublicEvidence('What are his skills?').map(r=>r.id)).toEqual(['software','ai','platform','devex']);
 expect(searchPublicEvidence('Who is Himanshu?').map(r=>r.id)).toContain('profile');
 expect(searchPublicEvidence('What projects has he built?').map(r=>r.id)).toContain('portfolio-ai');
});
