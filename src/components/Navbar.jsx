import React from 'react';

const TIME_OPTIONS = [
  { id: 'siang', icon: '☀', label: 'Siang', title: 'Suasana Siang (10:15)' },
  { id: 'sore', icon: '🌇', label: 'Sore', title: 'Suasana Sore (17:15)' },
  { id: 'malam', icon: '🌙', label: 'Malam', title: 'Suasana Malam (21:30)' }
];

const LINKS = [
  { id: 'playable-stage', label: 'Mainkan' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'dunia', label: 'Dunia' },
  { id: 'karakter', label: 'Karakter' },
  { id: 'trailer-reel', label: 'Trailer' },
  { id: 'media', label: 'Media' },
  { id: 'jurnal', label: 'Jurnal' }
];

export default function Navbar({
  timeMode,
  onChangeTime,
  reducedMotion,
  onToggleMotion,
  activeArea,
  areaLabel
}) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#hero" className="brand">
          <img
            src="/assets/images/icon_arunika.png"
            alt="Logo ARUNIKA"
            className="brand-badge-img pixel-art"
            width="32"
            height="32"
          />
          <span className="brand-stack">
            <span className="brand-name">ARUNIKA</span>
            <span className="brand-area" aria-live="polite">
              📍 {areaLabel}
            </span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Navigasi utama">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={activeArea === l.id ? 'is-active' : ''}
              aria-current={activeArea === l.id ? 'true' : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="header-controls">
          <div className="time-switcher" role="group" aria-label="Pilih waktu di Arunika">
            {TIME_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`time-btn ${timeMode === opt.id ? 'is-active' : ''}`}
                onClick={() => onChangeTime(opt.id)}
                title={opt.title}
                aria-pressed={timeMode === opt.id}
              >
                <span aria-hidden="true">{opt.icon}</span> {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="icon-pill-btn"
            aria-pressed={reducedMotion}
            onClick={onToggleMotion}
            title="Matikan atau aktifkan animasi gerak"
          >
            {reducedMotion ? 'Gerak: Mati' : 'Gerak: Aktif'}
          </button>
        </div>
      </div>
    </header>
  );
}
