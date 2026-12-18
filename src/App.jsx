import React, { useEffect, useRef, useState } from 'react';
import { ARUNIKA_DATA } from './data/arunikaData.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import WorldExplorer from './components/WorldExplorer.jsx';
import CharacterArchive from './components/CharacterArchive.jsx';
import RakaPhone from './components/RakaPhone.jsx';
import StoryPreview from './components/StoryPreview.jsx';
import MediaGallery from './components/MediaGallery.jsx';
import DevJournal from './components/DevJournal.jsx';

export default function App() {
  const [timeMode, setTimeMode] = useState('siang');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [spoilerOpen, setSpoilerOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);

  // Audio state (no autoplay — PRD 8.10)
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.7);

  const timeConfig = ARUNIKA_DATA.timeModes[timeMode] || ARUNIKA_DATA.timeModes.siang;

  useEffect(() => {
    document.documentElement.setAttribute('data-time', timeMode);
  }, [timeMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-reduced-motion', String(reducedMotion));
  }, [reducedMotion]);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape' && lightboxItem) {
        setLightboxItem(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  async function handleTogglePlay() {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        audio.volume = volume;
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }

  function handleToggleMute() {
    const audio = audioRef.current;
    if (!audio) return;
    const next = !isMuted;
    audio.muted = next;
    setIsMuted(next);
  }

  function handleVolumeChange(nextVol) {
    const audio = audioRef.current;
    setVolume(nextVol);
    if (audio) {
      audio.volume = nextVol;
      if (nextVol === 0) {
        audio.muted = true;
        setIsMuted(true);
      } else if (audio.muted) {
        audio.muted = false;
        setIsMuted(false);
      }
    }
  }

  return (
    <>
      <div className="ambient-backdrop" aria-hidden="true">
        <img src={timeConfig.heroImg} alt="" className="pixel-art" />
      </div>

      <audio ref={audioRef} loop preload="none">
        <source src="/assets/audio/sore-di-arunika.wav" type="audio/wav" />
      </audio>

      <div className="page-frame">
        <Navbar
          timeMode={timeMode}
          onChangeTime={setTimeMode}
          reducedMotion={reducedMotion}
          onToggleMotion={() => setReducedMotion((v) => !v)}
        />

        <main>
          <Hero
            timeConfig={timeConfig}
            isPlaying={isPlaying}
            isMuted={isMuted}
            volume={volume}
            onTogglePlay={handleTogglePlay}
            onToggleMute={handleToggleMute}
            onVolumeChange={handleVolumeChange}
          />

          {/* About the Game & Story (PRD 8.2 & 8.3) */}
          <section id="tentang" className="section-pad">
            <div className="two-col-editorial">
              <div className="story-collage">
                <figure
                  className="collage-main"
                  onClick={() =>
                    setLightboxItem({
                      src: '/assets/images/pembuka.png',
                      caption: 'Adegan pembuka: Raka Aditya tertidur di dalam kereta menuju Arunika.',
                      credit: 'Pixel art original ARUNIKA (Aseprite)'
                    })
                  }
                >
                  <img src="/assets/images/pembuka.png" alt="Raka tertidur di dalam kereta" className="pixel-art" loading="lazy" />
                </figure>
                <figure
                  className="collage-inset"
                  onClick={() =>
                    setLightboxItem({
                      src: '/assets/images/mimpi.png',
                      caption: 'Mimpi tentang langit yang aneh dan sebuah rumah di atas bukit.',
                      credit: 'Pixel art original ARUNIKA (Aseprite)'
                    })
                  }
                >
                  <img src="/assets/images/mimpi.png" alt="Mimpi tentang rumah di atas bukit" className="pixel-art" loading="lazy" />
                </figure>
              </div>

              <div>
                <p className="eyebrow-wide">TENTANG GAME &amp; PREMIS CERITA</p>
                <h2 className="pixel-heading">
                  Pulang ke Kota<br />Pesisir Arunika
                </h2>
                <p className="body-muted">
                  Dalam perjalanan pulang kampung naik kereta, <strong>Raka Aditya</strong> tertidur
                  dan mengalami mimpi aneh tentang langit serta sebuah rumah di atas bukit. Ia
                  terbangun di <strong>Stasiun Arunika</strong>—kota pesisir yang hangat, ramai, dan
                  dipenuhi percakapan campur bahasa Indonesia–Jawa Pekalongan.
                </p>
                <p className="body-muted">
                  Website ini disusun untuk memperkaya pengalaman mengenal dunia game, bukan
                  menggantikan game itu sendiri. Kelanjutan cerita setelah prototipe saat ini belum
                  ditulis dan tidak dispekulasikan di sini.
                </p>

                <div className="spoiler-box">
                  <div className="spoiler-head">
                    <span className="status-pill status-verified">Ringkasan Adegan 3 (Spoiler Ringan)</span>
                    <button
                      type="button"
                      className="mini-btn"
                      aria-expanded={spoilerOpen}
                      onClick={() => setSpoilerOpen((v) => !v)}
                    >
                      {spoilerOpen ? 'Sembunyikan' : 'Tampilkan'}
                    </button>
                  </div>
                  {spoilerOpen && (
                    <p className="spoiler-text">
                      Pada pagi hari setelah bermalam di Desa Pendek, Raka mengantar Adik hingga
                      gerbang <strong>SDN 1 Arunika</strong>, lalu melewati{' '}
                      <strong>Gang Kenanga</strong>. Di sana ia menolong seorang mahasiswi yang
                      jalannya dihalangi lima pemuda—dan menyadari ia adalah <strong>Fillya</strong>,
                      teman sekelasnya waktu SMA.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <dl className="spec-grid" aria-label="Informasi teknis game ARUNIKA">
              <div className="spec-card">
                <dt>Judul Game</dt>
                <dd>
                  {ARUNIKA_DATA.game.title} <span>({ARUNIKA_DATA.game.subtitle})</span>
                </dd>
              </div>
              <div className="spec-card">
                <dt>Genre</dt>
                <dd>{ARUNIKA_DATA.game.genre}</dd>
              </div>
              <div className="spec-card">
                <dt>Gaya Visual &amp; Nuansa</dt>
                <dd>
                  {ARUNIKA_DATA.game.visualStyle} • {ARUNIKA_DATA.game.atmosphere}
                </dd>
              </div>
              <div className="spec-card">
                <dt>Engine &amp; Platform</dt>
                <dd>
                  {ARUNIKA_DATA.game.engine} • {ARUNIKA_DATA.game.platform}
                </dd>
              </div>
              <div className="spec-card">
                <dt>Status Pengembangan</dt>
                <dd>
                  <strong>{ARUNIKA_DATA.game.developmentStatus}</strong>
                </dd>
              </div>
            </dl>
          </section>

          <WorldExplorer
            locations={ARUNIKA_DATA.locations}
            onOpenLightbox={setLightboxItem}
          />

          <CharacterArchive characters={ARUNIKA_DATA.characters} />

          {/* Gameplay & Dynamic HP Raka (PRD 8.6) */}
          <section id="gameplay" className="section-pad section-soft">
            <div className="section-header-center">
              <p className="eyebrow-wide">GAMEPLAY &amp; MEKANIK</p>
              <h2 className="pixel-heading">Cara Bermain di Arunika</h2>
              <p className="body-muted">
                Mekanik eksplorasi, interaksi lokal, tas bawaan, ponsel Raka, dan siklus
                siang–malam berdasarkan dokumentasi build prototipe.
              </p>
            </div>

            <div className="mechanics-grid">
              {ARUNIKA_DATA.gameplayMechanics.map((m) => (
                <article key={m.title} className="mech-card">
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                </article>
              ))}
            </div>

            <div id="hp-raka" className="hp-section-grid">
              <div className="controls-card">
                <div className="card-top-row">
                  <p className="eyebrow-wide">KONTROL PROTOTIPE</p>
                  <span className="status-pill status-verified">Verified / In Prototype</span>
                </div>
                <h3 className="pixel-heading-sm">Daftar Tombol Keyboard</h3>
                <ul className="controls-table">
                  {ARUNIKA_DATA.controls.map((c) => (
                    <li key={c.action}>
                      <span>{c.action}</span>
                      <span className="key-group">
                        {c.keys.map((k, idx) => (
                          <React.Fragment key={k}>
                            {idx > 0 && ' / '}
                            <kbd>{k}</kbd>
                          </React.Fragment>
                        ))}
                        {c.extra && (
                          <small style={{ color: 'var(--text-muted)' }}>({c.extra})</small>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="tiny-note">
                  Catatan PRD: kontrol perlu diperiksa ulang terhadap build rilis terbaru sebelum
                  publikasi penuh.
                </p>
              </div>

              <RakaPhone
                clock={timeConfig.clock}
                contacts={ARUNIKA_DATA.hpContacts}
                bagItems={ARUNIKA_DATA.bagItems}
                controls={ARUNIKA_DATA.controls}
              />
            </div>
          </section>

          <StoryPreview nodes={ARUNIKA_DATA.storyPreviewNodes} />

          <MediaGallery media={ARUNIKA_DATA.media} onOpenLightbox={setLightboxItem} />

          <DevJournal entries={ARUNIKA_DATA.journal} />

          <section className="quote-banner">
            <div className="quote-art" aria-hidden="true">
              <img src="/assets/images/stasiun.png" alt="" className="pixel-art" loading="lazy" />
              <div className="quote-fade" />
            </div>
            <blockquote className="quote-text">
              <span className="quote-mark" aria-hidden="true">“</span>
              Cerita kecil di kota pesisir,<br />
              tentang ingatan yang pulang.
            </blockquote>
          </section>

          <section id="unduh" className="proto-strip">
            <div className="proto-left">
              <span className="status-pill status-proto">Prototype / In Development</span>
              <h2 className="pixel-heading-sm">Status Ketersediaan &amp; Cara Mencoba</h2>
              <p>
                Build unduhan publik belum dirilis karena game masih dalam tahap prototipe. Untuk
                mencoba versi pengembangan saat ini di <strong>Windows</strong>, pasang{' '}
                <strong>Godot 4.8</strong>, klon repositori proyek, lalu tekan <kbd>F5</kbd> di
                Godot Editor (atau jalankan <code>.\tests\run_tests.ps1</code> untuk tes perilaku).
              </p>
            </div>
            <div className="proto-right">
              <div className="proto-btn-row">
                <a
                  href={ARUNIKA_DATA.game.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-primary"
                >
                  Repositori GitHub ↗
                </a>
                <a
                  href={ARUNIKA_DATA.game.issuesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pill-secondary"
                >
                  Masukan &amp; Bug ↗
                </a>
              </div>
              <p className="footer-credits">
                Cerita, karakter, lokasi, pixel art (Aseprite), dan musik &ldquo;Sore di
                Arunika&rdquo; dibuat khusus untuk proyek ARUNIKA. Atribusi suara kereta (Wikimedia
                Commons): PascalHD (CC BY 4.0) &amp; Bert76 (CC0). Plugin pihak ketiga:{' '}
                <code>addons/godot_ai/</code>.
              </p>
            </div>
          </section>
        </main>
      </div>

      {lightboxItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau gambar"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Tutup pratinjau"
            onClick={() => setLightboxItem(null)}
          >
            &times;
          </button>
          <img src={lightboxItem.src} alt={lightboxItem.caption || 'Cuplikan ARUNIKA'} className="pixel-art" />
          <p>{lightboxItem.caption}</p>
          <small className="lightbox-credit">
            {lightboxItem.credit || 'Pixel art original ARUNIKA (Aseprite)'}
          </small>
        </div>
      )}
    </>
  );
}
