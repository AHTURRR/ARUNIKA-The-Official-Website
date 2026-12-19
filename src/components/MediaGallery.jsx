import React, { useState } from 'react';

const FILTERS = [
  { id: 'all', label: 'Semua' },
  { id: 'kota', label: 'Kota & Desa' },
  { id: 'alam', label: 'Alam & Misteri' },
  { id: 'aksi', label: 'Pertarungan' },
  { id: 'gameplay', label: 'Gameplay' }
];

const OFFICIAL_POSTER = {
  title: 'Poster Resmi — ARUNIKA: The Forgotten Sky',
  category: 'poster',
  categoryLabel: 'Poster Resmi',
  src: '/assets/images/poster_arunika.png',
  caption: '“Kalau sudah jauh, jangan lupa jalan pulang, ya.” — Key art resmi vertikal (1200×1800) ARUNIKA: Langit yang Terlupakan.',
  credit: 'Official Key Art Poster • ARUNIKA'
};

export default function MediaGallery({ media, onOpenLightbox }) {
  const [filter, setFilter] = useState('all');
  const visibleItems = filter === 'all' ? media : media.filter((m) => m.category === filter);

  return (
    <section id="media" className="section-pad section-soft">
      <div className="section-header-center">
        <p className="eyebrow-wide">AREA 06 • MEDIA GALLERY</p>
        <h2 className="pixel-heading">Poster Resmi &amp; Cuplikan Visual</h2>
        <p className="body-muted">
          Poster resmi dan tangkapan layar dari pengembangan game ARUNIKA. Klik gambar untuk melihat
          ukuran penuh beserta catatan kreditnya.
        </p>
      </div>

      <div className="poster-showcase game-panel">
        <figure
          className="poster-frame"
          role="button"
          tabIndex={0}
          onClick={() => onOpenLightbox(OFFICIAL_POSTER)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenLightbox(OFFICIAL_POSTER);
            }
          }}
        >
          <img
            src="/assets/images/poster_arunika.jpg"
            alt="Poster Resmi ARUNIKA: The Forgotten Sky"
            className="pixel-art poster-img"
            loading="lazy"
          />
          <span className="interact-prompt media-prompt">
            <kbd>E</kbd> – Perbesar Poster
          </span>
        </figure>
        <div className="poster-info">
          <span className="media-tag">Official Key Art • 1200×1800</span>
          <h3 className="pixel-heading">ARUNIKA: The Forgotten Sky</h3>
          <p className="poster-quote">“Kalau sudah jauh, jangan lupa jalan pulang, ya.”</p>
          <p className="body-muted">
            Poster resmi bergaya siluet senja pesisir yang menampilkan Raka, kereta Stasiun Arunika,
            rumah di atas bukit, dan langit senja yang menjadi inti kisah <em>Langit yang Terlupakan</em>.
          </p>
          <div className="poster-actions">
            <button
              type="button"
              className="btn-pill-primary"
              onClick={() => onOpenLightbox(OFFICIAL_POSTER)}
            >
              🔍 Lihat Ukuran Penuh
            </button>
            <a
              href="/assets/images/poster_arunika.png"
              download="ARUNIKA_Official_Poster.png"
              className="btn-pill-secondary"
            >
              ⬇ Unduh Poster (PNG)
            </a>
          </div>
        </div>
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
