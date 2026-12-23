import { useCallback, useEffect, useRef, useState } from 'react';
import { runAgent } from './agent';

export default function useAssistantConversation(getEngine) {
  const controller = useRef(null);
  const [mode, setMode] = useState('chat');
  const [message, setMessage] = useState('');
  const [replies, setReplies] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [partial, setPartial] = useState('');
  const [trace, setTrace] = useState([]);

  const cancel = useCallback(() => {
    controller.current?.abort();
    controller.current = null;
    getEngine()?.interruptGenerate();
  }, [getEngine]);

  useEffect(() => cancel, [cancel]);

  const reset = () => {
    cancel();
    setBusy(false);
    setMessage('');
    setReplies([]);
    setError('');
    setPartial('');
    setTrace([]);
  };

  const changeMode = next => {
    reset();
    setMode(next);
  };

  const submit = async () => {
    if (!message.trim() || controller.current) return;
    const question = message.trim();
    const request = new AbortController();
    controller.current = request;
    setBusy(true);
    setError('');
    setPartial('');
    setTrace([]);
    try {
      const result = await runAgent({
        engine: getEngine(), message: question, mode,
        history: replies.slice(-1).map(({ question, topicIds }) => ({ question, topicIds })),
        signal: request.signal,
        onDelta: text => { if (controller.current === request) setPartial(text); },
        onTrace: step => { if (controller.current === request) setTrace(items => [...items, step]); },
      });
      if (controller.current !== request) return;
      setReplies(items => [...items, { question, ...result }]);
      setMessage('');
    } catch (failure) {
      if (failure.name !== 'AbortError' && controller.current === request) {
        setError(failure.message || 'Browser inference failed. Try evidence search.');
      }
    } finally {
      if (controller.current === request) {
        setBusy(false);
        setPartial('');
        controller.current = null;
      }
    }
  };

  return { mode, changeMode, message, setMessage, replies, busy, error, partial, trace, submit, reset };
}
