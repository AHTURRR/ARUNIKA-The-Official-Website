import React, { useState } from 'react';

export default function StoryPreview({ nodes }) {
  const [currentKey, setCurrentKey] = useState('start');
  const [stepCount, setStepCount] = useState(1);

  const node = nodes[currentKey] || nodes.start;

  function choose(nextKey) {
    setCurrentKey(nextKey);
    setStepCount((s) => (nextKey === 'start' ? 1 : s + 1));
  }

  return (
    <section id="cuplikan-cerita" className="section-pad">
      <div className="section-header-center">
        <div style={{ marginBottom: '0.6rem' }}>
          <span className="status-pill status-exp">Experimental Website Feature • PRD 8.9</span>
        </div>
        <p className="eyebrow-wide">INTERACTIVE STORY PREVIEW</p>
        <h2 className="pixel-heading">Rasakan Pembuka Perjalanan Raka</h2>
        <p className="body-muted">
          Cuplikan narasi interaktif ringan berbasis adegan awal yang sudah terdokumentasi di
          prototipe. Pilih langkah Raka di bawah ini.
        </p>
      </div>

      <div className="story-preview-card">
        <div className="story-preview-media">
          <img src={node.image} alt={node.sceneLabel} className="pixel-art" />
          <span className="preview-scene-badge">
            Langkah {stepCount} • {node.sceneLabel}
          </span>
        </div>

        <div className="story-preview-body">
          <p className="story-preview-text">{node.text}</p>
          <div className="story-choices">
            {node.choices.map((ch) => (
              <button
                key={ch.label}
                type="button"
                className="choice-btn"
                onClick={() => choose(ch.next)}
              >
                → {ch.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
