import { loadServerEnvironment } from './config.mjs';
import http from 'node:http';
import { pathToFileURL } from 'node:url';
import {createProvider,createLimiter,validateRequest,retrieve} from './core.mjs';
export function createServer({provider=createProvider(),origin=process.env.PUBLIC_ORIGIN||'http://127.0.0.1:3000',dailyLimit=Number(process.env.AI_DAILY_REQUEST_LIMIT)||100}={}) {
 const allow=createLimiter();let active=0,day='',calls=0;
 return http.createServer(async(req,res)=>{
  const send=(status,body)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(body));};
  if(req.url==='/health' && req.method==='GET')return send(200,{status:'ok'});
  if(req.url!=='/api/chat')return send(404,{error:'Not found'});
  if(req.method!=='POST')return send(405,{error:'Use POST'});
  if(req.headers.origin && req.headers.origin!==origin)return send(403,{error:'Origin not allowed'});
  if(!allow(req.socket.remoteAddress))return send(429,{error:'Too many requests. Try again in a minute.'});
  if(!req.headers['content-type']?.startsWith('application/json'))return send(415,{error:'JSON required'});
  let size=0,chunks=[];
  try {
   for await(const chunk of req){size+=chunk.length;if(size>16384){send(413,{error:'Request too large'});return;}chunks.push(chunk);}
   let input;try{input=validateRequest(JSON.parse(Buffer.concat(chunks).toString()));}catch{return send(400,{error:'Enter a question up to 2,000 characters or job description up to 10,000 characters.'});}
   const evidence=retrieve(input.message,input.mode);
   if(!evidence.length)return send(200,{answer:'That information is not established by the published portfolio. Please contact Himanshu for clarification.',sources:[],provider:'none'});
   if(!provider)return send(503,{error:'The AI assistant is not configured yet. You can still explore the portfolio and contact Himanshu directly.'});
   const today=new Date().toISOString().slice(0,10);if(today!==day){day=today;calls=0;}
   if(active>=3||calls>=dailyLimit)return send(429,{error:'Assistant capacity reached. Please try later.'});
   active++;calls++;
   const controller = new AbortController();
   res.on('close', () => { if (!res.writableEnded) controller.abort(); });
   const sources = evidence.map(({id,title,url})=>({id,title,url}));
   const streaming = req.headers.accept === 'application/x-ndjson' && provider.stream;
   try {
     if (streaming) {
       res.writeHead(200, {'Content-Type':'application/x-ndjson', 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff', 'X-Accel-Buffering':'no'});
       const emit = data => res.write(JSON.stringify(data)+'\n');
       emit({type:'sources', sources, provider:provider.name});
       let length = 0;
       for await (const text of provider.stream({...input,evidence,signal:controller.signal})) {
         if (controller.signal.aborted) break;
         length += text.length;
         if (length > 12000) throw new Error('output limit');
         emit({type:'delta', text});
       }
       if (!length) throw new Error('empty');
       if (!controller.signal.aborted) {emit({type:'done'});res.end();}
     } else {
       const answer = await provider.generate({...input,evidence,signal:controller.signal});
       send(200,{answer,sources,provider:provider.name});
     }
   } catch {
     if (res.headersSent) {if (!res.destroyed) res.end(JSON.stringify({type:'error',error:'Response interrupted. Please try again.'})+'\n');}
     else send(502,{error:'The AI provider is unavailable. Please try again or explore the source case studies.'});
   }
   finally{active--;}
  }catch{if(!res.headersSent)send(400,{error:'Unable to read request'});}
 });
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){loadServerEnvironment();const server=createServer();server.requestTimeout=10000;server.headersTimeout=10000;server.listen(Number(process.env.PORT||process.env.API_PORT)||3001,process.env.API_HOST||'127.0.0.1',()=>console.log('Portfolio API listening on loopback port '+(process.env.API_PORT||3001)));}
