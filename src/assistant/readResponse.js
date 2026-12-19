export async function readResponse(response, onDelta) {
  if (!response.ok || !response.headers?.get('content-type')?.includes('application/x-ndjson')) {
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Assistant unavailable');
    return result;
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '', answer = '', sources = [], provider = '', complete = false;
  try {
    while (true) {
      const {value, done} = await reader.read();
      buffer += done ? decoder.decode() : decoder.decode(value, {stream:true});
      let end;
      while ((end = buffer.indexOf('\n')) >= 0) {
        const line = buffer.slice(0,end); buffer = buffer.slice(end+1);
        if (!line.trim()) continue;
        const event = JSON.parse(line);
        if (event.type === 'error') throw new Error(event.error);
        if (event.type === 'sources') {sources=event.sources; provider=event.provider;}
        if (event.type === 'delta') {answer+=event.text; if(answer.length>12000)throw new Error('Response too long');onDelta(answer);}
        if (event.type === 'done') complete=true;
      }
      if (buffer.length > 20000) throw new Error('Invalid response');
      if (done) break;
    }
    if (!complete) throw new Error('Response interrupted. Please try again.');
    return {answer,sources,provider};
  } finally { await reader.cancel().catch(()=>{}); reader.releaseLock(); }
}
