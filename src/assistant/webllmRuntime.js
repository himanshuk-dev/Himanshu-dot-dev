export const MODEL_ID = 'Qwen3-1.7B-q4f32_1-MLC';
export async function createBrowserRuntime(onProgress, signal) {
  signal.throwIfAborted();
  if (!navigator.gpu || !(await navigator.gpu.requestAdapter())) throw new Error('WebGPU is unavailable on this device. Public evidence search remains available.');
  signal.throwIfAborted();
  const {
    CreateWebWorkerMLCEngine
  } = await import('@mlc-ai/web-llm');
  signal.throwIfAborted();
  const worker = new Worker(new URL('./webllm.worker.js', import.meta.url), {
    type: 'module'
  });
  let rejectAbort;
  const aborted = new Promise((resolve, reject) => {
    rejectAbort = reject;
  });
  const cancel = () => {
    worker.terminate();
    rejectAbort(new DOMException('Cancelled', 'AbortError'));
  };
  signal.addEventListener('abort', cancel, {
    once: true
  });
  if (signal.aborted) cancel();
  try {
    const engine = await Promise.race([aborted, CreateWebWorkerMLCEngine(worker, MODEL_ID, {
      initProgressCallback: report => {
        if (!signal.aborted) onProgress(`Preparing browser model: ${Math.round(Math.max(0, Math.min(1, report.progress || 0)) * 100)}%`);
      }
    }, {
      context_window_size: 4096
    })]);
    return {
      engine,
      dispose: () => worker.terminate()
    };
  } catch (error) {
    worker.terminate();
    throw error;
  } finally {
    signal.removeEventListener('abort', cancel);
  }
}
