import React, { useState } from 'react';

export default function WorldExplorer({ locations, onOpenLightbox }) {
  const [activeSlug, setActiveSlug] = useState(locations[0].slug);
  const activeLoc = locations.find((l) => l.slug === activeSlug) || locations[0];

  return (
    <section id="dunia" className="section-pad section-soft">
      <div className="section-header-center">
        <p className="eyebrow-wide">THE WORLD • INTERACTIVE WORLD EXPLORER</p>
        <h2 className="pixel-heading">Jelajahi Lokasi Arunika</h2>
        <p className="body-muted">
          Pilih lokasi di jalur perjalanan Raka untuk membaca deskripsi terverifikasi, tokoh terkait,
          dan aktivitas yang sudah tersedia di prototipe.
        </p>
      </div>

      <div className="world-route" role="tablist" aria-label="Pilih lokasi di dunia Arunika">
        {locations.map((loc, idx) => (
          <button
            key={loc.slug}
            type="button"
            role="tab"
            aria-selected={activeSlug === loc.slug}
            className={`world-node-btn ${activeSlug === loc.slug ? 'is-active' : ''}`}
            onClick={() => setActiveSlug(loc.slug)}
          >
            0{idx + 1}. {loc.name}
          </button>
        ))}
      </div>

      <div className="world-detail-card" role="tabpanel" aria-live="polite">
        <div
          className="world-detail-media"
          role="button"
          tabIndex={0}
          aria-label={`Perbesar gambar ${activeLoc.name}`}
          onClick={() =>
            onOpenLightbox({
              src: activeLoc.image,
              caption: `${activeLoc.name} — ${activeLoc.shortDescription}`,
              credit: 'Pixel art original ARUNIKA (Aseprite)'
            })
          }
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenLightbox({
                src: activeLoc.image,
                caption: `${activeLoc.name} — ${activeLoc.shortDescription}`,
                credit: 'Pixel art original ARUNIKA (Aseprite)'
              });
            }
          }}
        >
          <img src={activeLoc.image} alt={activeLoc.imageAlt} className="pixel-art" />
        </div>

        <div className="world-detail-body">
          <div className="card-top-row">
            <span className="status-pill status-verified">{activeLoc.status}</span>
            {activeLoc.spoilerLevel === 'mild' && (
              <span className="status-pill status-exp">Spoiler Ringan • Adegan 3</span>
            )}
          </div>
          <h3>{activeLoc.name}</h3>
          <p className="body-muted">{activeLoc.fullDescription}</p>
          <p className="eyebrow-wide" style={{ marginBottom: '0.35rem' }}>
            AKTIVITAS TERDOKUMENTASI
          </p>
          <ul>
            {activeLoc.activities.map((act) => (
              <li key={act}>{act}</li>
            ))}
          </ul>
          <p className="eyebrow-wide" style={{ marginBottom: '0.4rem' }}>
            TOKOH TERKAIT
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
