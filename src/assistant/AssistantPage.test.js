import React from 'react';
import {render,screen,fireEvent,waitFor} from '@testing-library/react';
import {MemoryRouter} from 'react-router-dom';
import AssistantPage from './AssistantPage';
afterEach(()=>{delete global.fetch;});
test('assistant submits only latest input and displays server-owned sources as escaped text',async()=>{
 global.fetch=jest.fn().mockResolvedValue({ok:true,json:async()=>({answer:'<script>alert(1)</script>',sources:[{id:'homeai',title:'HomeAI evidence',url:'/v1/projects/homeai'}],provider:'mock'})});
 render(<MemoryRouter><AssistantPage/></MemoryRouter>);
 fireEvent.change(screen.getByLabelText('Your question'),{target:{value:'Tell me about HomeAI'}});
 fireEvent.click(screen.getByRole('button',{name:'Ask question',exact:true}));
 await waitFor(()=>expect(screen.getByText('<script>alert(1)</script>')).toBeInTheDocument());
 expect(JSON.parse(global.fetch.mock.calls[0][1].body)).toEqual({mode:'chat',message:'Tell me about HomeAI'});
 expect(screen.getByRole('link',{name:'HomeAI evidence'})).toHaveAttribute('href','/v1/projects/homeai');
 fireEvent.click(screen.getByRole('button',{name:'Reset conversation'}));
 expect(screen.queryByText('<script>alert(1)</script>')).not.toBeInTheDocument();
});
test('recruiter mode changes the input contract and reports backend errors',async()=>{
 global.fetch=jest.fn().mockResolvedValue({ok:false,json:async()=>({error:'Assistant capacity reached.'})});
 render(<MemoryRouter><AssistantPage/></MemoryRouter>);
 fireEvent.click(screen.getByRole('button',{name:'Recruiter Mode'}));
 fireEvent.change(screen.getByLabelText('Job description'),{target:{value:'React engineer'}});
 fireEvent.click(screen.getByRole('button',{name:'Compare published evidence'}));
 expect(await screen.findByRole('alert')).toHaveTextContent('Assistant capacity reached.');
 expect(JSON.parse(global.fetch.mock.calls[0][1].body).mode).toBe('recruiter');
});
