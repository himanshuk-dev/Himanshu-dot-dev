import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import BackToTop from './BackToTop';

const originalScrollY = Object.getOwnPropertyDescriptor(window, 'scrollY');
const originalMatchMedia = window.matchMedia;
beforeEach(() => {
  Object.defineProperty(window, 'scrollY', { configurable: true, writable: true, value: 0 });
  window.scrollTo = jest.fn();
  window.matchMedia = jest.fn(() => ({ matches: false }));
});
afterEach(() => {
  Object.defineProperty(window, 'scrollY', originalScrollY);
  window.matchMedia = originalMatchMedia;
});

test.each([false, true])('scrolls to the top and restores keyboard position with reduced motion %s', reduced => {
  window.matchMedia.mockReturnValue({ matches: reduced });
  render(<MemoryRouter><BackToTop /></MemoryRouter>);
  expect(screen.queryByRole('button', { name: 'Back to top' })).not.toBeInTheDocument();
  window.scrollY = 800;
  fireEvent.scroll(window);
  fireEvent.click(screen.getByRole('button', { name: 'Back to top' }));
  expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: reduced ? 'instant' : 'smooth' });
  expect(document.getElementById('page-top')).toHaveFocus();
  window.scrollY = 0;
  fireEvent.scroll(window);
  expect(screen.queryByRole('button', { name: 'Back to top' })).not.toBeInTheDocument();
});
