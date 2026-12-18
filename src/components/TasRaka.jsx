import React, { useEffect, useState } from 'react';

// Replika panel "TAS RAKA" dari game: A/D pilih, E pakai, I/Esc tutup.
export default function TasRaka({ items, onClose, onAction }) {
  const [index, setIndex] = useState(0);
  const [message, setMessage] = useState('');
  const item = items[index];

  function select(i) {
    setIndex((i + items.length) % items.length);
    setMessage('');
  }

  function use() {
    setMessage(item.use);
    if (item.action) setTimeout(() => onAction(item.action), 450);
  }

  useEffect(() => {
    function onKey(e) {
      const k = e.key.toLowerCase();
      if (k === 'a' || k === 'arrowleft') select(index - 1);
      else if (k === 'd' || k === 'arrowright') select(index + 1);
      else if (k === 'w' || k === 'arrowup') select(index - 4);
      else if (k === 's' || k === 'arrowdown') select(index + 4);
      else if (k === 'e' || k === 'enter') use();
      else if (k === 'i' || k === 'tab' || k === 'escape') onClose();
      else return;
      e.preventDefault();
      e.stopPropagation();
    }
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  });

  return (
    <div
      className="modal-backdrop tas-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Tas Raka"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="tas-panel game-panel">
        <div className="tas-head">
          <span className="tas-title">TAS RAKA</span>
          <span className="tas-money">Rp500.000</span>
        </div>

        <div className="tas-body">
          <div className="tas-grid" role="listbox" aria-label="Isi tas">
            {items.map((it, i) => (
              <button
                key={it.id}
                type="button"
                role="option"
                aria-selected={i === index}
                className={`tas-slot ${i === index ? 'is-active' : ''}`}
                onClick={() => select(i)}
                onDoubleClick={use}
                title={it.name}
              >
                <span aria-hidden="true">{it.icon}</span>
              </button>
            ))}
          </div>

          <div className="tas-detail">
            <h3>{item.name}</h3>
            <p key={item.id + message}>{message || item.text}</p>
            <button type="button" className="btn-pill-primary tas-use" onClick={use}>
              <kbd>E</kbd> Pakai
            </button>
          </div>
        </div>

        <div className="tas-foot">
          <span>A/D pilih</span>
          <span>E pakai</span>
          <button type="button" onClick={onClose}>
            I/Esc tutup
          </button>
        </div>
      </div>
    </div>
  );
}
