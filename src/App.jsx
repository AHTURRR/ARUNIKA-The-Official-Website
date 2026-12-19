import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ARUNIKA_DATA } from './data/arunikaData.js';
import { AREAS, INTRO_LINES, INVENTORY } from './data/gameUi.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import WorldExplorer from './components/WorldExplorer.jsx';
import CharacterArchive from './components/CharacterArchive.jsx';
import RakaPhone from './components/RakaPhone.jsx';
import StoryPreview from './components/StoryPreview.jsx';
import MediaGallery from './components/MediaGallery.jsx';
import DevJournal from './components/DevJournal.jsx';
import TitleScreen from './components/TitleScreen.jsx';
import TasRaka from './components/TasRaka.jsx';
import GameStage from './components/GameStage.jsx';
import TrailerReel from './components/TrailerReel.jsx';

const TIME_ORDER = ['siang', 'sore', 'malam'];
const MECH_ICONS = ['🚶', '💬', '🎒', '📱', '🌗', '🐈'];
const INTRO_KEY = 'arunika-intro-seen';

const REVEAL_SELECTORS = [
  '.section-header-center',
  '.two-col-editorial',
  '.spec-card',
  '.world-route',
  '.world-detail-card',
  '.char-card',
  '.mech-card',
  '.controls-card',
  '.phone-column',
  '.story-preview-card',
  '.filter-bar',
  '.journal-card',
  '.quote-text',
  '.proto-left',
  '.proto-right',
  '.game-stage-wrap',
  '.trailer-frame'
].join(',');

function isTypingTarget(el) {
  return el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
}

export default function App() {
  const [timeMode, setTimeMode] = useState('siang');
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
  );
  const [spoilerOpen, setSpoilerOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [showIntro, setShowIntro] = useState(() => !sessionStorage.getItem(INTRO_KEY));
  const [bagOpen, setBagOpen] = useState(false);
  const [activeArea, setActiveArea] = useState('hero');
  const [toast, setToast] = useState(null);
  const firstArea = useRef(true);

  // Audio state (no autoplay — PRD 8.10)
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.7);

  const timeConfig = ARUNIKA_DATA.timeModes[timeMode] || ARUNIKA_DATA.timeModes.siang;
  const areaLabel = AREAS.find((a) => a.id === activeArea)?.label || 'Arunika';

  useEffect(() => {
    document.documentElement.setAttribute('data-time', timeMode);
  }, [timeMode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-reduced-motion', String(reducedMotion));
  }, [reducedMotion]);

  // Scroll reveal bergaya "piksel" (steps) untuk kartu & panel.
  useEffect(() => {
    if (showIntro) return undefined;
    const els = Array.from(document.querySelectorAll(REVEAL_SELECTORS));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => {
      const siblings = Array.from(el.parentElement?.children || []);
      const idx = siblings.filter((s) => s.matches(REVEAL_SELECTORS)).indexOf(el);
      el.style.setProperty('--reveal-delay', `${Math.max(idx, 0) % 4 * 90}ms`);
      el.classList.add('reveal');
      io.observe(el);
    });
    return () => io.disconnect();
  }, [showIntro]);

  // Deteksi area aktif (untuk HUD navbar & banner nama area).
  useEffect(() => {
    const sections = AREAS.map((a) => document.getElementById(a.id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveArea(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (firstArea.current) {
      firstArea.current = false;
      return undefined;
    }
    setToast(areaLabel);
    const t = setTimeout(() => setToast(null), 1900);
    return () => clearTimeout(t);
  }, [areaLabel]);

  const handleTogglePlay = useCallback(async () => {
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
  }, [volume]);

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

  const cycleTime = useCallback(() => {
    setTimeMode((t) => TIME_ORDER[(TIME_ORDER.indexOf(t) + 1) % TIME_ORDER.length]);
  }, []);

  const goToArea = useCallback(
    (dir) => {
      const idx = AREAS.findIndex((a) => a.id === activeArea);
      const next = AREAS[Math.min(Math.max(idx + dir, 0), AREAS.length - 1)];
      document.getElementById(next.id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    },
    [activeArea, reducedMotion]
  );

  function handleBagAction(action) {
    setBagOpen(false);
    if (action === 'time') cycleTime();
    if (action === 'phone') {
      document.getElementById('hp-raka')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }

  function finishIntro() {
    sessionStorage.setItem(INTRO_KEY, '1');
    setShowIntro(false);
  }

  // Kontrol keyboard global ala game.
  useEffect(() => {
    function onKeyDown(e) {
      if (showIntro || bagOpen || e.ctrlKey || e.metaKey || e.altKey) return;
      if (isTypingTarget(e.target)) return;
      if (e.key === 'Escape') {
        setLightboxItem(null);
        return;
      }
      if (lightboxItem) return;
      switch (e.key.toLowerCase()) {
        case 'w':
          goToArea(-1);
          break;
        case 's':
          goToArea(1);
          break;
        case 'i':
          e.preventDefault();
          setBagOpen(true);
          break;
        case 't':
          cycleTime();
          break;
        case 'm':
          handleTogglePlay();
          break;
        case 'e':
          if (activeArea === 'hero') goToArea(2);
          break;
        default:
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIntro, bagOpen, lightboxItem, goToArea, cycleTime, handleTogglePlay, activeArea]);

  return (
    <>
      {showIntro && (
        <TitleScreen lines={INTRO_LINES} onFinish={finishIntro} instant={reducedMotion} />
      )}

      <div className="crt-overlay" aria-hidden="true" />

      <audio ref={audioRef} loop preload="none">
        <source src="/assets/audio/sore-di-arunika.wav" type="audio/wav" />
      </audio>

      <div className="page-frame">
        <Navbar
          timeMode={timeMode}
          onChangeTime={setTimeMode}
          reducedMotion={reducedMotion}
          onToggleMotion={() => setReducedMotion((v) => !v)}
          activeArea={activeArea}
          areaLabel={areaLabel}
        />

        <main>
          <Hero
            timeMode={timeMode}
            timeConfig={timeConfig}
            reducedMotion={reducedMotion}
            isPlaying={isPlaying}
            isMuted={isMuted}
            volume={volume}
            onTogglePlay={handleTogglePlay}
            onToggleMute={handleToggleMute}
            onVolumeChange={handleVolumeChange}
            onOpenBag={() => setBagOpen(true)}
          />

          <GameStage timeMode={timeMode} reducedMotion={reducedMotion} />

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
                  <span className="interact-prompt media-prompt">
                    <kbd>E</kbd> – Lihat
                  </span>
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
                <div className="collage-bubble" aria-hidden="true">
                  Zzz...
                </div>
              </div>

              <div>
                <p className="eyebrow-wide">AREA 01 • TENTANG GAME &amp; PREMIS</p>
                <h2 className="pixel-heading">
                  Pulang ke Kota
                  <br />
                  Pesisir <span className="accent-word">Arunika</span>
                </h2>
                <p className="body-muted">
                  Dalam perjalanan pulang kampung naik kereta, <strong>Raka Aditya</strong> tertidur
                  dan mengalami mimpi aneh tentang langit serta sebuah rumah di atas bukit. Ia
                  terbangun di <strong>Stasiun Arunika</strong>—kota pesisir yang hangat, ramai, dan
                  dipenuhi percakapan campur bahasa Indonesia–Jawa Pekalongan.
                </p>
                <p className="body-muted">
                  Dari hari-hari biasa di kampung, jalannya membawa Raka ke gunung, ke hutan yang
                  tidak seharusnya ada, dan ke bawah langit yang merah.
                </p>

                <div className={`spoiler-box game-panel ${spoilerOpen ? 'is-open' : ''}`}>
                  <div className="spoiler-head">
                    <span className="status-pill status-exp">⚠ Cuplikan Bab Lanjutan (Spoiler Ringan)</span>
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
                    <p className="spoiler-text swap-in">
                      Selain mengantar Adik ke <strong>SDN 1 Arunika</strong> dan bereuni dengan{' '}
                      <strong>Fillya</strong> di <strong>Gang Kenanga</strong>, perjalanan Raka
                      berlanjut melintasi <strong>Universitas Arunika</strong>, pusat kota hujan,
                      jalur gunung, hutan fantasi, hingga menghadapi <strong>Murkala</strong> di
                      reruntuhan kastil dengan pertarungan <em>real-time</em> dan{' '}
                      <strong>Jurus Gerbang Emas</strong>.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <dl className="spec-grid" aria-label="Informasi teknis game ARUNIKA">
              <div className="spec-card game-panel">
                <dt>🎮 Judul Game</dt>
                <dd>
                  {ARUNIKA_DATA.game.title} <span>({ARUNIKA_DATA.game.subtitle})</span>
                </dd>
              </div>
              <div className="spec-card game-panel">
                <dt>🗺 Genre</dt>
                <dd>{ARUNIKA_DATA.game.genre}</dd>
              </div>
              <div className="spec-card game-panel">
                <dt>🎨 Gaya Visual &amp; Nuansa</dt>
                <dd>
                  {ARUNIKA_DATA.game.visualStyle} • {ARUNIKA_DATA.game.atmosphere}
                </dd>
              </div>
              <div className="spec-card game-panel">
                <dt>⚙ Engine &amp; Platform</dt>
                <dd>
                  {ARUNIKA_DATA.game.engine} • {ARUNIKA_DATA.game.platform}
                </dd>
              </div>
              <div className="spec-card game-panel">
                <dt>🏷 Studio</dt>
                <dd>{ARUNIKA_DATA.game.studio}</dd>
              </div>
              <div className="spec-card game-panel">
                <dt>🚧 Status</dt>
                <dd>
                  <strong>{ARUNIKA_DATA.game.developmentStatus}</strong>
                </dd>
              </div>
            </dl>
          </section>

          <WorldExplorer locations={ARUNIKA_DATA.locations} onOpenLightbox={setLightboxItem} />

          <CharacterArchive characters={ARUNIKA_DATA.characters} />

          {/* Gameplay & Dynamic HP Raka (PRD 8.6) */}
          <section id="gameplay" className="section-pad section-soft">
            <div className="section-header-center">
              <p className="eyebrow-wide">AREA 04 • GAMEPLAY &amp; MEKANIK</p>
              <h2 className="pixel-heading">Cara Bermain di Arunika</h2>
              <p className="body-muted">
                Mekanik eksplorasi, interaksi lokal, tas bawaan, ponsel Raka, dan siklus
                siang–malam berdasarkan dokumentasi build prototipe.
              </p>
            </div>

            <div className="mechanics-grid">
              {ARUNIKA_DATA.gameplayMechanics.map((m, i) => (
                <article key={m.title} className="mech-card game-panel">
                  <span className="mech-icon" aria-hidden="true">
                    {MECH_ICONS[i % MECH_ICONS.length]}
                  </span>
                  <h3>{m.title}</h3>
                  <p>{m.desc}</p>
                </article>
              ))}
            </div>

            <div id="hp-raka" className="hp-section-grid">
              <div className="controls-card game-panel">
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
                        {c.extra && <small className="key-extra">({c.extra})</small>}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="tiny-note">
                  💡 Di website ini kamu juga bisa menekan <kbd>W</kbd>/<kbd>S</kbd> untuk pindah
                  area, <kbd>I</kbd> untuk membuka tas, <kbd>T</kbd> ganti waktu, dan <kbd>M</kbd>{' '}
                  untuk musik.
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

          <StoryPreview nodes={ARUNIKA_DATA.storyPreviewNodes} reducedMotion={reducedMotion} />

          <TrailerReel reducedMotion={reducedMotion} />

          <MediaGallery media={ARUNIKA_DATA.media} onOpenLightbox={setLightboxItem} />

          <DevJournal entries={ARUNIKA_DATA.journal} />

          <section className="quote-banner">
            <div className="quote-art" aria-hidden="true">
              <img src="/assets/images/stasiun.png" alt="" className="pixel-art" loading="lazy" />
              <div className="quote-fade" />
            </div>
            <blockquote className="quote-text game-panel">
              <span className="quote-mark" aria-hidden="true">
                “
              </span>
              Cerita kecil di kota pesisir,
              <br />
              tentang ingatan yang pulang.
            </blockquote>
          </section>

          <section id="unduh" className="proto-strip">
            <div className="proto-left">
              <span className="status-pill status-proto">{ARUNIKA_DATA.game.developmentStatus}</span>
              <h2 className="pixel-heading-sm">Cara Menjalankan Proyek (Windows)</h2>
              <p>
                Pasang <strong>Godot 4.8</strong>, buka folder repositori di Godot Editor, lalu
                tekan <kbd>F5</kbd>. Build debug menyediakan menu pengembang (<kbd>Esc</kbd> →{' '}
                <strong>Dev mode</strong> atau <kbd>F9</kbd>) untuk pindah lokasi serta mengatur
                misi, waktu, dan cuaca. Tes otomatis: <code>.\tests\run_tests.ps1</code>.
              </p>
            </div>
            <div className="proto-right">
              <div className="proto-btn-row">
                <a href={ARUNIKA_DATA.game.repoUrl} target="_blank" rel="noopener noreferrer" className="btn-pill-primary">
                  ▶ Repositori GitHub
                </a>
                <a href={ARUNIKA_DATA.game.issuesUrl} target="_blank" rel="noopener noreferrer" className="btn-pill-secondary">
                  Masukan &amp; Bug ↗
                </a>
              </div>
              <p className="footer-credits">
                © Metriks Studio × Nezzy Garage. Godot Engine (MIT) · Aseprite · PixelLab ·
                VfxSmith free library (MIT). Suara kereta (Wikimedia Commons): PascalHD (CC BY 4.0)
                &amp; Bert76 (CC0).
              </p>
            </div>
          </section>
        </main>
      </div>

      {/* Banner nama area ala game */}
      <div className={`area-toast game-panel ${toast ? 'is-on' : ''}`} aria-hidden="true">
        📍 {toast || areaLabel}
      </div>

      {/* Bar petunjuk tombol ala game */}
      <div className="keybar" role="toolbar" aria-label="Pintasan keyboard">
        <button type="button" onClick={() => goToArea(-1)}>
          <kbd>W</kbd>
          <kbd>S</kbd>
          <span>Area</span>
        </button>
        <button type="button" onClick={() => setBagOpen(true)}>
          <kbd>I</kbd>
          <span>Tas</span>
        </button>
        <button type="button" onClick={cycleTime}>
          <kbd>T</kbd>
          <span>Waktu</span>
        </button>
        <button type="button" onClick={handleTogglePlay} aria-pressed={isPlaying}>
          <kbd>M</kbd>
          <span>{isPlaying ? 'Jeda' : 'Musik'}</span>
        </button>
      </div>

      {bagOpen && (
        <TasRaka items={INVENTORY} onClose={() => setBagOpen(false)} onAction={handleBagAction} />
      )}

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
          <div className="lightbox-frame game-panel">
            <img src={lightboxItem.src} alt={lightboxItem.caption || 'Cuplikan ARUNIKA'} className="pixel-art" />
          </div>
          <p>{lightboxItem.caption}</p>
          <small className="lightbox-credit">
            {lightboxItem.credit || 'Pixel art original ARUNIKA (Aseprite)'}
          </small>
        </div>
      )}
    </>
  );
}
