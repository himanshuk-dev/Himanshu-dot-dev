import { render, screen, within, fireEvent, waitFor } from '@testing-library/react';
import App from './App';

async function renderPortfolio() {
  render(<App />);
  await waitFor(() => expect(document.querySelector('.route-loading')).toBeNull());
}

beforeEach(() => {
  window.history.replaceState({}, '', '/v1');
  window.scrollTo = jest.fn();
  global.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

test('featured project opens its case study with verified scope and official links', async () => {
  await renderPortfolio();
  const featured = screen.getByRole('link', { name: /CtxSplice \| AI Conversation Portability/i });
  expect(featured).toHaveAttribute('href', '/v1/projects/ctxsplice');
  fireEvent.click(featured);
  expect(await screen.findByRole('heading', { level: 1, name: 'CtxSplice' })).toBeInTheDocument();
  const evidence = screen.getByRole('region', { name: 'CtxSplice architecture and validation' });
  expect(within(evidence).getByText('252')).toBeInTheDocument();
  expect(within(evidence).getByText('15')).toBeInTheDocument();
  expect(within(evidence).getByText(/verified with transformations/)).toBeInTheDocument();
  expect(within(evidence).getByRole('link', { name: /Explore Project/ })).toHaveAttribute('href', 'https://ctxsplice.himanshu.dev');
  expect(within(evidence).getByRole('link', { name: /View Source Code/ })).toHaveAttribute('href', 'https://github.com/himanshuk-dev/ctxsplice');
  await waitFor(() => expect(document.title).toMatch(/CtxSplice/));
});

test('legacy project route also exposes the case study evidence', async () => {
  window.history.replaceState({}, '', '/v0/projects/ctxsplice');
  await renderPortfolio();
  expect(await screen.findByRole('heading', { level: 1, name: 'CtxSplice' })).toBeInTheDocument();
  expect(screen.getByRole('list', { name: 'Conversation processing pipeline' })).toBeInTheDocument();
});

test('existing case studies still render without CtxSplice evidence', async () => {
  window.history.replaceState({}, '', '/v1/projects/craftmycard');
  await renderPortfolio();
  expect(screen.getByRole('heading', { level: 1, name: /CraftMyCard/ })).toBeInTheDocument();
  expect(screen.queryByRole('region', { name: /CtxSplice architecture/ })).not.toBeInTheDocument();
});

test('HomeAI is featured and opens the dedicated showcase links with bounded claims', async () => {
  await renderPortfolio();
  const featured = screen.getByRole('link', { name: /HomeAI \| Private Household AI Ecosystem/i });
  expect(featured).toHaveAttribute('href', '/v1/projects/homeai');
  fireEvent.click(featured);
  expect(await screen.findByRole('heading', { level: 1, name: 'HomeAI' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Explore HomeAI Showcase' })).toHaveAttribute('href', 'https://homeai.himanshu.dev');
  expect(screen.getByRole('link', { name: 'Showcase Source' })).toHaveAttribute('href', 'https://github.com/himanshuk-dev/homeai');
  expect(screen.getByText(/including one documented lossy conversation/)).toBeInTheDocument();
  expect(screen.getByText(/Scoped retrieval, cross-chat memory, approved agents and NAS storage remain planned/)).toBeInTheDocument();
  expect(screen.queryByRole('region', { name: /HomeAI architecture and validation/ })).not.toBeInTheDocument();
  expect(document.title).toMatch(/^HomeAI \| Engineering Case Study/);
});

test('HomeAI is available through the legacy project listing and route', async () => {
  window.history.replaceState({}, '', '/v0/projects');
  await renderPortfolio();
  fireEvent.click(await screen.findByRole('link', { name: /HomeAI.*Private Household AI Ecosystem/ }));
  expect(await screen.findByRole('heading', { level: 1, name: 'HomeAI' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Live Link/ })).toHaveAttribute('href', 'https://homeai.himanshu.dev');
});

test('engineering navigation exposes real section links and an accessible main landmark', async () => {
  await renderPortfolio();
  expect(screen.getByRole('main')).toHaveAttribute('id', 'portfolio-main');
  expect(screen.getByRole('link', { name: 'Expertise' })).toHaveAttribute('href', '/v1#v1-skills');
  expect(screen.getByRole('heading', { name: 'Engineering across the stack.' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#portfolio-main');
});

test('project filters show relevant evidence and can restore the full selection', async () => {
  await renderPortfolio();
  fireEvent.click(screen.getByRole('button', { name: 'Infrastructure', exact: true }));
  expect(screen.getByRole('link', { name: /HomeAI \| Private Household AI Ecosystem/i })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /CtxSplice \| AI Conversation Portability/i })).not.toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent('1 featured case study');
  fireEvent.click(screen.getByRole('button', { name: 'All work', exact: true }));
  expect(screen.getByRole('link', { name: /CtxSplice \| AI Conversation Portability/i })).toBeInTheDocument();
});

test('Remplr case study includes section navigation and project-specific metadata', async () => {
  window.history.replaceState({}, '', '/v1/projects/remplr');
  await renderPortfolio();
  expect(document.title).toMatch(/^Remplr.*Engineering Case Study/);
  const navigation = screen.getByRole('navigation', { name: 'Case study sections' });
  expect(within(navigation).getByRole('link', { name: 'Engineering approach' })).toHaveAttribute('href', '#case-approach');
  expect(document.getElementById('case-approach')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Play project demo: Remplr.*demo/ })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Watch demo on YouTube/ })).toHaveAttribute('href', 'https://www.youtube.com/watch?v=8b2YMKrCO0w');
});

test('unknown project routes provide a recovery link', async () => {
 window.history.replaceState({}, '', '/v1/projects/not-a-project');
 await renderPortfolio();
 expect(screen.getByRole('heading',{name:'Page not found.'})).toBeInTheDocument();
 expect(screen.getByRole('link',{name:'Return to portfolio'})).toHaveAttribute('href','/v1');
});

test('metadata returns to the profile after leaving a case study', async () => {
 window.history.replaceState({}, '', '/v1/projects/ctxsplice');
 await renderPortfolio();
 expect(document.title).toMatch(/^CtxSplice/);
 fireEvent.click(screen.getByRole('link',{name:'← All engineering work'}));
 await waitFor(() => expect(document.title).toBe('Himanshu Kumar | Software Engineer'));
 expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute('href','https://himanshu.dev/v1');
});

test('reserved object names are treated as missing projects', async () => {
 window.history.replaceState({}, '', '/v1/projects/toString');
 await renderPortfolio();
 expect(screen.getByRole('heading',{name:'Page not found.'})).toBeInTheDocument();
 expect(document.title).toBe('Page not found | Himanshu Kumar');
});

test('resume page uses the current shared professional content', async () =>{
 window.history.replaceState({}, '', '/v1/resume');await renderPortfolio();
 expect(screen.getByRole('heading',{name:'Software Engineer · Shared Services Canada'})).toBeInTheDocument();
 expect(screen.getByText('10+ years across IT, with 5+ years progressing through software development study, hands-on projects and professional engineering roles since 2021.')).toBeVisible();
 expect(screen.getByRole('button',{name:'Print or save as PDF'})).toBeInTheDocument();
 expect(document.title).toBe('Resume | Himanshu Kumar');
});

test('experience shows three selected contribution metrics with additional scope in details', async () =>{
 await renderPortfolio();
 const timeline=screen.getByRole('list',{name:'Professional experience, latest first'});
 const current=within(timeline).getAllByRole('listitem')[0];
 expect(within(current).getByText('enterprise application initiatives contributed to')).toBeVisible();
 expect(within(current).getByText('engineering functional team founded and led')).toBeVisible();
 expect(within(current).getByText('engineering hackathons organized and led')).toBeVisible();
 expect(current.querySelectorAll('.journey-metrics > div')).toHaveLength(3);
 expect(within(current).getByText(/17 engineering process-assessment respondents/)).not.toBeVisible();
 fireEvent.click(within(current).getByText(/Inside this chapter/));
 // Native details is toggled by the browser; the content is present for accessible review.
 expect(within(current).getByText(/17 engineering process-assessment respondents/)).toBeInTheDocument();
});

test('the card CTA, image and heading belong to one navigable link', async () => {
 await renderPortfolio();
 const card = screen.getByRole('link', { name: /Beyond Snack \| Healthy Snacking/ });
 expect(card).toHaveAttribute('href', '/v1/projects/beyondsnack');
 expect(within(card).getByText(/Explore case study/)).toBeInTheDocument();
 expect(within(card).getByRole('heading', { level: 3 })).toBeInTheDocument();
 expect(card.querySelector('img')).not.toBeNull();
 expect(card.querySelector('a')).toBeNull();
 fireEvent.click(within(card).getByText(/Explore case study/));
 expect(await screen.findByRole('heading', { level: 1, name: /Beyond Snack/ })).toBeInTheDocument();
});

test('earlier IT experience preserves leadership scope and About includes qualifications', async () => {
 await renderPortfolio();
 const earlier = screen.getByRole('region', { name: 'Earlier IT experience' });
 expect(within(earlier).getByRole('heading', { name: 'Concentrix' })).toBeInTheDocument();
 expect(within(earlier).getByText(/10 IT support technicians during the final six months/)).toBeInTheDocument();
 for (const company of ['NTT Data GDS Pvt. Ltd.', 'Ethicalhat Cyber Security Pvt. Ltd.', 'Genpact LLC', 'Proval Technologies Pvt. Ltd.']) {
   expect(within(earlier).getByRole('heading', { name: company })).toBeInTheDocument();
 }
 const about = screen.getByRole('region', { name: 'Background & approach' });
 expect(within(about).getByText('AWS Certified AI Practitioner')).toBeVisible();
 expect(within(about).getByText('ITIL 4 Foundation')).toBeVisible();
 expect(within(about).getByText('University Canada West')).toBeVisible();
 expect(within(about).getByText('Maharshi Dayanand University')).toBeVisible();
 expect(within(about).getByText('AWS Agent Engineer Nanodegree')).toBeVisible();
});

test('logo returns to the page start even when the top hash is already active', async () => {
 window.history.replaceState({}, '', '/v1#page-top');
 await renderPortfolio();
 window.scrollTo.mockClear();
 const logo = screen.getByRole('link', { name: 'Himanshu Kumar home' });
 expect(logo).toHaveAttribute('href', '/v1#page-top');
 fireEvent.click(logo);
 await waitFor(() => expect(window.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0, left: 0 })));
 window.scrollTo.mockClear();
 fireEvent.click(logo);
 await waitFor(() => expect(window.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0, left: 0 })));
});

test('printable resume shares earlier experience, education and certifications', async () => {
 window.history.replaceState({}, '', '/v1/resume');
 await renderPortfolio();
 expect(screen.getByRole('heading', { name: 'Certifications' })).toBeInTheDocument();
 const qualifications = document.querySelector('.resume-page .background-qualifications');
 expect(within(qualifications).getAllByRole('heading', { level: 2 }).map(heading => heading.textContent)).toEqual(['Professional training', 'Education', 'Certifications']);
 expect(screen.getByText('ITIL 4 Foundation')).toBeInTheDocument();
 expect(screen.getByText('University Canada West')).toBeInTheDocument();
 expect(screen.getByText(/10 IT support technicians during the final six months/)).toBeInTheDocument();
});
