import React, { useState } from 'react';

export default function WorldExplorer({ locations, onOpenLightbox }) {
  const [activeSlug, setActiveSlug] = useState(locations[0].slug);
  const activeLoc = locations.find((l) => l.slug === activeSlug) || locations[0];
  const activeIdx = locations.findIndex((l) => l.slug === activeLoc.slug);

  function openLightbox() {
    onOpenLightbox({
      src: activeLoc.image,
      caption: `${activeLoc.name} — ${activeLoc.shortDescription}`,
      credit: 'Pixel art original ARUNIKA (Aseprite)'
    });
  }

  return (
    <section id="dunia" className="section-pad section-soft">
      <div className="section-header-center">
        <p className="eyebrow-wide">AREA 02 • WORLD EXPLORER</p>
        <h2 className="pixel-heading">Jelajahi Lokasi Arunika</h2>
        <p className="body-muted">
          Pilih titik di peta perjalanan Raka untuk membaca deskripsi terverifikasi, tokoh terkait,
          dan aktivitas yang sudah tersedia di prototipe.
        </p>
      </div>

      <div
        className="world-route"
        role="tablist"
        aria-label="Pilih lokasi di dunia Arunika"
        style={{ '--progress': `${(activeIdx / Math.max(locations.length - 1, 1)) * 100}%` }}
      >
        <span className="route-line" aria-hidden="true" />
        {locations.map((loc, idx) => (
          <button
            key={loc.slug}
            type="button"
            role="tab"
            aria-selected={activeSlug === loc.slug}
            className={`world-node-btn ${activeSlug === loc.slug ? 'is-active' : ''} ${
              idx < activeIdx ? 'is-visited' : ''
            }`}
            onClick={() => setActiveSlug(loc.slug)}
          >
            <span className="node-pin" aria-hidden="true">
              {activeSlug === loc.slug ? '🚶' : idx + 1}
            </span>
            <span className="node-label">{loc.name}</span>
          </button>
        ))}
      </div>

      <div className="world-detail-card game-panel" role="tabpanel" aria-live="polite">
        <div
          className="world-detail-media"
          role="button"
          tabIndex={0}
          aria-label={`Perbesar gambar ${activeLoc.name}`}
          onClick={openLightbox}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openLightbox();
            }
          }}
        >
          <img
            key={activeLoc.image}
            src={activeLoc.image}
            alt={activeLoc.imageAlt}
            className="pixel-art swap-in"
          />
          <span className="interact-prompt media-prompt">
            <kbd>E</kbd> – Perbesar
          </span>
        </div>

        <div className="world-detail-body swap-in" key={activeLoc.slug}>
          <div className="card-top-row">
            <span className="status-pill status-verified">{activeLoc.status}</span>
            {activeLoc.spoilerLevel === 'mild' && (
              <span className="status-pill status-exp">Spoiler Ringan • Adegan 3</span>
            )}
          </div>
          <h3>{activeLoc.name}</h3>
          <p className="body-muted">{activeLoc.fullDescription}</p>
          <p className="eyebrow-wide" style={{ marginBottom: '0.35rem' }}>
            ★ AKTIVITAS TERDOKUMENTASI
          </p>
          <ul className="quest-list">
            {activeLoc.activities.map((act) => (
              <li key={act}>{act}</li>
            ))}
          </ul>
          <p className="eyebrow-wide" style={{ marginBottom: '0.4rem' }}>
            ★ TOKOH TERKAIT
          </p>
          <div className="world-chars">
            {activeLoc.characters.map((ch) => (
              <span key={ch}>{ch}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
