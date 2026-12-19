import React, { useEffect, useRef, useState } from 'react';
import PixelParticles from './PixelParticles.jsx';
import useTypewriter from '../hooks/useTypewriter.js';
import { NPC_DIALOG } from '../data/gameUi.js';

export default function Hero({
  timeMode,
  timeConfig,
  reducedMotion,
  isPlaying,
  isMuted,
  volume,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
  onOpenBag
}) {
  const heroRef = useRef(null);
  const lines = NPC_DIALOG[timeMode] || NPC_DIALOG.siang;
  const [lineIdx, setLineIdx] = useState(0);
  const { shown, done } = useTypewriter(lines[lineIdx % lines.length], {
    speed: 45,
    instant: reducedMotion
  });

  useEffect(() => setLineIdx(0), [timeMode]);

  useEffect(() => {
    if (!done) return undefined;
    const t = setTimeout(() => setLineIdx((i) => i + 1), 2800);
    return () => clearTimeout(t);
  }, [done]);

  function handlePointerMove(e) {
    if (reducedMotion || !heroRef.current) return;
    const r = heroRef.current.getBoundingClientRect();
    heroRef.current.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    heroRef.current.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  }

  function resetParallax() {
    heroRef.current?.style.setProperty('--px', 0);
    heroRef.current?.style.setProperty('--py', 0);
  }

  return (
    <section
      id="hero"
      className="hero"
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetParallax}
    >
      <div className="hero-art-layer" aria-hidden="true">
        <img key={timeConfig.heroImg} src={timeConfig.heroImg} alt="" className="pixel-art hero-img" />
        <div className="hero-fade" />
      </div>

      {!reducedMotion && <PixelParticles mode={timeMode} />}

      {/* HUD seperti di dalam game */}
      <div className="hud hud-left game-panel" aria-label="Status Raka">
        <span className="hud-avatar" aria-hidden="true" />
        <span className="hud-text">
          <strong>
            RAKA <span>{timeConfig.clock}</span>
          </strong>
          <small>Arunika</small>
        </span>
      </div>

      <button type="button" className="hud hud-right game-panel" onClick={onOpenBag}>
        <span className="hud-money">Rp500.000</span>
        <span className="hud-key">I: Tas</span>
      </button>

      <div className="speech-bubble" aria-live="polite">
        {shown}
        {!done && <span className="caret caret-dark" />}
      </div>

      <div className="hero-content">
        <div className="hero-status-row">
          <span className="status-pill status-proto">Metriks Studio × Nezzy Garage • Godot 4.8</span>
          <span className="clock-text">Kartu Raka {timeConfig.clock} WIB</span>
        </div>

        <h1 className="hero-title">
          <span className="hero-kicker">Langit yang Terlupakan</span>
          <span className="hero-brand-row">
            <img
              src="/assets/images/icon_arunika.png"
              alt=""
              aria-hidden="true"
              className="hero-emblem-img pixel-art"
              width="68"
              height="68"
            />
            <span className="hero-logo" data-text="ARUNIKA">
              ARUNIKA
            </span>
          </span>
        </h1>

        <div className="hero-desc game-panel">
          <span className="dialog-name">Narator</span>
          <p>
            <em>&ldquo;Some stories are never truly forgotten.&rdquo;</em> —{' '}
            <strong>Interactive Narrative Companion</strong> untuk{' '}
            <em>The Forgotten Sky</em>, petualangan naratif 2D pixel art bernuansa misteri, realisme
            magis, dan psikologis di kota pesisir Arunika.
          </p>
        </div>

        <div className="hero-actions">
          <a href="#dunia" className="btn-pill-primary">
            ▶ Jelajahi Dunia
          </a>
          <a href="#cuplikan-cerita" className="btn-pill-secondary">
            Coba Cuplikan Cerita
          </a>
        </div>

        <div
          className="ambient-audio-bar game-panel"
          role="region"
          aria-label="Kontrol audio suasana Sore di Arunika"
        >
          <button type="button" className="reel-btn" aria-pressed={isPlaying} onClick={onTogglePlay}>
            <span className={`reel-circle ${isPlaying ? 'is-spinning' : ''}`} aria-hidden="true">
              {isPlaying ? '❚❚' : '▶'}
            </span>
            <span className="reel-label">
              <small>BGM</small>
              Sore di Arunika
            </span>
          </button>

          {isPlaying && (
            <span className="eq-bars" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          )}

          <div className="audio-subcontrols">
            <button
              type="button"
              className="mini-btn"
              aria-pressed={isMuted}
              onClick={onToggleMute}
              title="Bisukan suara"
            >
              {isMuted ? '🔇' : '🔊'}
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

      <a href="#dunia" className="interact-prompt hero-prompt">
        <kbd>E</kbd> – Jelajahi Arunika
      </a>

      <div className="hero-ground" aria-hidden="true" />
    </section>
  );
}
