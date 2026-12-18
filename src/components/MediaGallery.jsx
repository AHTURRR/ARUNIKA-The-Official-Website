import React, { useState } from 'react';

const FILTERS = [
  { id: 'all', label: 'Semua' },
  { id: 'gameplay', label: 'Gameplay' },
  { id: 'lingkungan', label: 'Lingkungan' },
  { id: 'scene3', label: 'Adegan 3' }
];

export default function MediaGallery({ media, onOpenLightbox }) {
  const [filter, setFilter] = useState('all');
  const visibleItems = filter === 'all' ? media : media.filter((m) => m.category === filter);

  return (
    <section id="media" className="section-pad section-soft">
      <div className="section-header-center">
        <p className="eyebrow-wide">AREA 06 • MEDIA GALLERY</p>
        <h2 className="pixel-heading">Cuplikan Visual &amp; Lingkungan</h2>
        <p className="body-muted">
          Tangkapan layar resmi dari repositori ARUNIKA. Klik gambar untuk melihat ukuran penuh
          beserta catatan kreditnya.
        </p>
      </div>

      <div className="filter-bar" role="group" aria-label="Filter kategori galeri">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`filter-pill ${filter === f.id ? 'is-active' : ''}`}
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="media-grid" key={filter}>
        {visibleItems.map((item, i) => (
          <figure
            key={item.src}
            className="media-card"
            style={{ animationDelay: `${i * 60}ms` }}
            role="button"
            tabIndex={0}
            onClick={() => onOpenLightbox(item)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenLightbox(item);
              }
            }}
          >
            <div className="media-thumb">
              <img src={item.src} alt={item.title} className="pixel-art" loading="lazy" />
              <span className="interact-prompt media-prompt">
                <kbd>E</kbd> – Lihat
              </span>
            </div>
            <figcaption>
              <span>{item.title}</span>
              <span className="media-tag">{item.categoryLabel}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
