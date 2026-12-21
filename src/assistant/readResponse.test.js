import {TextEncoder, TextDecoder} from 'util';
global.TextDecoder = TextDecoder;
import {readResponse} from './readResponse';
function streamed(lines){let index=0;const chunks=lines.map(line=>new TextEncoder().encode(line));return {ok:true,headers:{get:()=> 'application/x-ndjson'},body:{getReader:()=>({read:async()=>index<chunks.length?{value:chunks[index++],done:false}:{done:true},cancel:async()=>{},releaseLock:()=>{}})}};}
test('stream reader joins fragmented events and exposes incremental text',async()=>{
 const update=jest.fn();const result=await readResponse(streamed(['{"type":"sources","sources":[],"provider":"mock"}\n{"type":"del','ta","text":"Hello"}\n','{"type":"delta","text":" there"}\n{"type":"done"}\n']),update);
 expect(result.answer).toBe('Hello there');expect(update).toHaveBeenLastCalledWith('Hello there');
});
test('stream reader rejects truncated and failed responses',async()=>{
 await expect(readResponse(streamed(['{"type":"delta","text":"partial"}\n']),()=>{})).rejects.toThrow('interrupted');
 await expect(readResponse(streamed(['{"type":"error","error":"Unavailable"}\n']),()=>{})).rejects.toThrow('Unavailable');
});
