import React, { useEffect, useState } from 'react';

const REEL_SCENES = [
  {
    id: 'sawah',
    chapter: '01 • Persawahan Pagi',
    duration: 4200,
    image: '/assets/images/readme/sawah.png',
    motion: 'pan-right',
    effect: 'leaves',
    caption: 'Raka pulang kampung. Pagi di persawahan Arunika terasa tenang dan hangat.'
  },
  {
    id: 'desa',
    chapter: '02 • Desa Pendek & Senja',
    duration: 4200,
    image: '/assets/images/readme/senja.png',
    motion: 'zoom-in',
    effect: 'warm',
    caption: 'Alun-alun senja, gerobak sate, dan percakapan campur Indonesia–Jawa Pekalongan.'
  },
  {
    id: 'hujan',
    chapter: '03 • Pusat Kota Saat Hujan',
    duration: 4200,
    image: '/assets/images/readme/kota_hujan.png',
    motion: 'pan-left',
    effect: 'rain',
    caption: 'Cuaca berubah dinamis—dari mendung, gerimis, hingga hujan deras membasahi jalan kota.'
  },
  {
    id: 'hutan',
    chapter: '04 • Hutan Fantasi',
    duration: 4200,
    image: '/assets/images/readme/hutan.png',
    motion: 'zoom-out',
    effect: 'fireflies',
    caption: 'Dari hari-hari biasa di kampung, jalannya membawa Raka ke hutan yang tidak seharusnya ada.'
  },
  {
    id: 'kastil',
    chapter: '05 • Reruntuhan Kastil & Murkala',
    duration: 4200,
    image: '/assets/images/readme/murkala.png',
    motion: 'shake-zoom',
    effect: 'embers',
    caption: 'Di bawah langit merah, petir menyambar. Murkala muncul menghadang langkah Raka.'
  },
  {
    id: 'jurus',
    chapter: '06 • Jurus Gerbang Emas',
    duration: 4600,
    image: '/assets/images/readme/jurus.png',
    motion: 'flash-zoom',
    effect: 'embers',
    caption: 'Some stories are never truly forgotten. — ARUNIKA: Langit Yang Terlupakan.'
  }
];

export default function TrailerReel({ reducedMotion }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const scene = REEL_SCENES[index];

  useEffect(() => {
    if (!playing || reducedMotion) return undefined;
    const stepMs = 60;
    const id = setInterval(() => {
      setProgress((p) => {
        const next = p + (stepMs / scene.duration) * 100;
        if (next >= 100) {
          setIndex((i) => (i + 1) % REEL_SCENES.length);
          return 0;
        }
        return next;
      });
    }, stepMs);
    return () => clearInterval(id);
  }, [playing, reducedMotion, scene.duration]);

  function selectScene(i) {
    setIndex(i);
    setProgress(0);
  }

  return (
    <section id="trailer-reel" className="section-pad section-soft">
      <div className="section-header-center">
        <div style={{ marginBottom: '0.6rem' }}>
          <span className="status-pill status-proto">Motion Graphic • Diadaptasi dari Storyboard Trailer</span>
        </div>
        <p className="eyebrow-wide">CUPLIKAN SINEMATIK ARUNIKA</p>
        <h2 className="pixel-heading">Trailer Interaktif 6 Babak</h2>
        <p className="body-muted">
          Animasi gerak kamera (pan, zoom, efek hujan, bara api langit merah, dan kilatan jurus)
          yang disusun mengikuti urutan <code>trailer/STORYBOARD.md</code> dari repositori game.
        </p>
      </div>

      <div className="trailer-frame game-panel">
        <div className="trailer-viewport">
          <img
            key={scene.id}
            src={scene.image}
            alt={scene.chapter}
            className={`pixel-art trailer-img ${!reducedMotion ? `motion-${scene.motion}` : ''}`}
          />

          {/* Overlay efek atmosfer dinamis */}
          {!reducedMotion && <div className={`trailer-fx fx-${scene.effect}`} aria-hidden="true" />}

          <div className="trailer-letterbox-top">
            <span className="trailer-chapter">{scene.chapter}</span>
            <button
              type="button"
              className="mini-btn"
              onClick={() => setPlaying((v) => !v)}
              aria-pressed={playing}
            >
              {playing ? '❚❚ Jeda Reel' : '▶ Putar Reel'}
            </button>
          </div>

          <div className="trailer-caption-bar">
            <p key={scene.id} className="trailer-caption-text">
              {scene.caption}
            </p>
            <div className="trailer-progress-track" aria-hidden="true">
              <div className="trailer-progress-fill" style={{ width: `${reducedMotion ? 100 : progress}%` }} />
            </div>
          </div>
        </div>

        <div className="trailer-timeline" role="tablist" aria-label="Pilih babak cuplikan">
          {REEL_SCENES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              className={`timeline-btn ${i === index ? 'is-active' : ''}`}
              onClick={() => selectScene(i)}
            >
              <span>0{i + 1}</span>
              <small>{s.chapter.split('• ')[1]}</small>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
