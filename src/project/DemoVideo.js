import React, { useState } from 'react';
import './demoVideo.css';

export default function DemoVideo({ src, title }) {
  const [playing, setPlaying] = useState(false);
  const url = new URL(src);
  const id = url.pathname.split('/').pop();
  const watch = `https://www.youtube.com/watch?v=${id}`;
  return <div className="demo-video">
    <div className="demo-video-frame">
      {playing ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1`} title={title} width="560" height="315" referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen /> :
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play project demo: ${title}`}><span aria-hidden="true">▶</span><span>Play project demo</span></button>}
    </div>
    <a href={watch} target="_blank" rel="noopener noreferrer">Watch demo on YouTube ↗</a>
  </div>;
}
