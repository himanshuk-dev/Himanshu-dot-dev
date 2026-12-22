import React from 'react';
import {render,screen,fireEvent,waitFor} from '@testing-library/react';
import {MemoryRouter} from 'react-router';
import AssistantPage from './AssistantPage';
import {runAgent} from './agent';
jest.mock('./agent',()=>({runAgent:jest.fn()}));
beforeEach(()=>runAgent.mockReset());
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
