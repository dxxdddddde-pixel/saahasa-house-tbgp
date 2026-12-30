(() => {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const experience = $('experience');
  const zone = $('mailboxZone');
  const letterboxBtn = $('letterboxBtn');
  const envelopeBtn = $('envelopeBtn');
  const dock = $('actionDock');
  const dockText = $('dockText');
  const overlay = $('wishOverlay');
  const overlayBackdrop = $('overlayBackdrop');
  const overlayClose = $('overlayClose');
  const cardArea = $('cardArea');
  const wishCard = $('wishCard');
  const cardFlip = $('cardFlip');
  const captionText = $('captionText');
  const backBody = $('backBody');
  const backContent = overlay.querySelector('.back-content');
  const liveStatus = $('liveStatus');
  const sparksBox = $('mailboxSparks');

  const state = { stage: 'closed', overlayOpen: false, flipped: false, readOnce: false };
  const timers = new Set();
  const later = (fn, ms) => {
    const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
    timers.add(id);
    return id;
  };
  const clearTimers = () => { timers.forEach(clearTimeout); timers.clear(); };
  const rand = (min, max) => min + Math.random() * (max - min);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  /* ---------- generated ambient sparkle fields ---------- */
  function buildStars() {
    const box = $('stars');
    if (!box) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 62; i++) {
      const s = document.createElement('span');
      const isSpark = i % 7 === 0;
      s.className = isSpark ? 'star spark' : 'star';
      const x = rand(2, 98);
      const y = rand(2, 58);
      s.style.left = x.toFixed(2) + '%';
      s.style.top = y.toFixed(2) + '%';
      const size = isSpark ? rand(7, 13) : rand(1.2, 2.8);
      if (isSpark) s.style.setProperty('--s', size.toFixed(1) + 'px');
      else { s.style.width = size.toFixed(1) + 'px'; s.style.height = size.toFixed(1) + 'px'; }
      s.style.setProperty('--dur', rand(2.6, 5.2).toFixed(2) + 's');
      s.style.setProperty('--delay', (-rand(0, 5)).toFixed(2) + 's');
      frag.appendChild(s);
    }
    box.appendChild(frag);
  }

  function buildFireflies() {
    const box = $('fireflies');
    if (!box) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 20; i++) {
      const f = document.createElement('span');
      f.className = 'firefly';
      f.style.left = rand(4, 96).toFixed(1) + '%';
      f.style.top = rand(30, 86).toFixed(1) + '%';
      f.style.setProperty('--sz', rand(3.2, 6).toFixed(1) + 'px');
      f.style.setProperty('--dx1', rand(-26, 26).toFixed(0) + 'px');
      f.style.setProperty('--dy1', rand(-38, -14).toFixed(0) + 'px');
      f.style.setProperty('--dx2', rand(-34, 34).toFixed(0) + 'px');
      f.style.setProperty('--dy2', rand(-66, -32).toFixed(0) + 'px');
      f.style.setProperty('--dx3', rand(-22, 22).toFixed(0) + 'px');
      f.style.setProperty('--dy3', rand(-44, -10).toFixed(0) + 'px');
      f.style.setProperty('--dur', rand(7, 13).toFixed(1) + 's');
      f.style.setProperty('--blink', rand(2.2, 4.4).toFixed(1) + 's');
      f.style.setProperty('--delay', (-rand(0, 9)).toFixed(1) + 's');
      f.style.setProperty('--bdelay', (-rand(0, 4)).toFixed(1) + 's');
      frag.appendChild(f);
    }
    box.appendChild(frag);
  }

  function buildOverlaySparkles() {
    const box = $('overlaySparkles');
    if (!box) return;
    const frag = document.createDocumentFragment();
    const kinds = ['', '', '', 'star', 'heart', 'star'];
    for (let i = 0; i < 28; i++) {
      const sp = document.createElement('span');
      const kind = kinds[i % kinds.length];
      sp.className = 'ospark' + (kind ? ' ' + kind : '');
      sp.style.left = rand(2, 98).toFixed(1) + '%';
      sp.style.top = rand(4, 94).toFixed(1) + '%';
      const big = kind === 'heart' || kind === 'star';
      const size = big ? rand(11, 19) : rand(2.5, 5);
      sp.style.setProperty('--sz', size.toFixed(1) + 'px');
      if (kind === 'heart') {
        sp.textContent = pick(['♥', '♡', '♥']);
        sp.style.color = pick(['#ffb3c7', '#ffd2dc', '#f6a5bd']);
      }
      sp.style.setProperty('--dx', rand(-24, 24).toFixed(0) + 'px');
      sp.style.setProperty('--dy', rand(-42, -14).toFixed(0) + 'px');
      sp.style.setProperty('--dy2', rand(-72, -36).toFixed(0) + 'px');
      sp.style.setProperty('--dur', rand(8, 15).toFixed(1) + 's');
      sp.style.setProperty('--blink', rand(2.4, 4.8).toFixed(1) + 's');
      sp.style.setProperty('--delay', (-rand(0, 10)).toFixed(1) + 's');
      sp.style.setProperty('--bdelay', (-rand(0, 4)).toFixed(1) + 's');
      frag.appendChild(sp);
    }
    box.appendChild(frag);
  }

  /* ---------- little burst helpers ---------- */
  function burstInMailbox() {
    if (!sparksBox) return;
    const glyphs = ['✦', '✧', '♥', '✦', '•', '✧', '♥', '✦', '•', '✧', '♥', '✦'];
    for (let i = 0; i < 14; i++) {
      const sp = document.createElement('span');
      sp.className = 'm-spark';
      sp.textContent = i % glyphs.length < 2 || i % 5 === 0 ? '♥' : pick(['✦', '✧']);
      const angle = rand(-Math.PI, Math.PI);
      const dist = rand(52, 118);
      sp.style.setProperty('--tx', (Math.cos(angle) * dist).toFixed(0) + 'px');
      sp.style.setProperty('--ty', (Math.sin(angle) * dist * 0.8 - 26).toFixed(0) + 'px');
      sp.style.setProperty('--rot', rand(-160, 160).toFixed(0) + 'deg');
      sp.style.setProperty('--fs', rand(11, 19).toFixed(0) + 'px');
      sp.style.setProperty('--c', pick(['#ffe3a9', '#ffc1d1', '#fff3d9', '#ffa9c0']));
      sp.style.animationDelay = rand(0, 0.16).toFixed(2) + 's';
      sparksBox.appendChild(sp);
      setTimeout(() => sp.remove(), 1350);
    }
  }

  function burstAroundCard() {
    const box = $('overlaySparkles');
    if (!box) return;
    const rect = wishCard.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const glyphs = ['♥', '✦', '✧', '♡', '❀', '✶', '♥', '✦'];
    const colors = ['#ffb5c8', '#ffe3a6', '#ffd0db', '#f7a1bb', '#fff1d6', '#f4c77e'];
    for (let i = 0; i < 20; i++) {
      const sp = document.createElement('span');
      sp.className = 'burst';
      sp.textContent = glyphs[i % glyphs.length];
      const angle = (Math.PI * 2 * i) / 20 + rand(-0.22, 0.22);
      const dist = rand(rect.width * 0.42, rect.width * 0.86);
      sp.style.left = cx.toFixed(1) + 'px';
      sp.style.top = cy.toFixed(1) + 'px';
      sp.style.setProperty('--tx', (Math.cos(angle) * dist).toFixed(0) + 'px');
      sp.style.setProperty('--ty', (Math.sin(angle) * dist * 1.15).toFixed(0) + 'px');
      sp.style.setProperty('--rot', rand(-70, 70).toFixed(0) + 'deg');
      sp.style.setProperty('--fs', rand(13, 24).toFixed(0) + 'px');
      sp.style.setProperty('--c', pick(colors));
      sp.style.animationDelay = rand(0, 0.1).toFixed(2) + 's';
      box.appendChild(sp);
      setTimeout(() => sp.remove(), 1350);
    }
  }

  /* ---------- fit the whole message inside the card ---------- */
  function fitMessage() {
    if (!backBody || !backContent) return;
    const probe = backContent.clientHeight;
    if (!probe) return;
    let size = 15.2;
    backBody.style.setProperty('--msg-size', size + 'px');
    let guard = 0;
    while (
      guard < 110 &&
      size > 8.2 &&
      (backBody.scrollHeight > backBody.clientHeight + 0.5 || backContent.scrollHeight > backContent.clientHeight + 0.5)
    ) {
      size -= 0.12;
      backBody.style.setProperty('--msg-size', size.toFixed(2) + 'px');
      guard++;
    }
  }

  /* ---------- dock + stage ---------- */
  function setDock(text, isLetter) {
    dockText.textContent = text;
    dock.classList.toggle('is-letter', !!isLetter);
  }

  function openMailbox() {
    if (state.stage !== 'closed') return;
    state.stage = 'open';
    envelopeBtn.hidden = false;
    envelopeBtn.tabIndex = 0;
    letterboxBtn.setAttribute('aria-expanded', 'true');
    letterboxBtn.setAttribute('aria-label', 'Letterbox opened');
    // next frame so the envelope transition starts from its tucked-away position
    requestAnimationFrame(() => {
      zone.classList.add('is-open');
      letterboxBtn.disabled = true;
      burstInMailbox();
    });
    setDock('A letter for you — open it', true);
    liveStatus.textContent = 'The letterbox opened. A letter from your biggest admirer, with love, is waiting.';
    const wait = reduceMotion.matches ? 180 : 1080;
    later(() => {
      if (state.overlayOpen) return;
      letterboxBtn.tabIndex = -1;
      envelopeBtn.focus({ preventScroll: true });
    }, wait);
  }

  function resetFlip() {
    state.flipped = false;
    wishCard.classList.remove('is-flipped');
    cardFlip.setAttribute('aria-pressed', 'false');
    cardFlip.setAttribute('aria-label', 'Tap the card to turn it over');
    captionText.textContent = 'Tap the card to turn it over';
  }

  function toggleFlip() {
    state.flipped = !state.flipped;
    wishCard.classList.toggle('is-flipped', state.flipped);
    cardFlip.setAttribute('aria-pressed', String(state.flipped));
    if (state.flipped) {
      cardFlip.setAttribute('aria-label', 'Tap again to flip back to the photo');
      captionText.textContent = 'Tap again to flip back to the photo';
      liveStatus.textContent = 'Message side showing. A birthday wish for Sassu, from your biggest admirer, with love.';
      burstAroundCard();
    } else {
      cardFlip.setAttribute('aria-label', 'Tap the card to turn it over');
      captionText.textContent = 'Tap the card to turn it over';
      liveStatus.textContent = 'Photo side showing.';
    }
  }

  function openWish() {
    if (state.overlayOpen || state.stage !== 'open') return;
    state.overlayOpen = true;
    clearTimers();
    resetFlip();
    fitMessage();
    cardArea.inert = true;
    overlay.inert = false;
    experience.inert = true;
    overlay.hidden = false;
    overlay.setAttribute('aria-hidden', 'false');
    // force style flush before entering
    void overlay.offsetWidth;
    overlay.classList.add('is-visible', 'is-opening');
    overlayClose.focus({ preventScroll: true });
    liveStatus.textContent = 'A letter from your biggest admirer is opening.';

    const k = reduceMotion.matches ? 0.14 : 1;
    const tFlap = Math.max(30, 350 * k);
    const tCard = tFlap + Math.max(260, 770 * k);
    const tFocus = tCard + Math.max(140, 440 * k);

    later(() => overlay.classList.add('is-flap-open'), tFlap);
    later(() => {
      overlay.classList.add('is-card');
      overlay.classList.remove('is-opening');
      cardArea.inert = false;
      fitMessage();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitMessage).catch(() => {});
    }, tCard);
    later(() => {
      if (!state.overlayOpen) return;
      fitMessage();
      cardFlip.focus({ preventScroll: true });
    }, tFocus);
  }

  function closeWish() {
    if (!state.overlayOpen) return;
    state.overlayOpen = false;
    state.readOnce = true;
    clearTimers();
    overlay.inert = true;
    overlay.classList.remove('is-visible', 'is-opening', 'is-flap-open', 'is-card');
    liveStatus.textContent = '';
    const finish = () => {
      if (state.overlayOpen) return;
      overlay.hidden = true;
      overlay.setAttribute('aria-hidden', 'true');
      cardArea.inert = true;
      experience.inert = false;
      resetFlip();
      setDock('Read the letter again', true);
      (envelopeBtn.hidden ? dock : envelopeBtn).focus({ preventScroll: true });
    };
    later(finish, reduceMotion.matches ? 30 : 470);
  }

  /* ---------- events ---------- */
  letterboxBtn.addEventListener('click', openMailbox);
  envelopeBtn.addEventListener('click', openWish);
  dock.addEventListener('click', () => {
    if (state.overlayOpen) return;
    if (state.stage === 'closed') openMailbox();
    else openWish();
  });
  wishCard.addEventListener('click', () => {
    if (state.overlayOpen) toggleFlip();
  });
  overlayClose.addEventListener('click', closeWish);
  overlayBackdrop.addEventListener('click', closeWish);

  document.addEventListener('keydown', (e) => {
    if (!state.overlayOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeWish();
      return;
    }
    if (e.key !== 'Tab') return;
    const focusables = [overlayClose];
    if (!cardArea.inert) focusables.push(cardFlip);
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && (document.activeElement === first || !overlay.contains(document.activeElement))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !overlay.contains(document.activeElement))) {
      e.preventDefault();
      first.focus();
    }
  });

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(fitMessage, 140);
  });
  window.addEventListener('orientationchange', () => setTimeout(fitMessage, 260));

  /* ---------- boot ---------- */
  buildStars();
  buildFireflies();
  buildOverlaySparkles();
  cardArea.inert = true;
  envelopeBtn.tabIndex = -1;
  overlay.setAttribute('aria-hidden', 'true');
  setDock('Tap the letterbox', false);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitMessage).catch(() => {});
  }
  window.addEventListener('load', fitMessage, { once: true });
})();
