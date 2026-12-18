import React from 'react';

const TIME_OPTIONS = [
  { id: 'siang', label: 'Siang', title: 'Suasana Siang (10:15)' },
  { id: 'sore', label: 'Sore', title: 'Suasana Sore (17:15)' },
  { id: 'malam', label: 'Malam', title: 'Suasana Malam (21:30)' }
];

export default function Navbar({ timeMode, onChangeTime, reducedMotion, onToggleMotion }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#hero" className="brand">
          <span className="brand-badge-icon" aria-hidden="true" />
          <span className="brand-name">ARUNIKA</span>
        </a>

        <nav className="nav-links" aria-label="Navigasi utama">
          <a href="#tentang">Tentang</a>
          <a href="#dunia">Dunia</a>
          <a href="#karakter">Karakter</a>
          <a href="#gameplay">Gameplay</a>
          <a href="#cuplikan-cerita">Cuplikan</a>
          <a href="#media">Media</a>
          <a href="#jurnal">Jurnal</a>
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
              >
                {opt.label}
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
