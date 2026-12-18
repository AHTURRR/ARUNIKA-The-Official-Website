(() => {
  const DATA = window.ARUNIKA_DATA;
  if (!DATA) return;

  const html = document.documentElement;
  const heroImg = document.getElementById('hero-bg-img');
  const ambientImg = document.getElementById('ambient-bg-img');
  const rakaClock = document.getElementById('raka-clock');
  const phoneTime = document.getElementById('phone-time');
  const timeButtons = document.querySelectorAll('[data-set-time]');

  // 1. Saklar Waktu (Siang / Sore / Malam)
  function setTimeMode(mode) {
    const cfg = DATA.timeModes[mode] || DATA.timeModes.siang;
    html.setAttribute('data-time', mode);
    heroImg.src = cfg.heroImg;
    heroImg.alt = cfg.heroAlt;
    if (ambientImg) ambientImg.src = cfg.heroImg;
    rakaClock.textContent = `Kartu Raka ${cfg.clock} WIB`;
    phoneTime.textContent = cfg.clock;

    timeButtons.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.setTime === mode);
    });
  }

  timeButtons.forEach((btn) => {
    btn.addEventListener('click', () => setTimeMode(btn.dataset.setTime));
  });

  // 2. Toggle Reduced Motion (PRD 8.10 & 10.4)
  const motionToggle = document.getElementById('motion-toggle');
  if (motionToggle) {
    motionToggle.addEventListener('click', () => {
      const reduced = html.getAttribute('data-reduced-motion') === 'true';
      const next = !reduced;
      html.setAttribute('data-reduced-motion', String(next));
      motionToggle.setAttribute('aria-pressed', String(next));
      motionToggle.textContent = next ? 'Gerak: Mati' : 'Gerak: Aktif';
    });
  }

  // 3. Ambient Audio Controls (Play/Pause, Mute, Volume — no autoplay)
  const bgMusic = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-toggle');
  const musicIcon = musicBtn.querySelector('.music-icon');
  const musicLabel = musicBtn.querySelector('.music-label');
  const muteBtn = document.getElementById('mute-toggle');
  const volumeSlider = document.getElementById('volume-slider');

  bgMusic.volume = Number(volumeSlider.value);

  musicBtn.addEventListener('click', async () => {
    if (bgMusic.paused) {
      try {
        await bgMusic.play();
        musicBtn.setAttribute('aria-pressed', 'true');
        musicIcon.textContent = '❚❚';
        musicLabel.textContent = 'Jeda "Sore di Arunika"';
      } catch {
        musicBtn.setAttribute('aria-pressed', 'false');
      }
    } else {
      bgMusic.pause();
      musicBtn.setAttribute('aria-pressed', 'false');
      musicIcon.textContent = '▶';
      musicLabel.textContent = 'Putar "Sore di Arunika"';
    }
  });

  muteBtn.addEventListener('click', () => {
    bgMusic.muted = !bgMusic.muted;
    muteBtn.setAttribute('aria-pressed', String(bgMusic.muted));
    muteBtn.textContent = bgMusic.muted ? 'Bisu' : 'Suara';
  });

  volumeSlider.addEventListener('input', () => {
    bgMusic.volume = Number(volumeSlider.value);
    if (bgMusic.volume === 0) {
      bgMusic.muted = true;
      muteBtn.setAttribute('aria-pressed', 'true');
      muteBtn.textContent = 'Bisu';
    } else if (bgMusic.muted) {
      bgMusic.muted = false;
      muteBtn.setAttribute('aria-pressed', 'false');
      muteBtn.textContent = 'Suara';
    }
  });

  // 4. Story Spoiler Toggle (PRD 8.3)
  const spoilerBtn = document.getElementById('story-spoiler-btn');
  const spoilerBody = document.getElementById('story-spoiler-body');
  if (spoilerBtn && spoilerBody) {
    spoilerBtn.addEventListener('click', () => {
      const hidden = spoilerBody.classList.toggle('is-hidden');
      spoilerBtn.setAttribute('aria-expanded', String(!hidden));
      spoilerBtn.textContent = hidden ? 'Tampilkan' : 'Sembunyikan';
    });
  }

  // Lightbox Helper
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCredit = document.getElementById('lightbox-credit');
  const lightboxClose = document.getElementById('lightbox-close');

  function openLightbox(src, caption, credit) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || 'Cuplikan ARUNIKA';
    lightboxCaption.textContent = caption || '';
    lightboxCredit.textContent = credit || 'Pixel art original ARUNIKA (Aseprite)';
    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(el.dataset.lightbox, el.dataset.caption, el.dataset.credit);
    });
  });

  // 5. Interactive World Explorer (PRD 8.4 & 9.1)
  const worldRoute = document.getElementById('world-route');
  const worldDetail = document.getElementById('world-detail');

  function renderWorldLocation(slug) {
    const loc = DATA.locations.find((l) => l.slug === slug) || DATA.locations[0];
    worldRoute.querySelectorAll('.world-node-btn').forEach((btn) => {
      const active = btn.dataset.loc === loc.slug;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    const spoilerTag = loc.spoilerLevel === 'mild'
      ? '<span class="status-pill status-exp">Spoiler Ringan • Adegan 3</span>'
      : '';

    worldDetail.innerHTML = `
      <div class="world-detail-media" tabindex="0" role="button" aria-label="Perbesar gambar ${loc.name}">
        <img src="${loc.image}" alt="${loc.imageAlt}" class="pixel-art">
      </div>
      <div class="world-detail-body">
        <div class="card-top-row">
          <span class="status-pill status-verified">${loc.status}</span>
          ${spoilerTag}
        </div>
        <h3>${loc.name}</h3>
        <p class="body-muted">${loc.fullDescription}</p>
        <p class="eyebrow-wide" style="margin-bottom:0.35rem">AKTIVITAS TERDOKUMENTASI</p>
        <ul>${loc.activities.map((a) => `<li>${a}</li>`).join('')}</ul>
        <p class="eyebrow-wide" style="margin-bottom:0.4rem">TOKOH TERKAIT</p>
        <div class="world-chars">${loc.characters.map((c) => `<span>${c}</span>`).join('')}</div>
      </div>
    `;

    const mediaBox = worldDetail.querySelector('.world-detail-media');
    mediaBox.addEventListener('click', () => openLightbox(loc.image, `${loc.name} — ${loc.shortDescription}`));
    mediaBox.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(loc.image, `${loc.name} — ${loc.shortDescription}`);
      }
    });
  }

  DATA.locations.forEach((loc, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'world-node-btn';
    btn.role = 'tab';
    btn.dataset.loc = loc.slug;
    btn.textContent = `0${idx + 1}. ${loc.name}`;
    btn.addEventListener('click', () => renderWorldLocation(loc.slug));
    worldRoute.appendChild(btn);
  });
  renderWorldLocation(DATA.locations[0].slug);

  // 6. Character Archive (PRD 8.5 & 9.2)
  const charGrid = document.getElementById('character-grid');
  DATA.characters.forEach((ch) => {
    const card = document.createElement('article');
    card.className = 'char-card';
    const isSpoiler = ch.spoilerLevel === 'mild';

    card.innerHTML = `
      <img src="${ch.portrait}" alt="${ch.name}" class="pixel-art" loading="lazy">
      <div class="char-body">
        <span class="status-pill status-verified" style="align-self:flex-start">${ch.verificationStatus}</span>
        <h3>${ch.name}</h3>
        <span class="char-role">${ch.role}</span>
        <p class="char-bio ${isSpoiler ? 'is-blurred' : ''}">${ch.shortBio}</p>
        ${isSpoiler ? '<button type="button" class="mini-btn char-spoiler-btn" style="align-self:flex-start">Buka Spoiler Ringan</button>' : ''}
        <div class="char-meta">
          <strong>Lokasi:</strong> ${ch.locations.join(', ')}<br>
          <strong>Relasi:</strong> ${ch.relationships.join(' • ')}
        </div>
      </div>
    `;

    if (isSpoiler) {
      const btn = card.querySelector('.char-spoiler-btn');
      const bio = card.querySelector('.char-bio');
      btn.addEventListener('click', () => {
        const blurred = bio.classList.toggle('is-blurred');
        btn.textContent = blurred ? 'Buka Spoiler Ringan' : 'Sembunyikan Spoiler';
      });
    }

    charGrid.appendChild(card);
  });

  // 7. Gameplay Mechanics & Controls Table (PRD 8.6)
  const mechGrid = document.getElementById('mechanics-grid');
  DATA.gameplayMechanics.forEach((m) => {
    const card = document.createElement('article');
    card.className = 'mech-card';
    card.innerHTML = `<h3>${m.title}</h3><p>${m.desc}</p>`;
    mechGrid.appendChild(card);
  });

  const controlsTable = document.getElementById('controls-table');
  DATA.controls.forEach((c) => {
    const li = document.createElement('li');
    const keysHtml = c.keys.map((k) => `<kbd>${k}</kbd>`).join(' / ');
    const extraHtml = c.extra ? ` <small style="color:var(--text-muted)">(${c.extra})</small>` : '';
    li.innerHTML = `<span>${c.action}</span><span class="key-group">${keysHtml}${extraHtml}</span>`;
    controlsTable.appendChild(li);
  });

  // 8. HP Raka Interactive Simulation (Experimental Website Feature)
  const phoneTabs = document.querySelectorAll('[data-phone-tab]');
  const phonePanels = {
    chat: document.getElementById('panel-chat'),
    tas: document.getElementById('panel-tas'),
    kontrol: document.getElementById('panel-kontrol')
  };

  phoneTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.phoneTab;
      phoneTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      Object.entries(phonePanels).forEach(([key, panel]) => {
        panel.classList.toggle('is-active', key === target);
      });
    });
  });

  const chatThread = document.getElementById('chat-thread');
  const contactButtons = document.querySelectorAll('[data-chat]');

  function renderChat(key) {
    const messages = DATA.hpChats[key] || DATA.hpChats.ibu;
    chatThread.innerHTML = '';
    messages.forEach((msg) => {
      const div = document.createElement('div');
      div.className = `bubble ${msg.from === 'out' ? 'bubble-out' : 'bubble-in'}`;
      div.textContent = msg.text;
      chatThread.appendChild(div);
    });
  }

  contactButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      contactButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderChat(btn.dataset.chat);
    });
  });
  renderChat('ibu');

  const bagCommentary = document.getElementById('bag-commentary');
  const bagButtons = document.querySelectorAll('[data-item]');

  function renderBagItem(key) {
    const item = DATA.bagItems[key] || DATA.bagItems.roti;
    bagCommentary.innerHTML = `<strong>${item.title}</strong><br>${item.text}`;
  }

  bagButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      bagButtons.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderBagItem(btn.dataset.item);
    });
  });
  renderBagItem('roti');

  // 9. Media Gallery dengan Filter Kategori (PRD 8.7)
  const mediaGrid = document.getElementById('media-grid');
  const mediaFilterBtns = document.querySelectorAll('[data-media-filter]');

  function renderMedia(filter) {
    mediaGrid.innerHTML = '';
    const items = filter === 'all'
      ? DATA.media
      : DATA.media.filter((m) => m.category === filter);

    items.forEach((item) => {
      const fig = document.createElement('figure');
      fig.className = 'media-card';
      fig.innerHTML = `
        <img src="${item.src}" alt="${item.title}" class="pixel-art" loading="lazy">
        <figcaption>
          <span>${item.title}</span>
          <span class="media-tag">${item.categoryLabel}</span>
        </figcaption>
      `;
      fig.addEventListener('click', () => openLightbox(item.src, item.caption, item.credit));
      mediaGrid.appendChild(fig);
    });
  }

  mediaFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      mediaFilterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      renderMedia(btn.dataset.mediaFilter);
    });
  });
  renderMedia('all');

  // 10. Development Journal & Reading Modal (PRD 8.8)
  const journalGrid = document.getElementById('journal-grid');
  const journalModal = document.getElementById('journal-modal');
  const jmodalClose = document.getElementById('jmodal-close');
  const jmodalMeta = document.getElementById('jmodal-meta');
  const jmodalTitle = document.getElementById('jmodal-title');
  const jmodalBody = document.getElementById('jmodal-body');

  function openJournal(entry) {
    jmodalMeta.textContent = `${entry.category} • ${entry.date} • ${entry.status}`;
    jmodalTitle.textContent = entry.title;
    jmodalBody.textContent = entry.details;
    journalModal.hidden = false;
  }

  function closeJournal() {
    journalModal.hidden = true;
  }

  jmodalClose.addEventListener('click', closeJournal);
  journalModal.addEventListener('click', (e) => {
    if (e.target === journalModal) closeJournal();
  });

  DATA.journal.forEach((entry) => {
    const card = document.createElement('article');
    card.className = 'journal-card';
    card.innerHTML = `
      <div class="journal-meta">
        <span>${entry.category}</span>
        <span class="status-pill status-verified">${entry.date}</span>
      </div>
      <h3>${entry.title}</h3>
      <p>${entry.summary}</p>
      <button type="button" class="journal-read-btn">Baca catatan →</button>
    `;
    card.querySelector('.journal-read-btn').addEventListener('click', () => openJournal(entry));
    journalGrid.appendChild(card);
  });

  // Tutup modal dengan Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!lightbox.hidden) closeLightbox();
      if (!journalModal.hidden) closeJournal();
    }
  });
})();
