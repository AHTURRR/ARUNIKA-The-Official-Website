import React, { useEffect, useRef, useState } from 'react';
import useTypewriter from '../hooks/useTypewriter.js';

export default function StoryPreview({ nodes, reducedMotion }) {
  const [currentKey, setCurrentKey] = useState('start');
  const [stepCount, setStepCount] = useState(1);
  const [cursor, setCursor] = useState(0);
  const sectionRef = useRef(null);

  const node = nodes[currentKey] || nodes.start;
  const { shown, done, skip } = useTypewriter(node.text, { speed: 22, instant: reducedMotion });

  function choose(nextKey) {
    setCurrentKey(nextKey);
    setCursor(0);
    setStepCount((s) => (nextKey === 'start' ? 1 : s + 1));
  }

  // Angka 1–3 memilih opsi saat bagian ini terlihat di layar.
  useEffect(() => {
    function onKey(e) {
      const el = sectionRef.current;
      if (!el || e.target.closest?.('input, textarea, select')) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.6 || r.bottom < window.innerHeight * 0.3) return;
      const n = Number(e.key);
      if (n >= 1 && n <= node.choices.length) {
        if (!done) skip();
        else choose(node.choices[n - 1].next);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <section id="cuplikan-cerita" className="section-pad" ref={sectionRef}>
      <div className="section-header-center">
        <div style={{ marginBottom: '0.6rem' }}>
          <span className="status-pill status-exp">Experimental Website Feature • PRD 8.9</span>
        </div>
        <p className="eyebrow-wide">AREA 05 • INTERACTIVE STORY PREVIEW</p>
        <h2 className="pixel-heading">Rasakan Pembuka Perjalanan Raka</h2>
        <p className="body-muted">
          Cuplikan narasi interaktif berbasis adegan awal prototipe. Pilih langkah Raka—klik opsi
          atau tekan <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd>.
        </p>
      </div>

      <div className="story-preview-card game-panel">
        <div className="story-preview-media">
          <img key={node.image} src={node.image} alt={node.sceneLabel} className="pixel-art swap-in" />
          <span className="preview-scene-badge">
            Langkah {stepCount} • {node.sceneLabel}
          </span>
          <div className="story-steps" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className={i < stepCount ? 'is-on' : ''} />
            ))}
          </div>
        </div>

        <div className="story-preview-body">
          <div
            className="story-dialog"
            onClick={skip}
            role="button"
            tabIndex={-1}
            aria-label="Lewati animasi teks"
          >
            <span className="dialog-name">Raka</span>
            <p className="story-preview-text" aria-live="polite">
              {shown}
              {!done && <span className="caret" />}
            </p>
            {done && <span className="dialog-next">▼</span>}
          </div>

          <div className={`story-choices ${done ? 'is-ready' : ''}`}>
            {node.choices.map((ch, i) => (
              <button
                key={ch.label}
                type="button"
                className={`choice-btn ${cursor === i ? 'is-cursor' : ''}`}
                onMouseEnter={() => setCursor(i)}
                onFocus={() => setCursor(i)}
                onClick={() => choose(ch.next)}
                disabled={!done}
              >
                <span className="choice-cursor" aria-hidden="true">
                  ▶
                </span>
                <span className="choice-num">{i + 1}</span>
                {ch.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
