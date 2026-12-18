import React, { useState } from 'react';

export default function DevJournal({ entries }) {
  const [selected, setSelected] = useState(null);

  return (
    <section id="jurnal" className="section-pad">
      <div className="section-header-center">
        <p className="eyebrow-wide">AREA 07 • DEVELOPMENT JOURNAL</p>
        <h2 className="pixel-heading">Catatan Pengembangan</h2>
        <p className="body-muted">
          Dokumentasi progres berdasarkan milestone dan catatan teknis di repositori proyek.
        </p>
      </div>

      <div className="journal-grid">
        {entries.map((entry) => (
          <article key={entry.slug} className="journal-card game-panel">
            <div className="journal-meta">
              <span>{entry.category}</span>
              <span className="status-pill status-verified">{entry.date}</span>
            </div>
            <h3>{entry.title}</h3>
            <p>{entry.summary}</p>
            <button
              type="button"
              className="journal-read-btn"
              onClick={() => setSelected(entry)}
            >
              ▶ Baca catatan
            </button>
          </article>
        ))}
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="jmodal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="modal-card game-panel">
            <button
              type="button"
              className="modal-close"
              aria-label="Tutup catatan"
              onClick={() => setSelected(null)}
            >
              &times;
            </button>
            <p className="eyebrow-wide">
              {selected.category} • {selected.date} • {selected.status}
            </p>
            <h3 id="jmodal-title" className="pixel-heading-sm">
              {selected.title}
            </h3>
            <p className="body-muted">{selected.details}</p>
          </div>
        </div>
      )}
    </section>
  );
}
