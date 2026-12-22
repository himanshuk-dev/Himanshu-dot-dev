import { act, fireEvent, render, screen } from '@testing-library/react';
import TorchCursor from './TorchCursor';

let frames;
const originalMedia = window.matchMedia;
beforeEach(() => {
  frames = [];
  window.matchMedia = jest.fn(query => ({ matches: query.includes('pointer: fine'), addEventListener: jest.fn(), removeEventListener: jest.fn() }));
  jest.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => { frames.push(callback); return frames.length; });
  jest.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
});
afterEach(() => { window.matchMedia = originalMedia; jest.restoreAllMocks(); });
function move(target) {
  const event = new Event('pointermove', { bubbles: true });
  Object.assign(event, { clientX: 120, clientY: 160, pointerType: 'mouse' });
  fireEvent(target, event);
  act(() => { frames.splice(0).forEach(callback => callback()); });
}
test('torch follows the mouse, reveals the portrait, and yields to keyboard navigation', () => {
  const { container, unmount } = render(<><figure data-torch-portrait /><TorchCursor /></>);
  move(container);
  expect(document.documentElement).toHaveClass('torch-tracking');
  expect(container.querySelector('figure')).toHaveClass('is-lit');
  expect(document.querySelector('.torch-light').style.getPropertyValue('--torch-x')).toBe('120px');
  fireEvent.keyDown(window, { key: 'Tab' });
  expect(document.documentElement).not.toHaveClass('torch-tracking');
  expect(container.querySelector('figure')).not.toHaveClass('is-lit');
  move(container);
  unmount();
  expect(document.documentElement).not.toHaveClass('torch-tracking');
});
test('visitor can switch off the custom cursor and retain the standard pointer', () => {
  render(<TorchCursor />);
  move(document.body);
  fireEvent.click(screen.getByRole('button', { name: 'Torch on' }));
  expect(screen.getByRole('button', { name: 'Torch off' })).toHaveAttribute('aria-pressed', 'false');
  expect(document.querySelector('.torch-light')).not.toBeInTheDocument();
  expect(document.documentElement).not.toHaveClass('torch-tracking');
});
test.each(['touch', 'reduced motion'])('uses the standard cursor for %s', preference => {
  window.matchMedia = jest.fn(query => ({ matches: preference === 'reduced motion', addEventListener: jest.fn(), removeEventListener: jest.fn() }));
  render(<TorchCursor />);
  expect(screen.queryByRole('button', { name: /Torch/ })).not.toBeInTheDocument();
  move(document.body);
  expect(document.documentElement).not.toHaveClass('torch-tracking');
});
