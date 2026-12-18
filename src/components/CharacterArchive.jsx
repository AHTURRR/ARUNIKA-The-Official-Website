import React, { useState } from 'react';

export default function CharacterArchive({ characters }) {
  const [revealed, setRevealed] = useState({});

  function toggleReveal(name) {
    setRevealed((prev) => ({ ...prev, [name]: !prev[name] }));
  }

  return (
    <section id="karakter" className="section-pad">
      <div className="section-header-center">
        <p className="eyebrow-wide">AREA 03 • CHARACTER ARCHIVE</p>
        <h2 className="pixel-heading">Tokoh Terverifikasi</h2>
        <p className="body-muted">
          Arsip tokoh yang nama, peran, dan hubungannya telah terkonfirmasi dari dokumentasi resmi
          prototipe game.
        </p>
      </div>

      <div className="character-grid">
        {characters.map((ch, i) => {
          const isSpoiler = ch.spoilerLevel === 'mild';
          const isOpen = !!revealed[ch.name];

          return (
            <article key={ch.name} className="char-card game-panel">
              <div className="char-portrait">
                <img src={ch.portrait} alt={ch.name} className="pixel-art" loading="lazy" />
                <span className="char-index">No.{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="char-body">
                <span className="status-pill status-verified" style={{ alignSelf: 'flex-start' }}>
                  {ch.verificationStatus}
                </span>
                <h3>{ch.name}</h3>
                <span className="char-role">{ch.role}</span>
                <p className={`char-bio ${isSpoiler && !isOpen ? 'is-blurred' : ''}`}>
                  {ch.shortBio}
                </p>
                {isSpoiler && (
                  <button
                    type="button"
                    className="mini-btn"
                    style={{ alignSelf: 'flex-start' }}
                    onClick={() => toggleReveal(ch.name)}
                  >
                    {isOpen ? '🙈 Sembunyikan Spoiler' : '👁 Buka Spoiler Ringan'}
                  </button>
                )}
                <div className="char-meta">
                  <strong>Lokasi:</strong> {ch.locations.join(', ')}
                  <br />
                  <strong>Relasi:</strong> {ch.relationships.join(' • ')}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
