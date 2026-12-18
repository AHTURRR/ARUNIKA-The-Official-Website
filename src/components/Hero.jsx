import React from 'react';

export default function Hero({
  timeConfig,
  isPlaying,
  isMuted,
  volume,
  onTogglePlay,
  onToggleMute,
  onVolumeChange
}) {
  return (
    <section id="hero" className="hero">
      <div className="hero-art-layer" aria-hidden="true">
        <img src={timeConfig.heroImg} alt={timeConfig.heroAlt} className="pixel-art" />
        <div className="hero-fade" />
      </div>

      <div className="hero-content">
        <div className="hero-status-row">
          <span className="status-pill status-proto">Prototype • Godot 4.8 • Windows</span>
          <span className="clock-text">Kartu Raka {timeConfig.clock} WIB</span>
        </div>

        <h1 className="hero-title">
          Langit yang<br />
          Terlupakan<br />
          <span className="accent-word">Arunika</span>
        </h1>

        <p className="hero-desc">
          <strong>Interactive Narrative Companion</strong> untuk{' '}
          <em>Langit yang Terlupakan (The Forgotten Sky)</em>—game petualangan naratif 2D pixel art
          bernuansa misteri, realisme magis, dan psikologis di kota pesisir Arunika.
        </p>

        <div className="hero-actions">
          <a href="#dunia" className="btn-pill-primary">Jelajahi Dunia →</a>
          <a href="#cuplikan-cerita" className="btn-pill-secondary">Coba Cuplikan Cerita</a>
        </div>

        <div className="ambient-audio-bar" role="region" aria-label="Kontrol audio suasana Sore di Arunika">
          <button type="button" className="reel-btn" aria-pressed={isPlaying} onClick={onTogglePlay}>
            <span className="reel-circle" aria-hidden="true">
              <span>{isPlaying ? '❚❚' : '▶'}</span>
            </span>
            <span>{isPlaying ? 'Jeda "Sore di Arunika"' : 'Putar "Sore di Arunika"'}</span>
          </button>

          <div className="audio-subcontrols">
            <button
              type="button"
              className="mini-btn"
              aria-pressed={isMuted}
              onClick={onToggleMute}
              title="Bisukan suara"
            >
              {isMuted ? 'Bisu' : 'Suara'}
            </button>
            <label className="volume-wrap" aria-label="Volume musik">
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
              />
            </label>
          </div>
        </div>
      </div>

      <svg className="hero-wave" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,40 C360,80 1080,0 1440,42 L1440,70 L0,70 Z" />
      </svg>
    </section>
  );
}
