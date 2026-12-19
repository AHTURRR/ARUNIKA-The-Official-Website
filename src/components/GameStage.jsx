import React, { useCallback, useEffect, useRef, useState } from 'react';

const SPRITE_META = {
  idle: { src: '/assets/game/raka_idle.png', frames: 8, fps: 7 },
  walk: { src: '/assets/game/raka_walk.png', frames: 8, fps: 10 },
  run: { src: '/assets/game/raka_run.png', frames: 6, fps: 12 },
  jump: { src: '/assets/game/raka_jump.png', frames: 3, fps: 8 },
  interact: { src: '/assets/game/raka_interact.png', frames: 2, fps: 6 }
};

// Potongan koordinat tepat dari station_buildings.png (1200x112)
// agar setiap bangunan menapak rata di GROUND_Y dan tidak mengambang.
const BLDG_SCALE = 1.45;
const BUILDINGS = [
  {
    name: 'Kereta Arunika',
    sx: 0, sy: 0, sw: 320, sh: 80,
    wx: 20, yOffset: -5,
    dialog: 'Kereta yang baru saja membawa Raka pulang ke kota pesisir Arunika.'
  },
  {
    name: 'Ruang Tunggu',
    sx: 322, sy: 0, sw: 320, sh: 112,
    wx: 510, yOffset: 0,
    dialog: 'Papan jadwal berbunyi. Suasana stasiun terasa hangat, ramai, dan akrab.'
  },
  {
    name: 'Kios Roti A',
    sx: 644, sy: 2, sw: 88, sh: 78,
    wx: 995, yOffset: 0,
    dialog: 'Roti A hangat Rp5.000! Cocok buat ganjal perut sebelum jalan ke Desa Pendek.'
  },
  {
    name: 'Es Teh Jumbo',
    sx: 734, sy: 0, sw: 72, sh: 72,
    wx: 1138, yOffset: 0,
    dialog: 'Kios Es Teh Jumbo — lampu kiosnya menyala paling terang saat malam tiba.'
  },
  {
    name: 'Loket',
    sx: 808, sy: 0, sw: 128, sh: 104,
    wx: 1260, yOffset: 0,
    dialog: 'Loket tiket Stasiun Arunika. Petugas menyapa penumpang dengan logat Jawa Pekalongan.'
  },
  {
    name: 'Pintu Keluar',
    sx: 938, sy: 0, sw: 186, sh: 112,
    wx: 1465, yOffset: 0,
    dialog: 'Menuju Desa Pendek, SDN 1 Arunika, dan Gang Kenanga di luar stasiun.'
  }
];

const HOTSPOTS = BUILDINGS.map((b) => ({
  x: Math.round(b.wx + (b.sw * BLDG_SCALE) / 2),
  label: b.name,
  dialog: b.dialog
}));

const WORLD_WIDTH = 1780;
const CANVAS_W = 860;
const CANVAS_H = 300;
const GROUND_Y = 248;

export default function GameStage({ timeMode, reducedMotion }) {
  const canvasRef = useRef(null);
  const keysRef = useRef({ left: false, right: false, shift: false });
  const playerRef = useRef({
    x: 610,
    y: GROUND_Y,
    vy: 0,
    facing: 1,
    action: 'idle',
    interactTimer: 0,
    frame: 0,
    frameAcc: 0
  });
  const timeModeRef = useRef(timeMode);
  const reducedMotionRef = useRef(reducedMotion);

  const [nearbySpot, setNearbySpot] = useState(null);
  const [activeDialog, setActiveDialog] = useState(
    'Gunakan A / D (atau tombol layar) untuk berjalan di peron Stasiun Arunika, Shift untuk lari, Space lompat, dan E untuk memeriksa sekitar.'
  );
  const [coords, setCoords] = useState(610);

  useEffect(() => {
    timeModeRef.current = timeMode;
  }, [timeMode]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  const triggerJump = useCallback(() => {
    const p = playerRef.current;
    if (p.y >= GROUND_Y - 1) {
      p.vy = -4.8;
    }
  }, []);

  const triggerInteract = useCallback(() => {
    const p = playerRef.current;
    p.interactTimer = 0.45;
    const spot = HOTSPOTS.find((h) => Math.abs(h.x - p.x) < 88);
    if (spot) {
      setActiveDialog(`${spot.label}: "${spot.dialog}"`);
    } else {
      setActiveDialog('Raka melihat-lihat peron Stasiun Arunika. Coba dekati kereta, ruang tunggu, atau kios.');
    }
  }, []);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      const k = e.key.toLowerCase();
      if (k === 'a' || e.key === 'ArrowLeft') keysRef.current.left = true;
      if (k === 'd' || e.key === 'ArrowRight') keysRef.current.right = true;
      if (e.key === 'Shift') keysRef.current.shift = true;
      if (k === ' ' && document.activeElement?.closest('.game-stage-wrap')) {
        e.preventDefault();
        triggerJump();
      }
      if (k === 'e' && document.activeElement?.closest('.game-stage-wrap')) {
        e.preventDefault();
        triggerInteract();
      }
    }
    function onKeyUp(e) {
      const k = e.key.toLowerCase();
      if (k === 'a' || e.key === 'ArrowLeft') keysRef.current.left = false;
      if (k === 'd' || e.key === 'ArrowRight') keysRef.current.right = false;
      if (e.key === 'Shift') keysRef.current.shift = false;
    }
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [triggerJump, triggerInteract]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const imgs = {};
    const toLoad = {
      sky: '/assets/game/station_background_sky.png',
      clouds: '/assets/game/station_background_clouds.png',
      cityFar: '/assets/game/station_city_far.png',
      cityMid: '/assets/game/station_city_mid.png',
      buildings: '/assets/game/station_buildings.png',
      front: '/assets/game/station_front.png',
      trees: '/assets/game/station_trees.png',
      ...Object.fromEntries(Object.entries(SPRITE_META).map(([k, v]) => [k, v.src]))
    };

    Object.entries(toLoad).forEach(([key, src]) => {
      const img = new Image();
      img.src = src;
      imgs[key] = img;
    });

    const raindrops = Array.from({ length: 42 }, (_, i) => ({
      x: (i * 53) % CANVAS_W,
      y: (i * 37) % CANVAS_H,
      speed: 4 + (i % 3)
    }));

    let rafId = 0;
    let lastTime = performance.now();
    let cloudOffset = 0;
    let lastSpotName = null;

    function tick(now) {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const p = playerRef.current;
      const keys = keysRef.current;
      const mode = timeModeRef.current;

      const moveDir = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      const speed = keys.shift ? 210 : 120;

      if (p.interactTimer > 0) {
        p.interactTimer = Math.max(0, p.interactTimer - dt);
      } else if (moveDir !== 0) {
        p.x = Math.max(40, Math.min(WORLD_WIDTH - 40, p.x + moveDir * speed * dt));
        p.facing = moveDir;
      }

      p.vy += 13 * dt;
      p.y += p.vy;
      if (p.y >= GROUND_Y) {
        p.y = GROUND_Y;
        p.vy = 0;
      }

      let nextAction = 'idle';
      if (p.interactTimer > 0) nextAction = 'interact';
      else if (p.y < GROUND_Y - 1) nextAction = 'jump';
      else if (moveDir !== 0) nextAction = keys.shift ? 'run' : 'walk';

      if (nextAction !== p.action) {
        p.action = nextAction;
        p.frame = 0;
        p.frameAcc = 0;
      }

      const meta = SPRITE_META[p.action];
      if (!reducedMotionRef.current) {
        p.frameAcc += dt * meta.fps;
        if (p.frameAcc >= 1) {
          p.frame = (p.frame + Math.floor(p.frameAcc)) % meta.frames;
          p.frameAcc %= 1;
        }
        cloudOffset = (cloudOffset + dt * 10) % 512;
      }

      const spot = HOTSPOTS.find((h) => Math.abs(h.x - p.x) < 88) || null;
      const spotName = spot ? spot.label : null;
      if (spotName !== lastSpotName) {
        lastSpotName = spotName;
        setNearbySpot(spot);
      }
      setCoords(Math.round(p.x));

      const camX = Math.max(0, Math.min(WORLD_WIDTH - CANVAS_W, p.x - CANVAS_W / 2));

      // 1. Langit
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      if (imgs.sky.complete && imgs.sky.naturalWidth) {
        ctx.drawImage(imgs.sky, 0, 0, CANVAS_W, CANVAS_H);
      } else {
        ctx.fillStyle = mode === 'malam' ? '#131b29' : mode === 'sore' ? '#e89d6c' : '#8fd3f4';
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      }

      if (mode === 'sore') {
        ctx.fillStyle = 'rgba(225, 118, 52, 0.28)';
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      } else if (mode === 'malam') {
        ctx.fillStyle = 'rgba(10, 16, 30, 0.62)';
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      }

      // 2. Awan
      if (imgs.clouds.complete && imgs.clouds.naturalWidth) {
        ctx.globalAlpha = mode === 'malam' ? 0.35 : 0.85;
        const cx = -((camX * 0.12 + cloudOffset) % 512);
        for (let x = cx; x < CANVAS_W; x += 512) {
          ctx.drawImage(imgs.clouds, x, 0, 512, 240);
        }
        ctx.globalAlpha = 1;
      }

      // 3. Kota jauh & kota tengah (ditarik menapak pas ke GROUND_Y)
      if (imgs.cityFar.complete && imgs.cityFar.naturalWidth) {
        const fx = -((camX * 0.22) % 1024);
        const farY = GROUND_Y - 192;
        ctx.drawImage(imgs.cityFar, fx, farY, 1024, 240);
        ctx.drawImage(imgs.cityFar, fx + 1024, farY, 1024, 240);
      }

      if (imgs.cityMid.complete && imgs.cityMid.naturalWidth) {
        const mx = -((camX * 0.45) % 1024);
        const midY = GROUND_Y - 194;
        ctx.drawImage(imgs.cityMid, mx, midY, 1024, 240);
        ctx.drawImage(imgs.cityMid, mx + 1024, midY, 1024, 240);
      }

      // 4. Lantai peron & rel kereta
      ctx.fillStyle = mode === 'malam' ? '#1c232e' : '#4a4542';
      ctx.fillRect(0, GROUND_Y, CANVAS_W, CANVAS_H - GROUND_Y);
      ctx.fillStyle = mode === 'malam' ? '#2c3747' : '#8d8277';
      ctx.fillRect(0, GROUND_Y, CANVAS_W, 5);
      // Garis pembatas ubin peron
      ctx.fillStyle = mode === 'malam' ? '#232c3a' : '#655c54';
      for (let tx = -(camX % 48); tx < CANVAS_W; tx += 48) {
        ctx.fillRect(tx, GROUND_Y + 5, 2, 16);
      }

      // Rel kereta di bawah Kereta Arunika (x=0..500)
      const railStart = 0 - camX;
      const railW = 500;
      ctx.fillStyle = mode === 'malam' ? '#25201e' : '#4e3c2f';
      for (let rx = 8; rx < railW; rx += 18) {
        ctx.fillRect(railStart + rx, GROUND_Y - 4, 10, 5);
      }
      ctx.fillStyle = mode === 'malam' ? '#4c5766' : '#7b848f';
      ctx.fillRect(railStart, GROUND_Y - 6, railW, 3);

      // 5. Pohon stasiun menapak rata di GROUND_Y
      if (imgs.trees.complete && imgs.trees.naturalWidth) {
        ctx.drawImage(imgs.trees, 1390 - camX, GROUND_Y - 140, 194, 140);
      }

      // 6. Setiap bangunan dipotong dari sprite sheet dan ditapakkan rata di GROUND_Y
      if (imgs.buildings.complete && imgs.buildings.naturalWidth) {
        BUILDINGS.forEach((b) => {
          const dw = Math.round(b.sw * BLDG_SCALE);
          const dh = Math.round(b.sh * BLDG_SCALE);
          const dx = Math.round(b.wx - camX);
          const dy = Math.round(GROUND_Y - dh + b.yOffset);
          ctx.drawImage(imgs.buildings, b.sx, b.sy, b.sw, b.sh, dx, dy, dw, dh);
        });
      }

      // Pendar lampu kios di malam hari
      if (mode === 'malam') {
        [1059, 1190, 1353, 1600].forEach((lx) => {
          const sx = lx - camX;
          const grad = ctx.createRadialGradient(sx, GROUND_Y - 56, 6, sx, GROUND_Y - 56, 76);
          grad.addColorStop(0, 'rgba(255, 196, 86, 0.42)');
          grad.addColorStop(1, 'rgba(255, 196, 86, 0)');
          ctx.fillStyle = grad;
          ctx.fillRect(sx - 76, GROUND_Y - 132, 152, 142);
        });
      }

      // Penanda titik interaksi
      HOTSPOTS.forEach((h) => {
        const sx = h.x - camX;
        const isNear = spot && spot.label === h.label;
        ctx.fillStyle = isNear ? '#fbbf24' : 'rgba(255, 255, 255, 0.45)';
        ctx.fillRect(sx - 3, GROUND_Y - 10, 6, 4);
      });

      // 7. Bayangan & Sprite Raka
      const screenX = p.x - camX;
      const jumpRatio = Math.max(0.45, 1 - (GROUND_Y - p.y) / 90);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
      ctx.beginPath();
      ctx.ellipse(screenX, GROUND_Y + 3, 16 * jumpRatio, 4 * jumpRatio, 0, 0, Math.PI * 2);
      ctx.fill();

      const spriteImg = imgs[p.action];
      if (spriteImg && spriteImg.complete && spriteImg.naturalWidth) {
        const sw = 48;
        const sh = 64;
        const dw = 79;
        const dh = 106;
        const screenY = p.y - dh + 4;

        ctx.save();
        ctx.translate(screenX, screenY);
        if (p.facing < 0) {
          ctx.scale(-1, 1);
          ctx.drawImage(spriteImg, p.frame * sw, 0, sw, sh, -dw / 2, 0, dw, dh);
        } else {
          ctx.drawImage(spriteImg, p.frame * sw, 0, sw, sh, -dw / 2, 0, dw, dh);
        }
        ctx.restore();

        if (spot) {
          const px = screenX;
          const py = screenY - 12;
          ctx.fillStyle = 'rgba(15, 23, 34, 0.9)';
          ctx.fillRect(px - 54, py - 18, 108, 20);
          ctx.strokeStyle = '#fbbf24';
          ctx.strokeRect(px - 54, py - 18, 108, 20);
          ctx.fillStyle = '#fde68a';
          ctx.font = 'bold 11px monospace';
          ctx.textAlign = 'center';
          ctx.fillText(`[E] ${spot.label}`, px, py - 4);
        }
      }

      // 8. Rumput foreground di tepi bawah kanvas (tidak mengambang di tengah peron)
      if (imgs.front.complete && imgs.front.naturalWidth) {
        const fx = -((camX * 1.15) % 1024);
        const frontY = CANVAS_H - 240;
        ctx.drawImage(imgs.front, fx, frontY, 1024, 240);
        ctx.drawImage(imgs.front, fx + 1024, frontY, 1024, 240);
      }

      // 9. Gerimis malam
      if (mode === 'malam' && !reducedMotionRef.current) {
        ctx.strokeStyle = 'rgba(180, 215, 255, 0.35)';
        ctx.lineWidth = 1;
        raindrops.forEach((r) => {
          r.y = (r.y + r.speed) % CANVAS_H;
          r.x = (r.x - 0.8 + CANVAS_W) % CANVAS_W;
          ctx.beginPath();
          ctx.moveTo(r.x, r.y);
          ctx.lineTo(r.x - 2, r.y + 8);
          ctx.stroke();
        });
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  function holdMove(dir, active) {
    if (dir === 'left') keysRef.current.left = active;
    if (dir === 'right') keysRef.current.right = active;
  }

  return (
    <section id="playable-stage" className="section-pad">
      <div className="section-header-center">
        <div style={{ marginBottom: '0.6rem' }}>
          <span className="status-pill status-exp">Live Web Cutscene • Sprite &amp; Layer Asli Game</span>
        </div>
        <p className="eyebrow-wide">CUPLIKAN GAME INTERAKTIF</p>
        <h2 className="pixel-heading">Jalan-Jalan di Stasiun Arunika</h2>
        <p className="body-muted">
          Bukan sekadar gambar diam—gerakkan <strong>Raka Aditya</strong> langsung di peron Stasiun
          Arunika menggunakan sprite animasi asli (<code>raka_idle</code>, <code>walk</code>,{' '}
          <code>run</code>, <code>jump</code>, <code>interact</code>) dan layer paralaks asli dari
          game ARUNIKA.
        </p>
      </div>

      <div className="game-stage-wrap game-panel" tabIndex={0}>
        <div className="stage-topbar">
          <span className="stage-badge">📍 Stasiun Arunika • X:{coords}</span>
          <span className="stage-hint">
            Keyboard: <kbd>A</kbd>/<kbd>D</kbd> Jalan • <kbd>Shift</kbd> Lari • <kbd>Space</kbd>{' '}
            Lompat • <kbd>E</kbd> Periksa
          </span>
        </div>

        <canvas
          ref={canvasRef}
          width={CANVAS_W}
          height={CANVAS_H}
          className="game-canvas pixel-art"
          aria-label="Kanvas interaktif Stasiun Arunika"
        />

        <div className="stage-bottom-bar">
          <div className="stage-dialog" aria-live="polite">
            <span className="dialog-name">{nearbySpot ? nearbySpot.label : 'Stasiun Arunika'}</span>
            <p>{activeDialog}</p>
          </div>

          <div className="stage-controls" role="group" aria-label="Kontrol sentuh cuplikan game">
            <button
              type="button"
              className="pad-btn"
              onPointerDown={() => holdMove('left', true)}
              onPointerUp={() => holdMove('left', false)}
              onPointerLeave={() => holdMove('left', false)}
            >
              ◀ Kiri
            </button>
            <button
              type="button"
              className="pad-btn"
              onPointerDown={() => holdMove('right', true)}
              onPointerUp={() => holdMove('right', false)}
              onPointerLeave={() => holdMove('right', false)}
            >
              Kanan ▶
            </button>
            <button type="button" className="pad-btn" onClick={triggerJump}>
              ⤒ Lompat
            </button>
            <button type="button" className="pad-btn pad-btn-accent" onClick={triggerInteract}>
              [E] {nearbySpot ? 'Periksa' : 'Aksi'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
