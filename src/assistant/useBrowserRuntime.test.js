import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import useBrowserRuntime from './useBrowserRuntime';
import { createBrowserRuntime } from './webllmRuntime';

jest.mock('./webllmRuntime', () => ({ createBrowserRuntime: jest.fn() }));
beforeEach(() => createBrowserRuntime.mockReset());

function Harness() {
  const runtime = useBrowserRuntime();
  return <><button onClick={runtime.loadModel}>Enable</button><button onClick={runtime.cancelLoad}>Cancel</button><button onClick={runtime.unloadModel}>Unload</button><p>{runtime.modelReady ? 'Ready' : runtime.loadingModel ? 'Loading' : 'Evidence only'}</p><p>{runtime.progress}</p>{runtime.error && <p role="alert">{runtime.error}</p>}</>;
}

test('inference remains opt-in and unmount disposes an enabled runtime', async () => {
  const dispose = jest.fn();
  createBrowserRuntime.mockResolvedValue({ dispose, engine: { interruptGenerate: jest.fn() } });
  const { unmount } = render(<Harness />);
  expect(createBrowserRuntime).not.toHaveBeenCalled();
  fireEvent.click(screen.getByText('Enable'));
  await screen.findByText('Ready');
  unmount();
  expect(dispose).toHaveBeenCalledTimes(1);
});

test('cancelled loading cannot publish late progress or retain a late runtime', async () => {
  let complete;
  const dispose = jest.fn();
  createBrowserRuntime.mockImplementation(() => new Promise(resolve => { complete = resolve; }));
  render(<Harness />);
  fireEvent.click(screen.getByText('Enable'));
  await waitFor(() => expect(createBrowserRuntime).toHaveBeenCalledTimes(1));
  const [progress, signal] = createBrowserRuntime.mock.calls[0];
  fireEvent.click(screen.getByText('Cancel'));
  expect(signal.aborted).toBe(true);
  await act(async () => {
    progress('Stale progress');
    complete({ dispose, engine: {} });
  });
  expect(dispose).toHaveBeenCalledTimes(1);
  expect(screen.getByText('Evidence only')).toBeInTheDocument();
  expect(screen.queryByText('Stale progress')).not.toBeInTheDocument();
});

test('unmount aborts a pending load and disposes a runtime that completes afterwards', async () => {
  let complete;
  const dispose = jest.fn();
  createBrowserRuntime.mockImplementation(() => new Promise(resolve => { complete = resolve; }));
  const { unmount } = render(<Harness />);
  fireEvent.click(screen.getByText('Enable'));
  await waitFor(() => expect(createBrowserRuntime).toHaveBeenCalledTimes(1));
  const signal = createBrowserRuntime.mock.calls[0][1];
  unmount();
  expect(signal.aborted).toBe(true);
  await act(async () => complete({ dispose, engine: {} }));
  expect(dispose).toHaveBeenCalledTimes(1);
});

test('a failed download leaves evidence-only operation available', async () => {
  createBrowserRuntime.mockRejectedValue(new Error('Unavailable GPU'));
  render(<Harness />);
  fireEvent.click(screen.getByText('Enable'));
  expect(await screen.findByRole('alert')).toHaveTextContent('Evidence search remains available');
  expect(screen.getByText('Evidence only')).toBeInTheDocument();
});
