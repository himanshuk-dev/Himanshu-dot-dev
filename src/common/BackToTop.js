import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router';
import { scrollToPageTop } from './scrollToTop';
import './backToTop.css';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const { key } = useLocation();
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 400);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [key]);

  return (
    <>
      <div id="page-top" tabIndex={-1} className="page-top-target" />
      {visible && (
        <button className="back-to-top" type="button" onClick={scrollToPageTop}>
          <span aria-hidden="true">↑</span> Back to top
        </button>
      )}
    </>
  );
}
