import { useCallback, useEffect, useRef, useState } from 'react';

export default function useBrowserRuntime() {
  const runtime = useRef(null);
  const loadingRequest = useRef(null);
  const [loadingModel, setLoadingModel] = useState(false);
  const [modelReady, setModelReady] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState('');

  const cancelLoad = useCallback(() => {
    loadingRequest.current?.abort();
    loadingRequest.current = null;
    setLoadingModel(false);
    setProgress('');
  }, []);

  const loadModel = async () => {
    if (loadingRequest.current || runtime.current) return;
    const request = new AbortController();
    loadingRequest.current = request;
    setLoadingModel(true);
    setError('');
    try {
      const { createBrowserRuntime } = await import('./webllmRuntime');
      if (request.signal.aborted) return;
      const loaded = await createBrowserRuntime(text => {
        if (loadingRequest.current === request) setProgress(text);
      }, request.signal);
      if (loadingRequest.current !== request || request.signal.aborted) {
        loaded.dispose();
        return;
      }
      runtime.current = loaded;
      setModelReady(true);
    } catch (failure) {
      if (loadingRequest.current === request && failure.name !== 'AbortError') {
        setError('Unable to load browser AI. This device may lack WebGPU or enough GPU memory. Evidence search remains available.');
      }
    } finally {
      if (loadingRequest.current === request) {
        setLoadingModel(false);
        loadingRequest.current = null;
      }
    }
  };

  const unloadModel = () => {
    cancelLoad();
    runtime.current?.engine.interruptGenerate();
    runtime.current?.dispose();
    runtime.current = null;
    setModelReady(false);
  };

  useEffect(() => () => {
    loadingRequest.current?.abort();
    loadingRequest.current = null;
    runtime.current?.dispose();
    runtime.current = null;
  }, []);

  const getEngine = useCallback(() => runtime.current?.engine, []);
  return {
    getEngine, loadingModel, modelReady, progress, error,
    loadModel, cancelLoad, unloadModel, clearError: () => setError(''),
  };
}
