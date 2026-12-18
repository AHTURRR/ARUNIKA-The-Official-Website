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
        <p className="eyebrow-wide">MEDIA GALLERY</p>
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
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="media-grid">
        {visibleItems.map((item) => (
          <figure
            key={item.src}
            className="media-card"
            onClick={() => onOpenLightbox(item)}
          >
            <img src={item.src} alt={item.title} className="pixel-art" loading="lazy" />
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
