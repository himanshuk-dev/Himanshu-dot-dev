// Decode SSE across arbitrary UTF-8/network boundaries. Ignore non-data fields.
export async function* readSSE(body) {
  const decoder = new TextDecoder();
  let buffer = '';
  for await (const chunk of body) {
    buffer += decoder.decode(chunk, { stream: true });
    let end;
    while ((end = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, end).replace(/\r$/, '');
      buffer = buffer.slice(end + 1);
      if (line.startsWith('data: ')) {
        const data = line.slice(6);
        if (data !== '[DONE]') yield JSON.parse(data);
      }
    }
    if (buffer.length > 1048576) throw new Error('Oversized provider event');
  }
  buffer += decoder.decode();
  if (buffer.trim().startsWith('data: ') && buffer.trim().slice(6) !== '[DONE]') yield JSON.parse(buffer.trim().slice(6));
}
