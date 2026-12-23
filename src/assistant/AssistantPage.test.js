import React from 'react';
import {render,screen,fireEvent,waitFor,act} from '@testing-library/react';
import {MemoryRouter} from 'react-router';
import AssistantPage from './AssistantPage';
import {runAgent} from './agent';
import { createBrowserRuntime } from './webllmRuntime';
jest.mock('./agent',()=>({runAgent:jest.fn()}));
jest.mock('./webllmRuntime', () => ({ createBrowserRuntime: jest.fn() }));
beforeEach(() => { runAgent.mockReset(); createBrowserRuntime.mockReset(); });
test('agent submits local input and renders source text safely',async()=>{
 runAgent.mockResolvedValue({answer:'<script>alert(1)</script>',sources:[{id:'homeai',title:'HomeAI evidence',url:'/v1/projects/homeai'}],provider:'evidence'});
 render(<MemoryRouter><AssistantPage/></MemoryRouter>);
 fireEvent.change(screen.getByLabelText('Your question'),{target:{value:'Tell me about HomeAI'}});
 fireEvent.click(screen.getByRole('button',{name:'Ask question',exact:true}));
 await waitFor(()=>expect(screen.getByText('<script>alert(1)</script>')).toBeInTheDocument());
 expect(runAgent.mock.calls[0][0].message).toBe('Tell me about HomeAI');
 expect(runAgent.mock.calls[0][0].engine).toBeUndefined();
 expect(screen.getByRole('link',{name:'HomeAI evidence'})).toHaveAttribute('href','/v1/projects/homeai');
 fireEvent.click(screen.getByRole('button',{name:'Reset conversation'}));
 expect(screen.queryByText('<script>alert(1)</script>')).not.toBeInTheDocument();
});
test('recruiter mode uses the bounded local workflow and reports errors',async()=>{
 runAgent.mockRejectedValue(new Error('Browser model unavailable'));
 render(<MemoryRouter><AssistantPage/></MemoryRouter>);
 fireEvent.click(screen.getByRole('button',{name:'Recruiter Mode'}));
 fireEvent.change(screen.getByLabelText('Job description'),{target:{value:'React engineer'}});
 fireEvent.click(screen.getByRole('button',{name:'Compare published evidence'}));
 expect(await screen.findByRole('alert')).toHaveTextContent('Browser model unavailable');
 expect(runAgent.mock.calls[0][0].mode).toBe('recruiter');
});

test('suggested questions fill and focus the editor without submitting',()=>{
 render(<MemoryRouter><AssistantPage/></MemoryRouter>);
 fireEvent.click(screen.getByRole('button',{name:'Who is Himanshu, and what is his background?'}));
 const input=screen.getByLabelText('Your question');
 expect(input).toHaveValue('Who is Himanshu, and what is his background?');
 expect(input).toHaveFocus();
 expect(runAgent).not.toHaveBeenCalled();
});


test('follow-ups use public topic IDs from the last answer and reset clears context',async()=>{
 runAgent.mockResolvedValue({answer:'CtxSplice makes migration easier to inspect.',sources:[],topicIds:['ctxsplice'],provider:'evidence'});
 render(<MemoryRouter><AssistantPage/></MemoryRouter>);
 fireEvent.change(screen.getByLabelText('Your question'),{target:{value:'Tell me about CtxSplice'}});
 fireEvent.click(screen.getByRole('button',{name:'Ask question',exact:true}));
 await screen.findByText('CtxSplice makes migration easier to inspect.');
 fireEvent.change(screen.getByLabelText('Your question'),{target:{value:'What impact did it have?'}});
 fireEvent.click(screen.getByRole('button',{name:'Ask question',exact:true}));
 await waitFor(()=>expect(runAgent).toHaveBeenCalledTimes(2));
 expect(runAgent.mock.calls[1][0].history[0].topicIds).toEqual(['ctxsplice']);
 await waitFor(()=>expect(screen.getByLabelText('Your question')).not.toBeDisabled());
 fireEvent.click(screen.getByRole('button',{name:'Reset conversation'}));
 fireEvent.change(screen.getByLabelText('Your question'),{target:{value:'Who is Himanshu?'}});
 fireEvent.click(screen.getByRole('button',{name:'Ask question',exact:true}));
 await waitFor(()=>expect(runAgent).toHaveBeenCalledTimes(3));
 expect(runAgent.mock.calls[2][0].history).toEqual([]);
 await waitFor(()=>expect(screen.getByLabelText('Your question')).not.toBeDisabled());
});

test('reset aborts in-flight work and a late answer cannot restore the conversation', async () => {
 let resolve;
 runAgent.mockImplementation(() => new Promise(done => { resolve = done; }));
 render(<MemoryRouter><AssistantPage /></MemoryRouter>);
 fireEvent.change(screen.getByLabelText('Your question'), { target: { value: 'Tell me about CtxSplice' } });
 fireEvent.click(screen.getByRole('button', { name: 'Ask question', exact: true }));
 const request = runAgent.mock.calls[0][0];
 fireEvent.click(screen.getByRole('button', { name: 'Reset conversation' }));
 expect(request.signal.aborted).toBe(true);
 await act(async () => resolve({ answer: 'Late answer', sources: [], provider: 'evidence' }));
 expect(screen.queryByText('Late answer')).not.toBeInTheDocument();
 expect(screen.getByLabelText('Your question')).not.toBeDisabled();
});

test('switching modes cancels a pending chat and clears its editor', () => {
 runAgent.mockImplementation(() => new Promise(() => {}));
 render(<MemoryRouter><AssistantPage /></MemoryRouter>);
 fireEvent.change(screen.getByLabelText('Your question'), { target: { value: 'HomeAI' } });
 fireEvent.click(screen.getByRole('button', { name: 'Ask question', exact: true }));
 const request = runAgent.mock.calls[0][0];
 fireEvent.click(screen.getByRole('button', { name: 'Recruiter Mode' }));
 expect(request.signal.aborted).toBe(true);
 expect(screen.getByLabelText('Job description')).toHaveValue('');
 expect(screen.getByLabelText('Job description')).not.toBeDisabled();
});

test('browser AI is visible before the chatbox, with costs disclosed before opt-in', () => {
 render(<MemoryRouter><AssistantPage /></MemoryRouter>);
 const enable = screen.getByRole('button', { name: 'Enable browser AI' });
 expect(enable).toBeVisible();
 expect(enable.closest('details')).toBeNull();
 expect(enable.compareDocumentPosition(screen.getByLabelText('Your question')) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
 expect(screen.getByText(/First download can exceed 1 GB/)).toBeVisible();
 expect(screen.getByText('Download and runtime details').closest('details')).not.toHaveAttribute('open');
 expect(createBrowserRuntime).not.toHaveBeenCalled();
 fireEvent.click(screen.getByRole('button', { name: 'Recruiter Mode' }));
 expect(screen.queryByRole('button', { name: 'Enable browser AI' })).not.toBeInTheDocument();
});

test('loading exposes progress and cancellation while evidence search remains usable', async () => {
 let complete;
 const dispose = jest.fn();
 createBrowserRuntime.mockImplementation(() => new Promise(resolve => { complete = resolve; }));
 runAgent.mockResolvedValue({ answer: 'Evidence remains available.', sources: [], provider: 'evidence' });
 render(<MemoryRouter><AssistantPage /></MemoryRouter>);
 fireEvent.click(screen.getByRole('button', { name: 'Enable browser AI' }));
 await waitFor(() => expect(createBrowserRuntime).toHaveBeenCalledTimes(1));
 const [progress, signal] = createBrowserRuntime.mock.calls[0];
 act(() => progress('Preparing browser model: 25%'));
 expect(screen.getByRole('status')).toHaveTextContent('25%');
 fireEvent.change(screen.getByLabelText('Your question'), { target: { value: 'Who is Himanshu?' } });
 expect(screen.getByRole('button', { name: 'Ask question', exact: true })).toBeEnabled();
 fireEvent.click(screen.getByRole('button', { name: 'Ask question', exact: true }));
 await screen.findByText('Evidence remains available.');
 expect(runAgent.mock.calls[0][0].engine).toBeUndefined();
 fireEvent.click(screen.getByRole('button', { name: 'Cancel model loading' }));
 expect(signal.aborted).toBe(true);
 await act(async () => complete({ dispose, engine: {} }));
 expect(dispose).toHaveBeenCalledTimes(1);
 expect(screen.getByRole('button', { name: 'Enable browser AI' })).toBeEnabled();
 expect(screen.queryByRole('heading', { name: 'Browser AI ready' })).not.toBeInTheDocument();
});

test('successful opt-in reports ready and unload returns to evidence search', async () => {
 const dispose = jest.fn();
 createBrowserRuntime.mockResolvedValue({ dispose, engine: { interruptGenerate: jest.fn() } });
 render(<MemoryRouter><AssistantPage /></MemoryRouter>);
 fireEvent.click(screen.getByRole('button', { name: 'Enable browser AI' }));
 expect(await screen.findByRole('heading', { name: 'Browser AI ready' })).toBeVisible();
 expect(screen.getByRole('status')).toHaveTextContent('Ready to answer chat questions');
 fireEvent.click(screen.getByRole('button', { name: 'Unload browser model' }));
 expect(dispose).toHaveBeenCalledTimes(1);
 expect(screen.getByRole('button', { name: 'Enable browser AI' })).toBeEnabled();
});
