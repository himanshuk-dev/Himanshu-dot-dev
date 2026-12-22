import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './torch.css';

// One animation frame per pointer update; no React renders or idle animation loop.
export default function TorchCursor() {
  const [available, setAvailable] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const light = useRef(null);
  useEffect(() => {
    const pointer = window.matchMedia?.('(hover: hover) and (pointer: fine)');
    const motion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const sync = () => setAvailable(Boolean(pointer?.matches && !motion?.matches));
    sync();
    pointer?.addEventListener?.('change', sync);
    motion?.addEventListener?.('change', sync);
    return () => { pointer?.removeEventListener?.('change', sync); motion?.removeEventListener?.('change', sync); };
  }, []);
  useEffect(() => {
    if (!available || !enabled) return;
    const root = document.documentElement;
    let frame = 0;
    let point = null;
    const hide = () => {
      point = null;
      cancelAnimationFrame(frame);
      frame = 0;
      root.classList.remove('torch-tracking');
      light.current?.classList.remove('is-visible');
      document.querySelectorAll('[data-torch-portrait]').forEach(portrait => portrait.classList.remove('is-lit'));
    };
    const paint = () => {
      frame = 0;
      if (!point || !light.current) return;
      const { x, y, target } = point;
      light.current.style.setProperty('--torch-x', `${x}px`);
      light.current.style.setProperty('--torch-y', `${y}px`);
      light.current.classList.add('is-visible');
      light.current.classList.toggle('is-interactive', Boolean(target?.closest?.('a,button,summary,input,textarea,select')));
      root.classList.add('torch-tracking');
      document.querySelectorAll('[data-torch-portrait]').forEach(portrait => {
        const rect = portrait.getBoundingClientRect();
        portrait.style.setProperty('--portrait-x', `${x - rect.left}px`);
        portrait.style.setProperty('--portrait-y', `${y - rect.top}px`);
        portrait.classList.add('is-lit');
      });
    };
    const move = event => {
      if (event.pointerType && event.pointerType !== 'mouse') { hide(); return; }
      point = { x: event.clientX, y: event.clientY, target: event.target };
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const scroll = () => { if (point && !frame) frame = requestAnimationFrame(paint); };
    const key = event => { if (event.key === 'Tab' || event.key === 'Escape') hide(); };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('keydown', key);
    return () => {
      hide();
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide);
      window.removeEventListener('scroll', scroll);
      window.removeEventListener('keydown', key);
    };
  }, [available, enabled]);
  if (!available) return null;
  return createPortal(<>
    {enabled && <div ref={light} className="torch-light" aria-hidden="true"><div className="torch-falloff"/><div className="torch-beam"/><div className="torch-cursor"/></div>}
    <button className="torch-control" type="button" aria-pressed={enabled} onClick={() => setEnabled(value => !value)}><span aria-hidden="true">◉</span> Torch {enabled ? 'on' : 'off'}</button>
  </>, document.body);
}
