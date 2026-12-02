import { render, screen, within, fireEvent } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  window.history.replaceState({}, '', '/v1');
  window.scrollTo = jest.fn();
  global.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

test('featured project opens its case study with verified scope and official links', () => {
  render(<App />);
  const featured = screen.getByRole('link', { name: /View CtxSplice.*project details/i });
  expect(featured).toHaveAttribute('href', '/v1/projects/ctxsplice');
  fireEvent.click(featured);
  expect(screen.getByRole('heading', { level: 1, name: 'CtxSplice' })).toBeInTheDocument();
  const evidence = screen.getByRole('region', { name: 'CtxSplice architecture and validation' });
  expect(within(evidence).getByText('252')).toBeInTheDocument();
  expect(within(evidence).getByText('15')).toBeInTheDocument();
  expect(within(evidence).getByText(/verified with transformations/)).toBeInTheDocument();
  expect(within(evidence).getByRole('link', { name: /Explore Project/ })).toHaveAttribute('href', 'https://ctxsplice.himanshu.dev');
  expect(within(evidence).getByRole('link', { name: /View Source Code/ })).toHaveAttribute('href', 'https://github.com/himanshuk-dev/ctxsplice');
  expect(document.title).toMatch(/CtxSplice/);
});

test('legacy project route also exposes the case study evidence', () => {
  window.history.replaceState({}, '', '/v0/projects/ctxsplice');
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: 'CtxSplice' })).toBeInTheDocument();
  expect(screen.getByRole('list', { name: 'Conversation processing pipeline' })).toBeInTheDocument();
});

test('existing case studies still render without CtxSplice evidence', () => {
  window.history.replaceState({}, '', '/v1/projects/craftmycard');
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /CraftMyCard/ })).toBeInTheDocument();
  expect(screen.queryByRole('region', { name: /CtxSplice architecture/ })).not.toBeInTheDocument();
});
