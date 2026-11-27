// Unit 10 Study Lab — English-First Interactive Engine (with on-demand PT-BR translation)
(function () {
  'use strict';

  const STORAGE_KEY = 'unit10_study_lab_v2';
  const ALL_QUESTIONS = window.UNIT10_QUESTIONS || [];
  const GUIDE = window.UNIT10_GUIDE;
  const READINGS = window.UNIT10_READINGS || [];
  const GEN = window.UNIT10_GENERATOR;
  const DICT = window.UNIT10_DICTIONARY;
  const CM = window.CHAPTER_MANAGER;

  function isUnit10Active() {
    return !CM || CM.getActiveChapter().builtin;
  }

  function getActiveChapter() {
    return CM ? CM.getActiveChapter() : { id: 'unit10', builtin: true, badge: 'Unit 10', title: 'Unit 10', questions: ALL_QUESTIONS, flashcards: GUIDE.flashcards, readings: READINGS };
  }

  function getActiveQuestions() {
    const ch = getActiveChapter();
    return ch.builtin ? ALL_QUESTIONS : (ch.questions || []);
  }

  function getActiveFlashcards() {
    const ch = getActiveChapter();
    return ch.builtin ? GUIDE.flashcards : (ch.flashcards || []);
  }

  function getActiveReadings() {
    const ch = getActiveChapter();
    return ch.builtin ? READINGS : (ch.readings || []);
  }

  const TOPICS = [
    { id: 'all', icon: '🌈', title: 'All Topics Mixed', desc: 'Everything from Unit 10 mixed together (best full review!)' },
    { id: 'movement', icon: '🏃', title: 'Expressing Movement (10A)', desc: 'over, through, across, along, past, into, out of, round...' },
    { id: 'phrasal_order', icon: '🧩', title: 'Phrasal Verb Word Order', desc: 'turn it off vs look after her — separable vs inseparable!' },
    { id: 'passive', icon: '🔦', title: 'The Passive (10C)', desc: 'is/are/was/were + past participle (word builder or typing)' },
    { id: 'countries', icon: '🌍', title: 'Countries & Nationalities', desc: 'the Irish, the Swiss, the Dutch, the Poles, the Turks...' },
    { id: 'vocab_inv', icon: '💡', title: 'Inventions & Art Verbs', desc: 'invented, discovered, directed, designed, based on, painted...' },
    { id: 'sports', icon: '🏀', title: 'Sports Vocabulary (10A)', desc: 'Match sports to definitions + play / go / do' },
    { id: 'vocab_pv', icon: '⚡', title: 'Complete Phrasal Verbs', desc: 'turn down, fill in, find out, be over, look up, give up...' },
    { id: 'pron_sound', icon: '🎧', title: 'Pronunciation: 3 Sounds', desc: '/ʃ/ shower, /tʃ/ chess, /dʒ/ jazz + audio player' },
    { id: 'pron_stress', icon: '🥁', title: 'Pronunciation: Word Stress', desc: 'Click the stressed syllable (ath-LE-tics, tech-NO-lo-gy...)' }
  ];

  // ==================== STATE ====================
  let state = loadState();
  let audioSlow = false;
  let activeGuideId = GUIDE.modules[0].id;
  let selectedTopic = 'all';

  let pqSession = null;
  let examSession = null;
  let examTimerInterval = null;

  let activeReadingId = READINGS[0].id;
  let activeReadingSetKey = '10A';
  let readingAnswers = {};

  let activeDeck = 'all';
  let fcIndex = 0;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        masteredIds: Array.isArray(saved.masteredIds) ? saved.masteredIds : [],
        mistakeIds: Array.isArray(saved.mistakeIds) ? saved.mistakeIds : [],
        knownCards: Array.isArray(saved.knownCards) ? saved.knownCards : [],
        streak: Number(saved.streak || 0),
        showPt: Boolean(saved.showPt),
        seenGenKeys: Array.isArray(saved.seenGenKeys) ? saved.seenGenKeys : [],
        writingDraft: typeof saved.writingDraft === 'string' ? saved.writingDraft : ''
      };
    } catch {
      return { masteredIds: [], mistakeIds: [], knownCards: [], streak: 0, showPt: false, seenGenKeys: [], writingDraft: '' };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
    updateTopStats();
  }

  // ==================== SPEECH SYNTHESIS (Prefer Irish / British English) ====================
  function speakEnglish(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const clean = String(text).replace(/<[^>]+>/g, '').replace(/\*\*|\[\[|\]\]/g, '');
    const utter = new SpeechSynthesisUtterance(clean);
    utter.lang = 'en-IE';
    utter.rate = audioSlow ? 0.72 : 0.96;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice =
      voices.find(v => /en[-_]IE/i.test(v.lang)) ||
      voices.find(v => /en[-_]GB/i.test(v.lang)) ||
      voices.find(v => /^en/i.test(v.lang));
    if (preferredVoice) {
      utter.voice = preferredVoice;
      utter.lang = preferredVoice.lang;
    }

    window.speechSynthesis.speak(utter);
  }

  // ==================== HELPERS ====================
  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[’‘`]/g, "'")
      .replace(/[.,!?"]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function formatBold(s) {
    return escapeHtml(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  }

  function annotateVocab(html, excludeList) {
    if (!DICT) return html;
    return DICT.annotateHtml(html, excludeList);
  }

  // ==================== INLINE DICTIONARY POPOVER ====================
  let activeVocabTrigger = null;
  let currentPopoverWord = '';
  let vocabOpenedAt = 0;

  function closeVocabPopover() {
    const pop = document.getElementById('vocab-popover');
    if (pop) pop.hidden = true;
    if (activeVocabTrigger) {
      activeVocabTrigger.classList.remove('active-tip');
      activeVocabTrigger = null;
    }
  }

  function openVocabPopover(triggerEl, key) {
    if (!DICT) return;
    const entry = DICT.lookup(key);
    if (!entry) return;
    const pop = document.getElementById('vocab-popover');
    if (activeVocabTrigger === triggerEl && !pop.hidden) {
      closeVocabPopover();
      return;
    }
    if (activeVocabTrigger) activeVocabTrigger.classList.remove('active-tip');
    activeVocabTrigger = triggerEl;
    triggerEl.classList.add('active-tip');

    currentPopoverWord = triggerEl.textContent.trim();
    document.getElementById('vp-word').textContent = currentPopoverWord;
    document.getElementById('vp-en').textContent = entry.en;
    document.getElementById('vp-pt').textContent = `🇧🇷 ${entry.pt}`;

    vocabOpenedAt = Date.now();
    pop.hidden = false;
    haptic(8);

    if (window.innerWidth <= 768) {
      pop.style.left = '';
      pop.style.top = '';
      return;
    }

    // Desktop: measure & position neatly near clicked word
    const rect = triggerEl.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    const margin = 10;
    let left = rect.left + (rect.width / 2) - (popRect.width / 2);
    left = Math.max(margin, Math.min(left, window.innerWidth - popRect.width - margin));
    let top = rect.bottom + 8;
    if (top + popRect.height > window.innerHeight - margin) {
      top = Math.max(margin, rect.top - popRect.height - 8);
    }
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(top)}px`;
  }

  function initVocabPopover() {
    const pop = document.getElementById('vocab-popover');
    if (!pop) return;
    document.getElementById('vp-close').addEventListener('click', (e) => {
      e.stopPropagation();
      closeVocabPopover();
    });
    document.getElementById('vp-audio').addEventListener('click', (e) => {
      e.stopPropagation();
      if (currentPopoverWord) speakEnglish(currentPopoverWord);
    });

    document.addEventListener('click', (e) => {
      const tip = e.target.closest('.vocab-tip');
      if (tip) {
        e.preventDefault();
        e.stopPropagation();
        openVocabPopover(tip, tip.dataset.vocabKey);
        return;
      }
      if (!pop.hidden && !e.target.closest('#vocab-popover') && Date.now() - vocabOpenedAt > 200) {
        closeVocabPopover();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !pop.hidden) closeVocabPopover();
    });

    window.addEventListener('scroll', () => {
      if (!pop.hidden && window.innerWidth > 768 && Date.now() - vocabOpenedAt > 300) {
        closeVocabPopover();
      }
    }, { passive: true });
    window.addEventListener('resize', () => {
      if (!pop.hidden && window.innerWidth > 768) closeVocabPopover();
    }, { passive: true });
  }

  // Builds a clean toggleable Portuguese translation block
  function renderPtToggleBlock(ptHtml, uid, compact) {
    const hiddenAttr = state.showPt ? '' : 'hidden';
    const btnLabel = state.showPt ? '🌐 Ocultar PT' : (compact ? '🌐 PT' : '🌐 Traduzir para Português');
    return `
      <div class="pt-toggle-wrap">
        <button type="button" class="btn-translate" data-pt-toggle="${uid}">${btnLabel}</button>
        <div class="pt-box" id="pt-${uid}" ${hiddenAttr}>
          <span class="pt-box-label">🇧🇷 PT</span>${ptHtml}
        </div>
      </div>
    `;
  }

  function bindPtToggles(root) {
    root.querySelectorAll('[data-pt-toggle]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const box = root.querySelector(`#pt-${btn.dataset.ptToggle}`);
        if (!box) return;
        const willShow = box.hidden;
        box.hidden = !willShow;
        btn.textContent = willShow ? '🌐 Ocultar PT' : '🌐 Traduzir para Português';
      });
    });
  }

  // ==================== TOP STATS, GLOBAL PT TOGGLE & TABS ====================
  function updateGlobalPtUi() {
    const btn = document.getElementById('global-pt-btn');
    const lbl = document.getElementById('global-pt-label');
    btn.setAttribute('aria-pressed', String(state.showPt));
    lbl.textContent = state.showPt ? 'EN + Tradução PT' : 'English Only';
  }

  function updateTopStats() {
    const activeQs = getActiveQuestions();
    const activeIds = new Set(activeQs.map(q => q.id));
    const total = activeQs.length;
    const mastered = state.masteredIds.filter(id => activeIds.has(id)).length;
    document.getElementById('streak-count').textContent = state.streak;
    document.getElementById('mastered-count').textContent = mastered;
    document.getElementById('total-q-count').textContent = total;
    const prog = document.getElementById('overall-progress');
    prog.max = total || 1;
    prog.value = mastered;

    const ch = getActiveChapter();
    const stamp = document.getElementById('brand-stamp');
    if (stamp) {
      const short = String(ch.badge || 'U10').replace(/^Unit\s*/i, 'U').slice(0, 5).toUpperCase();
      stamp.textContent = short;
    }

    const activeMistakes = state.mistakeIds.filter(id => activeIds.has(id));
    const mistakesBtn = document.getElementById('practice-mistakes-btn');
    const mistakesBadge = document.getElementById('mistakes-badge');
    if (activeMistakes.length > 0) {
      mistakesBtn.hidden = false;
      mistakesBadge.textContent = activeMistakes.length;
    } else {
      mistakesBtn.hidden = true;
    }
    updateGlobalPtUi();
  }

  function recordResult(questionId, isCorrect) {
    if (isCorrect) {
      state.streak += 1;
      if (!state.masteredIds.includes(questionId)) state.masteredIds.push(questionId);
      state.mistakeIds = state.mistakeIds.filter(id => id !== questionId);
    } else {
      state.streak = 0;
      if (!state.mistakeIds.includes(questionId)) state.mistakeIds.push(questionId);
    }
    saveState();
  }

  function haptic(ms) {
    try {
      if (navigator.vibrate) navigator.vibrate(ms || 8);
    } catch {
      // ignore on unsupported browsers
    }
  }

  function switchTab(tabId) {
    closeVocabPopover();
    const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
    tabs.forEach(tab => {
      const selected = tab.id === tabId;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(tab.dataset.panel);
      if (panel) panel.hidden = !selected;
      if (selected && window.innerWidth > 768) {
        tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    });
    if (window.innerWidth <= 768) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      haptic(8);
    }
  }

  function initTabs() {
    const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => switchTab(tab.id));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = tabs[(idx + 1) % tabs.length];
          switchTab(next.id);
          next.focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = tabs[(idx - 1 + tabs.length) % tabs.length];
          switchTab(prev.id);
          prev.focus();
        }
      });
    });

    document.getElementById('hero-start-quiz').addEventListener('click', () => switchTab('tab-practice'));
    document.getElementById('hero-start-exam').addEventListener('click', () => {
      switchTab('tab-exam');
      startExam('10A');
    });

    document.getElementById('audio-speed-btn').addEventListener('click', (e) => {
      audioSlow = !audioSlow;
      e.currentTarget.setAttribute('aria-pressed', String(audioSlow));
      document.getElementById('audio-speed-label').textContent = audioSlow ? 'Slow 0.7x' : 'Normal';
      const shortLbl = document.getElementById('audio-speed-short');
      if (shortLbl) shortLbl.textContent = audioSlow ? '0.7x' : '1x';
      haptic(8);
    });

    document.getElementById('global-pt-btn').addEventListener('click', () => {
      state.showPt = !state.showPt;
      saveState();
      // Re-render current views to immediately show/hide translations
      renderGuide();
      renderReadingLab();
      renderFlashcards();
      renderCheatSheetContent();
      // Sync any currently visible feedback PT boxes
      document.querySelectorAll('.pt-box').forEach(b => { b.hidden = !state.showPt; });
      document.querySelectorAll('[data-pt-toggle]').forEach(btn => {
        btn.textContent = state.showPt ? '🌐 Ocultar PT' : '🌐 Traduzir para Português';
      });
    });
  }

  // ==================== QUICK NOTES MODAL (<dialog>) ====================
  function renderCheatSheetContent() {
    const body = document.getElementById('cheatsheet-body');
    const irrRows = GUIDE.irregularVerbs.map(v =>
      `<tr><td><strong>${v.base}</strong></td><td>${v.past}</td><td><strong style="color:var(--coral)">${v.pp}</strong></td>${state.showPt ? `<td>${v.pt}</td>` : ''}</tr>`
    ).join('');

    body.innerHTML = `
      <div class="cs-block">
        <h2>🧩 Phrasal Verbs: Sandwich vs Superglue</h2>
        <p style="margin:0;font-size:0.9rem;">
          • <strong>Inseparable (NEVER separate):</strong> <code>look for</code>, <code>look after</code>, <code>get on with</code>, <code>look forward to</code>.<br>
          • <strong>Separable (pronoun ALWAYS in the middle!):</strong> <code>turn it off</code>, <code>put them on</code>, <code>call her back</code>, <code>pick you up</code>, <code>fill it in</code>, <code>look it up</code>, <code>give it back</code>, <code>try them on</code>, <code>take them off</code>.
        </p>
        ${renderPtToggleBlock('<strong>Supercola (nunca separam):</strong> look for, look after, get on with. <strong>Sanduíche (pronome no meio):</strong> turn it off, put them on, call her back, pick you up.', 'cs-pv', true)}
      </div>
      <div class="cs-block">
        <h2>🏃 Prepositions of Movement</h2>
        <p style="margin:0;font-size:0.9rem;">
          • <strong>across</strong> (road, river, field) vs <strong>through</strong> (tunnel, park, forest).<br>
          • <strong>into / out of</strong> (+ noun) vs <strong>in / out</strong> (no noun after: <em>Come in!</em>).<br>
          • <strong>along</strong> (following a street) • <strong>past</strong> (go by without stopping) • <strong>towards</strong> (in the direction of) • <strong>turn round</strong> (go back).
        </p>
        ${renderPtToggleBlock('<strong>across</strong> = atravessar superfície aberta; <strong>through</strong> = passar por dentro; <strong>into/out of</strong> = com o lugar depois; <strong>in/out</strong> = sem lugar depois.', 'cs-mov', true)}
      </div>
      <div class="cs-block">
        <h2>🌍 Countries & People</h2>
        <p style="margin:0;font-size:0.9rem;">
          • <strong>Add -s:</strong> the Americans, the Belgians, the Italians, the Brazilians, the Russians, the Argentinians.<br>
          • <strong>NO -s (hissing endings):</strong> the Irish, the English, the Spanish, the French, the Chinese, the Japanese, the Swiss, the Dutch, the Swedish.<br>
          • <strong>Special ⭐:</strong> Poland → <strong>the Poles</strong> | Turkey → <strong>the Turks</strong>.
        </p>
      </div>
      <div class="cs-block">
        <h2>🔊 The 3 Exam Sounds</h2>
        <p style="margin:0;font-size:0.9rem;">
          • <strong>/dʒ/ (jazz):</strong> apologize, Argentina, energetic, Japanese, German, Belgian.<br>
          • <strong>/tʃ/ (chess):</strong> China, watch, <strong>questionnaire ⭐</strong>, Dutch, cheese, chocolate.<br>
          • <strong>/ʃ/ (shower):</strong> information, Swedish, relationship, Spanish, invention, musician, Russia.
        </p>
      </div>
      <div class="cs-block">
        <h2>🔦 Irregular Verbs (3rd Form for the Passive)</h2>
        <div class="guide-table-wrap">
          <table class="guide-table">
            <thead><tr><th>Base</th><th>Past Simple</th><th>Past Participle (Passive!)</th>${state.showPt ? '<th>PT</th>' : ''}</tr></thead>
            <tbody>${irrRows}</tbody>
          </table>
        </div>
      </div>
    `;
    bindPtToggles(body);
  }

  function initCheatSheet() {
    const dialog = document.getElementById('cheatsheet-dialog');
    const openBtn = document.getElementById('open-cheatsheet-btn');
    renderCheatSheetContent();
    openBtn.addEventListener('click', () => {
      renderCheatSheetContent();
      dialog.showModal();
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
      dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e)) dialog.close(); });
    }
  }

  // ==================== TAB 1: STUDY GUIDE ====================
  function renderGuide() {
    const ch = getActiveChapter();
    const nav = document.getElementById('guide-nav');
    const body = document.getElementById('guide-body');

    if (!ch.builtin) {
      nav.innerHTML = `
        <button type="button" class="guide-nav-btn active">
          <span class="guide-nav-icon">📘</span>
          <span>
            <span class="guide-nav-badge">${escapeHtml(ch.badge)}</span>
            <span class="guide-nav-title">${escapeHtml(ch.title)}</span>
          </span>
        </button>
      `;

      const rules = ch.rules || [];
      const rulesHtml = rules.length === 0
        ? `<div class="callout amber"><div class="callout-title">No study rules yet in this chapter</div><div>Go to <strong>➕ Chapters & Upload</strong> to add rule cards, questions, flashcards, or import a JSON pack!</div></div>`
        : `<div class="rule-cards-grid">${rules.map((it, iIdx) => {
            const uid = `cg-${ch.id}-${iIdx}`;
            const ptParts = [it.defPt ? `<strong>${escapeHtml(it.defPt)}</strong>` : '', it.exPt ? `<em>${escapeHtml(it.exPt)}</em>` : ''].filter(Boolean).join('<br>');
            return `
              <div class="rule-card">
                <div class="rule-card-top">
                  <span class="rule-word">${escapeHtml(it.en)}</span>
                  <div class="rule-card-actions">
                    ${it.audio ? `<button type="button" class="btn-audio-inline" data-speak="${escapeHtml(it.audio)}">🔊 Listen</button>` : ''}
                  </div>
                </div>
                <div class="rule-pt">${escapeHtml(it.defEn)}</div>
                ${it.exEn ? `<p class="rule-example-en">${annotateVocab(formatBold(it.exEn), [it.en])}</p>` : ''}
                ${ptParts ? renderPtToggleBlock(ptParts, uid, true) : ''}
              </div>
            `;
          }).join('')}</div>`;

      body.innerHTML = `
        <div class="guide-header">
          <span class="eyebrow">${escapeHtml(ch.badge)}</span>
          <h3>📘 ${escapeHtml(ch.title)}</h3>
          <p style="margin:0;color:var(--ink-muted)">${escapeHtml(ch.subtitle)}</p>
        </div>
        <div class="guide-section">
          <h4>Key Grammar & Vocabulary Notes</h4>
          ${rulesHtml}
        </div>
        <div class="guide-cta-bar">
          <span style="font-weight:700">${(ch.questions || []).length} quiz questions & ${(ch.flashcards || []).length} flashcards ready!</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-outline" id="custom-go-add">➕ Add More Items</button>
            ${(ch.questions || []).length > 0 ? `<button type="button" class="btn-primary" id="custom-practice-now">🎯 Practice This Chapter →</button>` : ''}
          </div>
        </div>
      `;

      body.querySelectorAll('[data-speak]').forEach(btn => {
        btn.addEventListener('click', () => speakEnglish(btn.dataset.speak));
      });
      bindPtToggles(body);
      const goAdd = body.querySelector('#custom-go-add');
      if (goAdd) goAdd.addEventListener('click', () => switchTab('tab-chapters'));
      const pracNow = body.querySelector('#custom-practice-now');
      if (pracNow) pracNow.addEventListener('click', () => {
        selectedTopic = 'all';
        renderTopicGrid();
        switchTab('tab-practice');
        startPracticeSession('all');
      });
      return;
    }

    nav.innerHTML = GUIDE.modules.map(m => `
      <button type="button" class="guide-nav-btn ${m.id === activeGuideId ? 'active' : ''}" data-guide-id="${m.id}">
        <span class="guide-nav-icon">${m.icon}</span>
        <span>
          <span class="guide-nav-badge">${m.badge}</span>
          <span class="guide-nav-title">${m.title}</span>
        </span>
      </button>
    `).join('');

    nav.querySelectorAll('.guide-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeGuideId = btn.dataset.guideId;
        renderGuide();
      });
    });

    const mod = GUIDE.modules.find(m => m.id === activeGuideId) || GUIDE.modules[0];

    const sectionsHtml = mod.sections.map((sec, sIdx) => {
      let content = '';
      if (sec.type === 'cards') {
        content = `<div class="rule-cards-grid">${sec.items.map((it, iIdx) => {
          const uid = `g-${mod.id}-${sIdx}-${iIdx}`;
          const ptCombined = `<strong>${escapeHtml(it.defPt)}</strong><br><em>${escapeHtml(it.exPt)}</em>`;
          return `
            <div class="rule-card">
              <div class="rule-card-top">
                <span class="rule-word">${it.en}</span>
                <div class="rule-card-actions">
                  ${it.audio ? `<button type="button" class="btn-audio-inline" data-speak="${escapeHtml(it.audio)}">🔊 Listen</button>` : ''}
                </div>
              </div>
              <div class="rule-pt">${escapeHtml(it.defEn)}</div>
              <p class="rule-example-en">${annotateVocab(formatBold(it.exEn), [it.en])}</p>
              ${renderPtToggleBlock(ptCombined, uid, true)}
            </div>
          `;
        }).join('')}</div>`;
      } else if (sec.type === 'versus') {
        const uid = `v-${mod.id}-${sIdx}`;
        const ptHtml = `<strong>${sec.left.word}:</strong> ${sec.left.meaningPt}<br><strong>${sec.right.word}:</strong> ${sec.right.meaningPt}`;
        content = `
          <div class="versus-grid">
            <div class="versus-box left">
              <div class="versus-word">${sec.left.word}</div>
              <div><strong>${sec.left.meaningEn}</strong></div>
              <ul>${sec.left.examples.map(e => `<li>${e}</li>`).join('')}</ul>
            </div>
            <div class="versus-box right">
              <div class="versus-word">${sec.right.word}</div>
              <div><strong>${sec.right.meaningEn}</strong></div>
              <ul>${sec.right.examples.map(e => `<li>${e}</li>`).join('')}</ul>
            </div>
          </div>
          ${renderPtToggleBlock(ptHtml, uid, false)}
        `;
      } else if (sec.type === 'callout') {
        const uid = `c-${mod.id}-${sIdx}`;
        content = `
          <div class="callout ${sec.tone || ''}">
            <div class="callout-title">${sec.titleEn}</div>
            <div>${sec.bodyEn}</div>
            ${renderPtToggleBlock(`<strong>${sec.titlePt}</strong> ${sec.bodyPt}`, uid, false)}
          </div>
        `;
      } else if (sec.type === 'table') {
        const uid = `t-${mod.id}-${sIdx}`;
        content = `
          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead><tr>${sec.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
              <tbody>${sec.rows.map(r => `<tr>${r.map((cell, i) => `<td>${i === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
          ${sec.notePt ? renderPtToggleBlock(sec.notePt, uid, false) : ''}
        `;
      } else if (sec.type === 'bullets') {
        const uid = `b-${mod.id}-${sIdx}`;
        const ptList = sec.items.map(i => `• ${i.pt}`).join('<br>');
        content = `
          <ul class="guide-bullets">${sec.items.map(i => `<li>${i.en}</li>`).join('')}</ul>
          ${renderPtToggleBlock(ptList, uid, false)}
        `;
      } else if (sec.type === 'stressList') {
        content = `<div class="stress-demo-grid">${sec.words.map(w => {
          const full = w.syllables.join('');
          const chips = w.syllables.map((s, idx) =>
            idx === w.stress ? `<span class="syl-strong">${s.toUpperCase()}</span>` : `<span>${s}</span>`
          ).join('·');
          return `<button type="button" class="stress-demo-chip" data-speak="${escapeHtml(full)}" title="Click to listen to ${full}">🔊 ${chips}</button>`;
        }).join('')}</div>`;
      }

      return `<div class="guide-section"><h4>${sec.heading}</h4>${content}</div>`;
    }).join('');

    const topicMap = {
      movement: 'movement',
      phrasal: 'phrasal_order',
      passive: 'passive',
      countries: 'countries',
      pronunciation: 'pron_sound'
    };

    body.innerHTML = `
      <div class="guide-header">
        <span class="eyebrow">${mod.badge}</span>
        <h3>${mod.icon} ${mod.title}</h3>
        <p style="margin:0;color:var(--ink-muted)">${mod.subtitle}</p>
        <div class="guide-intro">
          💡 ${mod.introEn}
          ${renderPtToggleBlock(`<strong>${mod.titlePt}:</strong> ${mod.introPt}`, `intro-${mod.id}`, false)}
        </div>
      </div>
      ${sectionsHtml}
      <div class="guide-cta-bar">
        <span style="font-weight:700">Ready to test yourself on this topic?</span>
        <button type="button" class="btn-primary" id="guide-practice-this">🎯 Practice ${mod.title} →</button>
      </div>
    `;

    body.querySelectorAll('[data-speak]').forEach(btn => {
      btn.addEventListener('click', () => speakEnglish(btn.dataset.speak));
    });
    bindPtToggles(body);

    document.getElementById('guide-practice-this').addEventListener('click', () => {
      selectedTopic = topicMap[mod.id] || 'all';
      renderTopicGrid();
      switchTab('tab-practice');
      startPracticeSession(selectedTopic);
    });
  }

  // ==================== SHARED QUESTION RENDERER ====================
  function categoryLabel(cat) {
    const found = TOPICS.find(t => t.id === cat);
    return found ? `${found.icon} ${found.title}` : cat;
  }

  function renderInteractiveQuestion(container, q, opts) {
    const { hardMode, instantFeedback, onAnswered, nextLabel, extraAction } = opts;
    let answered = false;

    const examBadge = q.exam === '10A'
      ? 'File Test 10A'
      : q.exam === '10B'
        ? 'File Test 10B'
        : q.exam === 'GENERATED'
          ? '🎲 Auto-Generated'
          : 'Book / Extra';

    const excludeVocab = [
      q.answer,
      q.word,
      q.referenceWord,
      ...(q.options || []),
      ...(q.accepted || []),
      ...(q.choices || [])
    ];

    if (q.type === 'mcq' || q.type === 'sound') {
      const shuffledOptions = q.options.some(o => o.includes('Both options'))
        ? q.options
        : shuffle(q.options);
      const promptHtml = q.type === 'sound' ? q.prompt : annotateVocab(q.prompt, excludeVocab);
      const hasTips = promptHtml.includes('class="vocab-tip"');

      container.innerHTML = `
        <div class="q-instruction">
          <span>${q.type === 'sound' ? '🎧 PRONUNCIATION — CHOOSE THE RIGHT SOUND' : '✅ CHOOSE THE CORRECT ANSWER'}</span>
          <span>${examBadge}</span>
        </div>
        <div class="q-prompt">${promptHtml}</div>
        ${hasTips ? `<div class="vocab-hint-bar">💡 Click any dotted word to see what it means</div>` : ''}
        ${q.type === 'sound' ? `
          <div class="sound-row">
            <span class="phoneme-pill">${q.phoneme}</span>
            <button type="button" class="btn-audio-inline" id="q-speak-ref">🔊 Listen: "${q.referenceWord}"</button>
          </div>
        ` : ''}
        <div class="options-stack">
          ${shuffledOptions.map((opt, idx) => `
            <div style="display:flex;gap:8px;align-items:stretch;">
              <button type="button" class="option-btn" style="flex:1" data-opt="${escapeHtml(opt)}">
                <span><strong>${String.fromCharCode(65 + idx)}.</strong> ${escapeHtml(opt)}</span>
                <span class="opt-status"></span>
              </button>
              ${q.type === 'sound' && !opt.startsWith('/') ? `<button type="button" class="btn-outline" style="padding:0 12px" data-speak-opt="${escapeHtml(opt)}" title="Listen to ${opt}">🔊</button>` : ''}
            </div>
          `).join('')}
        </div>
        <div id="q-feedback-slot"></div>
      `;

      const refBtn = container.querySelector('#q-speak-ref');
      if (refBtn) refBtn.addEventListener('click', () => speakEnglish(q.referenceWord));
      container.querySelectorAll('[data-speak-opt]').forEach(b => {
        b.addEventListener('click', () => speakEnglish(b.dataset.speakOpt));
      });

      container.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const picked = btn.dataset.opt;
          const isCorrect = picked === q.answer;

          if (instantFeedback) {
            container.querySelectorAll('.option-btn').forEach(b => {
              b.disabled = true;
              if (b.dataset.opt === q.answer) {
                b.classList.add('correct');
                b.querySelector('.opt-status').textContent = '✓';
              } else if (b === btn && !isCorrect) {
                b.classList.add('wrong');
                b.querySelector('.opt-status').textContent = '✕';
              }
            });
            showFeedback(container.querySelector('#q-feedback-slot'), isCorrect, q.answer, q.explainEn, q.explainPt, nextLabel, () => onAnswered(isCorrect, picked), extraAction ? { label: extraAction.label, onClick: () => extraAction.onClick(isCorrect) } : null);
          } else {
            onAnswered(isCorrect, picked);
          }
        });
      });
    } else if (q.type === 'stress') {
      container.innerHTML = `
        <div class="q-instruction">
          <span>🥁 PRONUNCIATION — CLICK THE STRESSED SYLLABLE</span>
          <span>${examBadge}</span>
        </div>
        <div class="q-prompt" style="text-align:center">Which syllable is stressed in <strong style="color:var(--coral)">${q.word}</strong>?</div>
        <div style="text-align:center;margin-bottom:8px;">
          <button type="button" class="btn-audio-inline" id="q-speak-word">🔊 Listen to "${q.word}"</button>
        </div>
        <div class="syllable-row">
          ${q.syllables.map((syl, idx) => `
            <button type="button" class="syllable-btn" data-syl-idx="${idx}">${syl}</button>
          `).join('')}
        </div>
        <div id="q-feedback-slot"></div>
      `;

      container.querySelector('#q-speak-word').addEventListener('click', () => speakEnglish(q.word));

      container.querySelectorAll('.syllable-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const pickedIdx = Number(btn.dataset.sylIdx);
          const isCorrect = pickedIdx === q.stressIndex;
          const correctWordDisplay = q.syllables.map((s, i) => i === q.stressIndex ? s.toUpperCase() : s).join('-');

          if (instantFeedback) {
            container.querySelectorAll('.syllable-btn').forEach(b => {
              b.disabled = true;
              const bi = Number(b.dataset.sylIdx);
              if (bi === q.stressIndex) b.classList.add('correct');
              else if (bi === pickedIdx && !isCorrect) b.classList.add('wrong');
            });
            showFeedback(container.querySelector('#q-feedback-slot'), isCorrect, correctWordDisplay, q.explainEn, q.explainPt, nextLabel, () => onAnswered(isCorrect, q.syllables[pickedIdx]), extraAction ? { label: extraAction.label, onClick: () => extraAction.onClick(isCorrect) } : null);
          } else {
            onAnswered(isCorrect, q.syllables[pickedIdx]);
          }
        });
      });
    } else if (q.type === 'fill') {
      const showChips = !hardMode && Array.isArray(q.choices);
      const promptHtml = annotateVocab(q.prompt, excludeVocab);
      const hasTips = promptHtml.includes('class="vocab-tip"');
      container.innerHTML = `
        <div class="q-instruction">
          <span>⚡ COMPLETE THE PHRASAL VERB</span>
          <span>${examBadge}</span>
        </div>
        <div class="q-prompt">${promptHtml}</div>
        ${hasTips ? `<div class="vocab-hint-bar">💡 Click any dotted word to see what it means</div>` : ''}
        ${showChips ? `
          <div style="font-size:0.84rem;color:var(--ink-muted);margin-bottom:8px;">Click a word or type it below:</div>
          <div class="word-bank">
            ${shuffle(q.choices).map(ch => `<button type="button" class="word-chip" data-chip="${escapeHtml(ch)}">${escapeHtml(ch)}</button>`).join('')}
          </div>
        ` : ''}
        <form class="text-answer-row" id="fill-form">
          <input type="text" class="text-answer-input" id="fill-input" placeholder="Type the missing word..." autocomplete="off" />
          <button type="submit" class="btn-primary">Check</button>
        </form>
        <div id="q-feedback-slot"></div>
      `;

      const input = container.querySelector('#fill-input');
      const form = container.querySelector('#fill-form');

      function submitFill(val) {
        if (answered) return;
        const clean = normalizeText(val);
        if (!clean) { input.focus(); return; }
        answered = true;
        const isCorrect = (q.accepted || [q.answer]).some(a => normalizeText(a) === clean);
        input.value = val;
        input.disabled = true;
        form.querySelector('button').disabled = true;
        container.querySelectorAll('.word-chip').forEach(c => c.disabled = true);

        if (instantFeedback) {
          showFeedback(container.querySelector('#q-feedback-slot'), isCorrect, q.answer, q.explainEn, q.explainPt, nextLabel, () => onAnswered(isCorrect, val));
        } else {
          onAnswered(isCorrect, val);
        }
      }

      container.querySelectorAll('.word-chip').forEach(chip => {
        chip.addEventListener('click', () => submitFill(chip.dataset.chip));
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        submitFill(input.value);
      });
    } else if (q.type === 'passive') {
      let useTyping = Boolean(hardMode);
      let placedWords = [];
      const bank = shuffle(q.wordBank);

      const activeAnnotated = annotateVocab(escapeHtml(q.original), excludeVocab);
      const hasPassiveTips = activeAnnotated.includes('class="vocab-tip"');

      function renderPassiveInner() {
        container.innerHTML = `
          <div class="q-instruction">
            <span>🔦 COMPLETE USING PRESENT OR PAST PASSIVE</span>
            <button type="button" class="btn-ghost" id="toggle-passive-mode" style="padding:4px 10px;font-size:0.78rem;">
              ${useTyping ? '🧩 Switch to Word Blocks' : '⌨️ Switch to Typing'}
            </button>
          </div>
          <div class="q-original-box">
            <div style="font-size:0.78rem;color:var(--ink-muted);font-weight:700;margin-bottom:2px;">ACTIVE SENTENCE:</div>
            <strong>${activeAnnotated}</strong>
            ${hasPassiveTips ? `<div style="font-size:0.76rem;color:var(--ink-muted);margin-top:6px;">💡 Click any dotted word to see what it means</div>` : ''}
          </div>
          <div style="font-size:0.88rem;color:var(--ink-muted);margin-bottom:8px;">
            Rewrite in the <strong>passive</strong> (check if the original sentence is Present or Past!):
          </div>
          ${useTyping ? `
            <form class="text-answer-row" id="passive-type-form">
              <span class="starter-fixed" style="align-self:center;">${escapeHtml(q.starter)}</span>
              <input type="text" class="text-answer-input" id="passive-input" placeholder="was / were / is / are + past participle + by..." autocomplete="off" />
              <button type="submit" class="btn-primary">Check</button>
            </form>
          ` : `
            <div class="q-starter-row" id="passive-dropzone">
              <span class="starter-fixed">${escapeHtml(q.starter)}</span>
              ${placedWords.map((w, i) => `<button type="button" class="word-chip placed" data-remove-idx="${i}">${escapeHtml(w.text)} ×</button>`).join('')}
              ${placedWords.length === 0 ? `<span style="color:var(--ink-muted);font-size:0.88rem;">Click the blocks below in order...</span>` : ''}
            </div>
            <div class="word-bank" id="passive-bank">
              ${bank.map((w, i) => {
                const isUsed = placedWords.some(p => p.bankIdx === i);
                return `<button type="button" class="word-chip ${isUsed ? 'used' : ''}" data-bank-idx="${i}">${escapeHtml(w)}</button>`;
              }).join('')}
            </div>
            <div style="display:flex;gap:10px;justify-content:flex-end;">
              <button type="button" class="btn-ghost" id="passive-clear-btn">Clear</button>
              <button type="button" class="btn-primary" id="passive-check-btn" ${placedWords.length === 0 ? 'disabled' : ''}>Check Answer</button>
            </div>
          `}
          <div id="q-feedback-slot"></div>
        `;

        container.querySelector('#toggle-passive-mode').addEventListener('click', () => {
          if (answered) return;
          useTyping = !useTyping;
          placedWords = [];
          renderPassiveInner();
        });

        function checkPassive(userStr) {
          if (answered) return;
          const clean = normalizeText(userStr);
          if (!clean) return;
          answered = true;
          const isCorrect = (q.accepted || [q.answer]).some(a => normalizeText(a) === clean);

          container.querySelectorAll('button, input').forEach(el => { el.disabled = true; });
          const fullRight = `${q.starter} ${q.answer}.`;
          if (instantFeedback) {
            showFeedback(container.querySelector('#q-feedback-slot'), isCorrect, fullRight, q.explainEn, q.explainPt, nextLabel, () => onAnswered(isCorrect, `${q.starter} ${userStr}`), extraAction ? { label: extraAction.label, onClick: () => extraAction.onClick(isCorrect) } : null);
          } else {
            onAnswered(isCorrect, `${q.starter} ${userStr}`);
          }
        }

        if (useTyping) {
          const form = container.querySelector('#passive-type-form');
          const inp = container.querySelector('#passive-input');
          inp.focus();
          form.addEventListener('submit', (e) => {
            e.preventDefault();
            checkPassive(inp.value);
          });
        } else {
          container.querySelectorAll('[data-bank-idx]').forEach(btn => {
            btn.addEventListener('click', () => {
              if (answered) return;
              const bi = Number(btn.dataset.bankIdx);
              placedWords.push({ bankIdx: bi, text: bank[bi] });
              renderPassiveInner();
            });
          });
          container.querySelectorAll('[data-remove-idx]').forEach(btn => {
            btn.addEventListener('click', () => {
              if (answered) return;
              placedWords.splice(Number(btn.dataset.removeIdx), 1);
              renderPassiveInner();
            });
          });
          const clearBtn = container.querySelector('#passive-clear-btn');
          if (clearBtn) clearBtn.addEventListener('click', () => { placedWords = []; renderPassiveInner(); });
          const checkBtn = container.querySelector('#passive-check-btn');
          if (checkBtn) checkBtn.addEventListener('click', () => checkPassive(placedWords.map(p => p.text).join(' ')));
        }
      }

      renderPassiveInner();
    }
  }

  function showFeedback(slot, isCorrect, correctAnswer, explainEn, explainPt, nextLabel, onNext, extraAction) {
    const uid = `fb-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    slot.innerHTML = `
      <div class="feedback-box ${isCorrect ? 'ok' : 'err'}">
        <div class="feedback-title">${isCorrect ? '🎉 Spot on! Correct!' : '💡 Not quite — check why:'}</div>
        ${!isCorrect ? `<div style="margin-bottom:6px;"><strong>Correct answer:</strong> ${escapeHtml(correctAnswer)}</div>` : ''}
        <div style="font-size:0.93rem;">${explainEn}</div>
        ${explainPt ? renderPtToggleBlock(explainPt, uid, false) : ''}
        <div class="feedback-actions">
          ${extraAction ? `<button type="button" class="btn-outline" id="feedback-extra-btn">${extraAction.label}</button>` : ''}
          <button type="button" class="btn-primary" id="feedback-next-btn">${nextLabel || 'Next question →'}</button>
        </div>
      </div>
    `;
    bindPtToggles(slot);
    if (extraAction) {
      const exBtn = slot.querySelector('#feedback-extra-btn');
      if (exBtn) exBtn.addEventListener('click', extraAction.onClick);
    }
    const btn = slot.querySelector('#feedback-next-btn');
    btn.focus();
    btn.addEventListener('click', onNext);
  }

  // ==================== TAB 2: PRACTICE QUIZ ====================
  function getDynamicTopics() {
    const activeQs = getActiveQuestions();
    if (isUnit10Active()) return TOPICS;
    const map = new Map();
    for (const q of activeQs) {
      const cat = q.category || 'general';
      if (!map.has(cat)) {
        map.set(cat, {
          id: cat,
          icon: '📘',
          title: q.categoryLabel || cat,
          desc: `Practice questions from ${q.categoryLabel || cat}`
        });
      }
    }
    return [
      { id: 'all', icon: '🌈', title: 'All Questions Mixed', desc: `All questions in ${getActiveChapter().badge}` },
      ...Array.from(map.values())
    ];
  }

  function renderTopicGrid() {
    const grid = document.getElementById('topic-grid');
    const activeQs = getActiveQuestions();
    const topicsList = getDynamicTopics();
    if (!topicsList.some(t => t.id === selectedTopic)) selectedTopic = 'all';

    if (activeQs.length === 0) {
      grid.innerHTML = `<div class="callout amber" style="grid-column:1/-1;"><div class="callout-title">No quiz questions in this chapter yet!</div><div>Open the <strong>➕ Chapters & Upload</strong> tab to add 4-option questions or import a JSON file.</div></div>`;
      return;
    }

    grid.innerHTML = topicsList.map(t => {
      const count = t.id === 'all'
        ? activeQs.length
        : activeQs.filter(q => q.category === t.id).length;
      return `
        <button type="button" class="topic-card ${selectedTopic === t.id ? 'selected' : ''}" data-topic="${t.id}">
          <div class="topic-card-head">
            <span class="topic-icon">${t.icon}</span>
            <span class="topic-count">${count} Qs</span>
          </div>
          <div class="topic-title">${t.title}</div>
          <div class="topic-desc">${t.desc}</div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.topic-card').forEach(card => {
      card.addEventListener('click', () => {
        selectedTopic = card.dataset.topic;
        renderTopicGrid();
      });
    });
  }

  function startPracticeSession(topicId, customQuestions) {
    const countVal = document.getElementById('quiz-count-select').value;
    const hardMode = document.getElementById('quiz-hard-mode').checked;
    const activeQs = getActiveQuestions();

    let pool = customQuestions
      ? customQuestions.slice()
      : (topicId === 'all' ? activeQs.slice() : activeQs.filter(q => q.category === topicId));

    pool = shuffle(pool);
    if (!customQuestions && countVal !== 'all') {
      pool = pool.slice(0, Number(countVal));
    }

    if (pool.length === 0) return;

    pqSession = {
      topicId,
      questions: pool,
      index: 0,
      correct: 0,
      wrong: 0,
      hardMode,
      history: []
    };

    document.getElementById('practice-setup').hidden = true;
    document.getElementById('practice-summary').hidden = true;
    document.getElementById('practice-active').hidden = false;
    renderPracticeQuestion();
  }

  function renderPracticeQuestion() {
    const s = pqSession;
    const q = s.questions[s.index];
    document.getElementById('pq-category-badge').textContent = categoryLabel(q.category);
    document.getElementById('pq-counter').textContent = `${s.index + 1} / ${s.questions.length}`;
    document.getElementById('pq-correct-count').textContent = s.correct;
    document.getElementById('pq-wrong-count').textContent = s.wrong;

    const prog = document.getElementById('pq-progress');
    prog.max = s.questions.length;
    prog.value = s.index;

    const card = document.getElementById('pq-card');
    const isLast = s.index === s.questions.length - 1;

    renderInteractiveQuestion(card, q, {
      hardMode: s.hardMode,
      instantFeedback: true,
      nextLabel: isLast ? 'See Final Score 🏆' : 'Next question →',
      onAnswered: (isCorrect, userAns) => {
        recordResult(q.id, isCorrect);
        if (isCorrect) s.correct += 1;
        else s.wrong += 1;
        s.history.push({ q, isCorrect, userAns });

        s.index += 1;
        if (s.index >= s.questions.length) {
          showPracticeSummary();
        } else {
          renderPracticeQuestion();
        }
      }
    });
  }

  function showPracticeSummary() {
    const s = pqSession;
    const pct = Math.round((s.correct / s.questions.length) * 100);
    const wrongQuestions = s.history.filter(h => !h.isCorrect).map(h => h.q);

    document.getElementById('practice-active').hidden = true;
    const sumEl = document.getElementById('practice-summary');
    sumEl.hidden = false;

    const msg = pct >= 85
      ? 'Brilliant!! You are well prepared for this part of the test!'
      : pct >= 60
        ? 'Good progress! Retry the missed questions to lock them in.'
        : 'Great warm-up! Practice the mistakes below — making mistakes now means passing the exam!';

    sumEl.innerHTML = `
      <div class="summary-card">
        <div class="summary-score-hero">
          <div>
            <span class="eyebrow">SESSION COMPLETE</span>
            <h2>${msg}</h2>
            <p style="margin:6px 0 0;color:var(--ink-muted)">You got <strong>${s.correct}</strong> out of <strong>${s.questions.length}</strong> right.</p>
          </div>
          <div class="big-score">${pct}%</div>
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px;">
          ${wrongQuestions.length > 0 ? `<button type="button" class="btn-primary" id="retry-wrong-pq">🩹 Retry only my ${wrongQuestions.length} mistakes</button>` : ''}
          <button type="button" class="btn-secondary" id="new-round-pq">🔄 New round (same topic)</button>
          <button type="button" class="btn-outline" id="back-topics-pq">← Choose another topic</button>
        </div>

        <h3>Answer Review</h3>
        <div class="review-list">
          ${s.history.map((h, i) => `
            <div class="review-item ${h.isCorrect ? 'ok' : 'err'}">
              <div><strong>#${i + 1} ${h.isCorrect ? '✅' : '❌'}</strong> ${h.q.prompt || h.q.original || h.q.word}</div>
              ${!h.isCorrect ? `<div style="margin-top:4px;font-size:0.85rem;">Your answer: <em>${escapeHtml(h.userAns)}</em> • <strong>Correct:</strong> ${escapeHtml(h.q.type === 'passive' ? `${h.q.starter} ${h.q.answer}` : h.q.type === 'stress' ? h.q.syllables.map((sy, idx) => idx === h.q.stressIndex ? sy.toUpperCase() : sy).join('-') : h.q.answer)}</div>` : ''}
              <div style="margin-top:4px;color:var(--ink-muted);font-size:0.84rem;">${h.q.explainEn}</div>
              ${h.q.explainPt ? renderPtToggleBlock(h.q.explainPt, `pqrev-${i}`, true) : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `;

    bindPtToggles(sumEl);
    const retryBtn = sumEl.querySelector('#retry-wrong-pq');
    if (retryBtn) retryBtn.addEventListener('click', () => startPracticeSession(s.topicId, wrongQuestions));
    sumEl.querySelector('#new-round-pq').addEventListener('click', () => startPracticeSession(s.topicId));
    sumEl.querySelector('#back-topics-pq').addEventListener('click', () => {
      sumEl.hidden = true;
      document.getElementById('practice-setup').hidden = false;
    });
  }

  function initPractice() {
    renderTopicGrid();
    document.getElementById('start-practice-btn').addEventListener('click', () => startPracticeSession(selectedTopic));
    document.getElementById('exit-practice-btn').addEventListener('click', () => {
      document.getElementById('practice-active').hidden = true;
      document.getElementById('practice-setup').hidden = false;
    });
    document.getElementById('practice-mistakes-btn').addEventListener('click', () => {
      const missed = getActiveQuestions().filter(q => state.mistakeIds.includes(q.id));
      if (missed.length) startPracticeSession('mistakes', missed);
    });
  }

  // ==================== TAB 3: MOCK EXAMS ====================
  function renderExamSetupCards() {
    const grid = document.getElementById('exam-cards-grid');
    if (!grid) return;
    const ch = getActiveChapter();

    if (ch.builtin) {
      grid.innerHTML = `
        <div class="exam-choice-card">
          <span class="exam-tag tag-coral">OFFICIAL TEST A</span>
          <h3>File Test 10A</h3>
          <p>All 50 questions from Version A: expressing movement, phrasal verb word order, passive voice, inventions, sports, phrasal verbs, sounds, and word stress.</p>
          <ul class="exam-breakdown-list">
            <li>Grammar: 20 pts (Ex. 1, 2 & 3)</li>
            <li>Vocabulary: 20 pts (Ex. 4, 5 & 6)</li>
            <li>Pronunciation: 10 pts (Ex. 7 & 8)</li>
          </ul>
          <button type="button" class="btn-primary" data-start-exam="10A">Start File Test 10A</button>
        </div>
        <div class="exam-choice-card">
          <span class="exam-tag tag-navy">OFFICIAL TEST B</span>
          <h3>File Test 10B</h3>
          <p>Complete Version B (52 questions) with different sentences so you test real understanding instead of memorizing Version A.</p>
          <ul class="exam-breakdown-list">
            <li>Grammar: 22 questions (Ex. 1, 2 & 3)</li>
            <li>Vocabulary: 20 questions (Ex. 4, 5 & 6)</li>
            <li>Pronunciation: 10 questions (Ex. 7 & 8)</li>
          </ul>
          <button type="button" class="btn-primary" data-start-exam="10B">Start File Test 10B</button>
        </div>
        <div class="exam-choice-card">
          <span class="exam-tag tag-teal">EXTRA TEST + COUNTRIES</span>
          <h3>Super Extra Mock Test</h3>
          <p>40 fresh questions from the Student’s Book and Workbook, including <strong>Countries & Nationalities</strong>, extra passives, sports, and pronunciation traps.</p>
          <ul class="exam-breakdown-list">
            <li>Grammar & Countries: 22 questions</li>
            <li>Vocabulary & Sports: 10 questions</li>
            <li>Pronunciation: 8 questions</li>
          </ul>
          <button type="button" class="btn-secondary" data-start-exam="EXTRA">Start Extra Mock Test</button>
        </div>
      `;
    } else {
      const qs = getActiveQuestions();
      grid.innerHTML = `
        <div class="exam-choice-card">
          <span class="exam-tag tag-coral">${escapeHtml(ch.badge)} FULL TEST</span>
          <h3>${escapeHtml(ch.title)}</h3>
          <p>${qs.length > 0 ? `Take a complete timed mock test with all ${qs.length} questions from this chapter in random order.` : 'Add questions to this chapter in ➕ Chapters & Upload to unlock the mock test!'}</p>
          ${qs.length > 0 ? `<button type="button" class="btn-primary" data-start-exam="CUSTOM">Start Chapter Test (${qs.length} Qs)</button>` : `<button type="button" class="btn-outline" id="exam-go-add-btn">➕ Add Questions</button>`}
        </div>
      `;
      const addBtn = grid.querySelector('#exam-go-add-btn');
      if (addBtn) addBtn.addEventListener('click', () => switchTab('tab-chapters'));
    }

    grid.querySelectorAll('[data-start-exam]').forEach(btn => {
      btn.addEventListener('click', () => startExam(btn.dataset.startExam));
    });
  }

  function buildExamQuestions(version) {
    if (version === 'CUSTOM') {
      return shuffle(getActiveQuestions()).map(q => ({
        ...q,
        examSection: q.categoryLabel || q.category || 'Chapter Test'
      }));
    }
    const byCat = (cat, ex) => ALL_QUESTIONS.filter(q => q.category === cat && q.exam === ex);

    if (version === '10A' || version === '10B') {
      const grammar = [
        ...byCat('movement', version).map(q => ({ ...q, examSection: 'Grammar' })),
        ...byCat('phrasal_order', version).map(q => ({ ...q, examSection: 'Grammar' })),
        ...byCat('passive', version).map(q => ({ ...q, examSection: 'Grammar' }))
      ];
      const vocab = [
        ...byCat('vocab_inv', version).map(q => ({ ...q, examSection: 'Vocabulary' })),
        ...byCat('sports', version).map(q => ({ ...q, examSection: 'Vocabulary' })),
        ...byCat('vocab_pv', version).map(q => ({ ...q, examSection: 'Vocabulary' }))
      ];
      const pron = [
        ...byCat('pron_sound', version).map(q => ({ ...q, examSection: 'Pronunciation' })),
        ...byCat('pron_stress', version).map(q => ({ ...q, examSection: 'Pronunciation' }))
      ];
      return [...grammar, ...vocab, ...pron];
    }

    const pick = (cat, n) => shuffle(ALL_QUESTIONS.filter(q => q.category === cat && q.exam === 'EXTRA')).slice(0, n);
    return [
      ...pick('movement', 5).map(q => ({ ...q, examSection: 'Grammar & Countries' })),
      ...pick('phrasal_order', 5).map(q => ({ ...q, examSection: 'Grammar & Countries' })),
      ...pick('passive', 6).map(q => ({ ...q, examSection: 'Grammar & Countries' })),
      ...pick('countries', 6).map(q => ({ ...q, examSection: 'Grammar & Countries' })),
      ...pick('sports', 4).map(q => ({ ...q, examSection: 'Vocabulary' })),
      ...pick('vocab_pv', 6).map(q => ({ ...q, examSection: 'Vocabulary' })),
      ...pick('pron_sound', 4).map(q => ({ ...q, examSection: 'Pronunciation' })),
      ...pick('pron_stress', 4).map(q => ({ ...q, examSection: 'Pronunciation' }))
    ];
  }

  function startExam(version) {
    const questions = buildExamQuestions(version);
    const instant = document.getElementById('exam-instant-feedback').checked;
    const showTimer = document.getElementById('exam-timer-toggle').checked;

    examSession = {
      version,
      questions,
      index: 0,
      instant,
      startedAt: Date.now(),
      history: []
    };

    document.getElementById('exam-setup').hidden = true;
    document.getElementById('exam-summary').hidden = true;
    document.getElementById('exam-active').hidden = false;

    const timerEl = document.getElementById('exam-timer');
    timerEl.hidden = !showTimer;
    clearInterval(examTimerInterval);
    if (showTimer) {
      timerEl.textContent = '⏱ 00:00';
      examTimerInterval = setInterval(() => {
        const secs = Math.floor((Date.now() - examSession.startedAt) / 1000);
        const mm = String(Math.floor(secs / 60)).padStart(2, '0');
        const ss = String(secs % 60).padStart(2, '0');
        timerEl.textContent = `⏱ ${mm}:${ss}`;
      }, 1000);
    }

    renderExamQuestion();
  }

  function renderExamQuestion() {
    const s = examSession;
    const q = s.questions[s.index];
    document.getElementById('exam-section-badge').textContent = `${s.version} • ${q.examSection.toUpperCase()}`;
    document.getElementById('exam-counter').textContent = `${s.index + 1} / ${s.questions.length}`;
    const prog = document.getElementById('exam-progress');
    prog.max = s.questions.length;
    prog.value = s.index;

    const isLast = s.index === s.questions.length - 1;
    renderInteractiveQuestion(document.getElementById('exam-card'), q, {
      hardMode: false,
      instantFeedback: s.instant,
      nextLabel: isLast ? 'Finish & See Score Report 📊' : 'Next →',
      onAnswered: (isCorrect, userAns) => {
        recordResult(q.id, isCorrect);
        s.history.push({ q, isCorrect, userAns });
        s.index += 1;
        if (s.index >= s.questions.length) {
          finishExam();
        } else {
          renderExamQuestion();
        }
      }
    });
  }

  function finishExam() {
    clearInterval(examTimerInterval);
    const s = examSession;
    const total = s.questions.length;
    const correct = s.history.filter(h => h.isCorrect).length;
    const pct = Math.round((correct / total) * 100);
    const elapsedSec = Math.floor((Date.now() - s.startedAt) / 1000);
    const timeStr = `${Math.floor(elapsedSec / 60)}m ${elapsedSec % 60}s`;

    const sections = {};
    s.history.forEach(h => {
      const k = h.q.examSection;
      if (!sections[k]) sections[k] = { ok: 0, total: 0 };
      sections[k].total += 1;
      if (h.isCorrect) sections[k].ok += 1;
    });

    const wrongQuestions = s.history.filter(h => !h.isCorrect).map(h => h.q);

    document.getElementById('exam-active').hidden = true;
    const sumEl = document.getElementById('exam-summary');
    sumEl.hidden = false;

    const verdict = pct >= 85
      ? '🏆 Outstanding! You are ready to ace the real exam!'
      : pct >= 70
        ? '👏 Solid score! Review the red items below to get even higher.'
        : '💪 Good practice run! Check which section below needs another look.';

    sumEl.innerHTML = `
      <div class="summary-card">
        <div class="summary-score-hero">
          <div>
            <span class="eyebrow">SCORE REPORT — TEST ${s.version}</span>
            <h2>${verdict}</h2>
            <p style="margin:6px 0 0;color:var(--ink-muted)">Score: <strong>${correct} / ${total} points</strong> • Time: ${timeStr}</p>
          </div>
          <div class="big-score">${pct}%</div>
        </div>

        <div class="section-scores-grid">
          ${Object.entries(sections).map(([secName, sc]) => `
            <div class="sec-score-box">
              <div style="font-size:0.8rem;color:var(--ink-muted);font-weight:700;">${secName}</div>
              <div style="font-family:var(--font-display);font-size:1.55rem;font-weight:800;margin-top:4px;color:${sc.ok / sc.total >= 0.7 ? 'var(--teal)' : 'var(--coral)'}">${sc.ok} / ${sc.total}</div>
            </div>
          `).join('')}
        </div>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px;">
          ${wrongQuestions.length > 0 ? `<button type="button" class="btn-primary" id="exam-retry-wrong">🩹 Practice my ${wrongQuestions.length} mistakes</button>` : ''}
          <button type="button" class="btn-outline" id="exam-back-menu">← Back to Mock Exams</button>
        </div>

        <h3>Full Answer Key</h3>
        <div class="review-list">
          ${s.history.map((h, i) => `
            <div class="review-item ${h.isCorrect ? 'ok' : 'err'}">
              <div><strong>#${i + 1} [${h.q.examSection}] ${h.isCorrect ? '✅' : '❌'}</strong> ${h.q.prompt || h.q.original || h.q.word}</div>
              ${!h.isCorrect ? `<div style="margin-top:4px;font-size:0.85rem;">Your answer: <em>${escapeHtml(h.userAns)}</em> • <strong>Correct:</strong> ${escapeHtml(h.q.type === 'passive' ? `${h.q.starter} ${h.q.answer}` : h.q.type === 'stress' ? h.q.syllables.map((sy, idx) => idx === h.q.stressIndex ? sy.toUpperCase() : sy).join('-') : h.q.answer)}</div>` : ''}
              <div style="margin-top:4px;color:var(--ink-muted);font-size:0.84rem;">${h.q.explainEn}</div>
              ${h.q.explainPt ? renderPtToggleBlock(h.q.explainPt, `exrev-${i}`, true) : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `;

    bindPtToggles(sumEl);
    const retryBtn = sumEl.querySelector('#exam-retry-wrong');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        switchTab('tab-practice');
        startPracticeSession('mistakes', wrongQuestions);
      });
    }
    sumEl.querySelector('#exam-back-menu').addEventListener('click', () => {
      sumEl.hidden = true;
      document.getElementById('exam-setup').hidden = false;
    });
  }

  function initExam() {
    renderExamSetupCards();
    document.getElementById('exit-exam-btn').addEventListener('click', () => {
      clearInterval(examTimerInterval);
      document.getElementById('exam-active').hidden = true;
      document.getElementById('exam-setup').hidden = false;
    });
  }

  // ==================== TAB 4: READING LAB ====================
  function renderReadingLab() {
    const sel = document.getElementById('reading-selector');
    const artEl = document.getElementById('reading-article');
    const qCol = document.getElementById('reading-questions');
    const activeReadings = getActiveReadings();

    if (activeReadings.length === 0) {
      sel.innerHTML = '';
      artEl.innerHTML = `
        <span class="eyebrow">${escapeHtml(getActiveChapter().badge)}</span>
        <h3>No reading articles in this chapter yet</h3>
        <p style="color:var(--ink-muted)">You can include reading articles when uploading a <code>.json</code> chapter pack, or switch back to <strong>Unit 10</strong> anytime to practise the official File Test 10A/10B reading!</p>
        <button type="button" class="btn-outline" id="rd-back-u10">📚 Open Unit 10 Readings</button>
      `;
      qCol.innerHTML = '';
      const b = artEl.querySelector('#rd-back-u10');
      if (b) b.addEventListener('click', () => switchActiveChapter('unit10'));
      return;
    }

    const buttons = [];
    activeReadings.forEach(r => {
      Object.entries(r.sets || {}).forEach(([setKey, setObj]) => {
        const active = r.id === activeReadingId && setKey === activeReadingSetKey;
        buttons.push(`
          <button type="button" class="reading-pill ${active ? 'active' : ''}" data-rid="${r.id}" data-skey="${setKey}">
            📖 ${r.title} — ${setObj.label}
          </button>
        `);
      });
    });
    sel.innerHTML = buttons.join('');

    sel.querySelectorAll('.reading-pill').forEach(b => {
      b.addEventListener('click', () => {
        activeReadingId = b.dataset.rid;
        activeReadingSetKey = b.dataset.skey;
        renderReadingLab();
      });
    });

    const reading = activeReadings.find(r => r.id === activeReadingId) || activeReadings[0];
    const setObj = reading.sets[activeReadingSetKey] || Object.values(reading.sets)[0];
    const parasHtml = reading.paragraphs.map(p => {
      const processed = p.text.replace(/\[\[([^\]]+)\]\]/g, (_, word) => {
        return `<span class="glossary-word" tabindex="0" role="button" data-gword="${escapeHtml(word)}">${escapeHtml(word)}</span>`;
      });
      return `<div class="reading-para"><h4>${p.speaker}</h4><p>${processed}</p></div>`;
    }).join('');

    artEl.innerHTML = `
      <span class="eyebrow">${reading.badge}</span>
      <h3>${reading.title}</h3>
      <p class="reading-subtitle">${reading.subtitle}</p>
      <div style="margin-bottom:16px;">
        <button type="button" class="btn-audio-inline" id="reading-listen-btn">🔊 Listen to the full article</button>
      </div>
      ${parasHtml}
      <div class="glossary-toast" id="glossary-toast" hidden>
        <div id="glossary-toast-text" style="flex:1"></div>
        <button type="button" class="btn-translate-dark" id="glossary-pt-btn">🌐 PT</button>
        <button type="button" class="btn-ghost" style="color:#fff;padding:2px 8px" id="glossary-close">✕</button>
      </div>
    `;

    artEl.querySelector('#reading-listen-btn').addEventListener('click', () => {
      const fullText = reading.paragraphs.map(p => p.text).join(' ');
      speakEnglish(fullText);
    });

    const toast = artEl.querySelector('#glossary-toast');
    const toastText = artEl.querySelector('#glossary-toast-text');
    const toastPtBtn = artEl.querySelector('#glossary-pt-btn');
    let currentGlossEntry = null;
    let toastShowingPt = state.showPt;

    function updateToastDisplay() {
      if (!currentGlossEntry) return;
      const { word, entry } = currentGlossEntry;
      toastText.innerHTML = `💡 <strong>${escapeHtml(word)}</strong>: ${escapeHtml(entry.en)}${toastShowingPt ? ` <span style="color:#ffd166;">• 🇧🇷 ${escapeHtml(entry.pt)}</span>` : ''}`;
      toastPtBtn.textContent = toastShowingPt ? '🌐 Hide PT' : '🌐 PT';
    }

    toastPtBtn.addEventListener('click', () => {
      toastShowingPt = !toastShowingPt;
      updateToastDisplay();
    });
    artEl.querySelector('#glossary-close').addEventListener('click', () => { toast.hidden = true; });

    artEl.querySelectorAll('.glossary-word').forEach(span => {
      const showDef = () => {
        const w = span.dataset.gword;
        const entry = reading.glossary[w] || { en: 'Key expression from the text', pt: 'Expressão importante do texto' };
        currentGlossEntry = { word: w, entry };
        toastShowingPt = state.showPt;
        updateToastDisplay();
        toast.hidden = false;
        speakEnglish(w);
      };
      span.addEventListener('click', showDef);
      span.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showDef(); } });
    });

    const allItems = [...setObj.mcq, ...setObj.tf];
    const answeredCount = allItems.filter(it => readingAnswers[it.id]).length;
    const correctCount = allItems.filter(it => readingAnswers[it.id] === it.answer).length;

    const mcqHtml = setObj.mcq.map(item => {
      const picked = readingAnswers[item.id];
      const isOk = picked === item.answer;
      return `
        <div class="rq-card">
          <div class="rq-prompt">${item.prompt}</div>
          <div class="options-stack">
            ${item.options.map(opt => {
              let cls = '';
              if (picked) {
                if (opt === item.answer) cls = 'correct';
                else if (opt === picked) cls = 'wrong';
              }
              return `<button type="button" class="option-btn ${cls}" style="padding:10px 14px;font-size:0.9rem" data-rq-id="${item.id}" data-rq-opt="${escapeHtml(opt)}" ${picked ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
            }).join('')}
          </div>
          ${picked ? `
            <div class="rq-feedback ${isOk ? 'ok' : 'err'}">
              <strong>${isOk ? '✅ Correct!' : '❌ Not quite!'}</strong> ${item.explainEn}
              ${item.quote ? `<div style="margin-top:4px;font-style:italic;opacity:0.9">In the text: “${escapeHtml(item.quote)}”</div>` : ''}
              ${item.explainPt ? renderPtToggleBlock(item.explainPt, `rq-${item.id}`, true) : ''}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    const tfHtml = setObj.tf.map(item => {
      const picked = readingAnswers[item.id];
      const isOk = picked === item.answer;
      return `
        <div class="rq-card">
          <div class="rq-prompt">${item.prompt}</div>
          <div class="rq-tf-row">
            ${['True', 'False'].map(opt => {
              let cls = '';
              if (picked) {
                if (opt === item.answer) cls = 'correct';
                else if (opt === picked) cls = 'wrong';
              }
              return `<button type="button" class="option-btn ${cls}" data-rq-id="${item.id}" data-rq-opt="${opt}" ${picked ? 'disabled' : ''}>${opt === 'True' ? '✓ True (T)' : '✕ False (F)'}</button>`;
            }).join('')}
          </div>
          ${picked ? `
            <div class="rq-feedback ${isOk ? 'ok' : 'err'}">
              ${item.explainEn}
              ${item.explainPt ? renderPtToggleBlock(item.explainPt, `rq-${item.id}`, true) : ''}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    qCol.innerHTML = `
      <div class="rq-card" style="background:var(--ink);color:#fff;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
        <div>
          <strong>Reading Progress:</strong> ${answeredCount} / ${allItems.length} answered • ✅ ${correctCount} correct
        </div>
        ${answeredCount > 0 ? `<button type="button" class="btn-outline" id="reset-reading-btn" style="padding:6px 12px;font-size:0.8rem;">↻ Reset Reading</button>` : ''}
      </div>
      <h3 style="margin:6px 0 0;">Part 1 — Multiple Choice (A, B, C, or D)</h3>
      ${mcqHtml}
      <h3 style="margin:12px 0 0;">Part 2 — True (T) or False (F)</h3>
      ${tfHtml}
    `;

    bindPtToggles(qCol);
    qCol.querySelectorAll('[data-rq-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        readingAnswers[btn.dataset.rqId] = btn.dataset.rqOpt;
        renderReadingLab();
      });
    });

    const resetBtn = qCol.querySelector('#reset-reading-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        allItems.forEach(it => delete readingAnswers[it.id]);
        renderReadingLab();
      });
    }
  }

  // ==================== TAB 5: FLASHCARDS & WRITING ====================
  function getActiveDeckCards() {
    const allCards = getActiveFlashcards();
    if (activeDeck === 'all') return allCards;
    if (activeDeck === 'review') return allCards.filter(c => !state.knownCards.includes(c.id));
    return allCards.filter(c => c.deck === activeDeck);
  }

  function renderFlashcards() {
    const allCards = getActiveFlashcards();
    const decks = isUnit10Active()
      ? [
          { id: 'all', label: `All (${allCards.length})` },
          { id: 'review', label: `To review (${allCards.filter(c => !state.knownCards.includes(c.id)).length})` },
          { id: 'phrasal', label: '🧩 Phrasal Verbs' },
          { id: 'movement', label: '🏃 Movement' },
          { id: 'countries', label: '🌍 Countries' },
          { id: 'passive', label: '🔦 Passive' }
        ]
      : [
          { id: 'all', label: `All (${allCards.length})` },
          { id: 'review', label: `To review (${allCards.filter(c => !state.knownCards.includes(c.id)).length})` }
        ];

    if (!decks.some(d => d.id === activeDeck)) activeDeck = 'all';

    const bar = document.getElementById('deck-filter-bar');
    bar.innerHTML = decks.map(d => `
      <button type="button" class="deck-chip ${activeDeck === d.id ? 'active' : ''}" data-deck="${d.id}">${d.label}</button>
    `).join('');

    bar.querySelectorAll('.deck-chip').forEach(b => {
      b.addEventListener('click', () => {
        activeDeck = b.dataset.deck;
        fcIndex = 0;
        renderFlashcards();
      });
    });

    const cards = getActiveDeckCards();
    const cardEl = document.getElementById('flashcard-el');
    cardEl.classList.remove('flipped');

    const ptBox = document.getElementById('fc-pt-box');
    const ptBtn = document.getElementById('fc-toggle-pt');

    if (cards.length === 0) {
      document.getElementById('fc-counter').textContent = '0 cards';
      document.getElementById('fc-known-stat').textContent = `Mastered: 0 / ${allCards.length}`;
      document.getElementById('fc-tag').textContent = getActiveChapter().badge;
      document.getElementById('fc-front').textContent = allCards.length === 0 ? 'No flashcards yet' : '🎉 You mastered them all!';
      document.getElementById('fc-back').textContent = allCards.length === 0 ? 'Add cards in ➕ Chapters & Upload' : 'Well done!';
      document.getElementById('fc-example').textContent = allCards.length === 0 ? 'Or import a JSON chapter pack!' : 'Switch filter to review again.';
      ptBox.hidden = true;
      return;
    }

    if (fcIndex >= cards.length) fcIndex = 0;
    if (fcIndex < 0) fcIndex = cards.length - 1;
    const card = cards[fcIndex];
    const isKnown = state.knownCards.includes(card.id);
    const knownInActive = allCards.filter(c => state.knownCards.includes(c.id)).length;

    document.getElementById('fc-counter').textContent = `Card ${fcIndex + 1} of ${cards.length} ${isKnown ? '• ✓ Mastered' : ''}`;
    document.getElementById('fc-known-stat').textContent = `Mastered: ${knownInActive} / ${allCards.length}`;
    document.getElementById('fc-tag').textContent = card.tag;
    document.getElementById('fc-front').textContent = card.front;
    document.getElementById('fc-back').textContent = card.backEn;
    document.getElementById('fc-example').textContent = card.example;

    ptBox.textContent = `🇧🇷 ${card.backPt}`;
    ptBox.hidden = !state.showPt;
    ptBtn.textContent = state.showPt ? '🌐 Ocultar PT' : '🌐 Traduzir (PT)';
  }

  function initFlashcardsAndWriting() {
    const subFcBtn = document.getElementById('sub-flashcards-btn');
    const subWrBtn = document.getElementById('sub-writing-btn');
    const subFc = document.getElementById('sub-flashcards');
    const subWr = document.getElementById('sub-writing');

    subFcBtn.addEventListener('click', () => {
      subFcBtn.classList.add('active');
      subWrBtn.classList.remove('active');
      subFc.hidden = false;
      subWr.hidden = true;
    });

    subWrBtn.addEventListener('click', () => {
      subWrBtn.classList.add('active');
      subFcBtn.classList.remove('active');
      subWr.hidden = false;
      subFc.hidden = true;
    });

    const cardEl = document.getElementById('flashcard-el');
    let touchStartX = 0;
    let touchStartY = 0;
    let swipedRecently = false;

    cardEl.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    cardEl.addEventListener('touchend', (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 54 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        swipedRecently = true;
        fcIndex += dx < 0 ? 1 : -1;
        haptic(10);
        renderFlashcards();
        setTimeout(() => { swipedRecently = false; }, 280);
      }
    }, { passive: true });

    cardEl.addEventListener('click', (e) => {
      if (swipedRecently || e.target.closest('button')) return;
      cardEl.classList.toggle('flipped');
      haptic(6);
    });
    cardEl.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        cardEl.classList.toggle('flipped');
      }
    });

    document.getElementById('fc-toggle-pt').addEventListener('click', (e) => {
      e.stopPropagation();
      const ptBox = document.getElementById('fc-pt-box');
      const willShow = ptBox.hidden;
      ptBox.hidden = !willShow;
      e.currentTarget.textContent = willShow ? '🌐 Ocultar PT' : '🌐 Traduzir (PT)';
    });

    document.getElementById('fc-audio-front').addEventListener('click', (e) => {
      e.stopPropagation();
      const cards = getActiveDeckCards();
      if (cards[fcIndex]) speakEnglish(cards[fcIndex].front.replace('→ ?', ''));
    });

    document.getElementById('fc-audio-example').addEventListener('click', (e) => {
      e.stopPropagation();
      const cards = getActiveDeckCards();
      if (cards[fcIndex]) speakEnglish(cards[fcIndex].example);
    });

    document.getElementById('fc-prev').addEventListener('click', () => { fcIndex -= 1; renderFlashcards(); });
    document.getElementById('fc-next').addEventListener('click', () => { fcIndex += 1; renderFlashcards(); });

    document.getElementById('fc-know').addEventListener('click', () => {
      const cards = getActiveDeckCards();
      const card = cards[fcIndex];
      if (card && !state.knownCards.includes(card.id)) {
        state.knownCards.push(card.id);
        saveState();
      }
      fcIndex += 1;
      renderFlashcards();
    });

    document.getElementById('fc-review').addEventListener('click', () => {
      const cards = getActiveDeckCards();
      const card = cards[fcIndex];
      if (card) {
        state.knownCards = state.knownCards.filter(id => id !== card.id);
        saveState();
      }
      fcIndex += 1;
      renderFlashcards();
    });

    // Writing Lab
    const textarea = document.getElementById('writing-textarea');
    const badge = document.getElementById('word-counter-badge');
    textarea.value = state.writingDraft || '';

    function updateWordCount() {
      const words = textarea.value.trim() ? textarea.value.trim().split(/\s+/).length : 0;
      badge.textContent = `${words} words (goal: 100–150)`;
      badge.classList.toggle('in-range', words >= 100 && words <= 150);
      badge.classList.toggle('over-range', words > 150);
      state.writingDraft = textarea.value;
      saveState();
    }

    textarea.addEventListener('input', updateWordCount);
    updateWordCount();

    document.querySelectorAll('.chip-insert').forEach(btn => {
      btn.addEventListener('click', () => {
        const text = btn.textContent;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const val = textarea.value;
        const prefix = start > 0 && val[start - 1] !== ' ' && val[start - 1] !== '\n' ? ' ' : '';
        textarea.value = val.slice(0, start) + prefix + text + val.slice(end);
        textarea.focus();
        const pos = start + prefix.length + text.length;
        textarea.setSelectionRange(pos, pos);
        updateWordCount();
      });
    });

    document.getElementById('writing-clear-btn').addEventListener('click', () => {
      textarea.value = '';
      updateWordCount();
    });

    document.getElementById('writing-read-btn').addEventListener('click', () => {
      if (textarea.value.trim()) speakEnglish(textarea.value);
    });

    renderFlashcards();
  }

  // ==================== TAB 2.5: INFINITE GENERATOR ====================
  let infEnabledTopics = GEN ? GEN.TOPICS.map(t => t.id) : [];
  let infCurrentQ = null;

  function renderInfiniteControls() {
    if (!GEN) return;
    const row = document.getElementById('inf-topics-row');
    row.innerHTML = GEN.TOPICS.map(t => {
      const active = infEnabledTopics.includes(t.id);
      return `<button type="button" class="inf-topic-chip ${active ? 'active' : ''}" data-inf-topic="${t.id}">${t.icon} ${t.label}</button>`;
    }).join('');

    row.querySelectorAll('.inf-topic-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.infTopic;
        if (infEnabledTopics.includes(id)) {
          if (infEnabledTopics.length === 1) return; // keep at least 1 active
          infEnabledTopics = infEnabledTopics.filter(x => x !== id);
        } else {
          infEnabledTopics.push(id);
        }
        renderInfiniteControls();
        loadNextInfiniteQuestion();
      });
    });

    document.getElementById('inf-unique-count').textContent = state.seenGenKeys.length;
  }

  function loadNextInfiniteQuestion(forceTopic) {
    if (!GEN) return;
    const mcqOnly = document.getElementById('inf-mcq-only').checked;
    const seenSet = new Set(state.seenGenKeys);
    const q = GEN.generateNext({
      enabledTopics: infEnabledTopics,
      mcqOnly,
      seenKeys: seenSet,
      forceTopic: forceTopic || null
    });
    infCurrentQ = q;

    const recordGenResult = (isCorrect) => {
      if (isCorrect) state.streak += 1;
      else state.streak = 0;
      if (q.key && !state.seenGenKeys.includes(q.key)) {
        state.seenGenKeys.push(q.key);
      }
      saveState();
      document.getElementById('inf-unique-count').textContent = state.seenGenKeys.length;
    };

    renderInteractiveQuestion(document.getElementById('inf-card'), q, {
      hardMode: false,
      instantFeedback: true,
      nextLabel: 'Next Random Question →',
      extraAction: {
        label: '🔄 Same topic, new sentence',
        onClick: (isCorrect) => {
          recordGenResult(isCorrect);
          loadNextInfiniteQuestion(q.genTopic);
        }
      },
      onAnswered: (isCorrect) => {
        recordGenResult(isCorrect);
        loadNextInfiniteQuestion();
      }
    });
  }

  function initInfinite() {
    if (!GEN) return;
    renderInfiniteControls();
    loadNextInfiniteQuestion();

    document.getElementById('inf-mcq-only').addEventListener('change', () => loadNextInfiniteQuestion());
    document.getElementById('inf-skip-btn').addEventListener('click', () => loadNextInfiniteQuestion());
    document.getElementById('inf-reset-seen-btn').addEventListener('click', () => {
      state.seenGenKeys = [];
      saveState();
      document.getElementById('inf-unique-count').textContent = '0';
      loadNextInfiniteQuestion();
    });
  }

  // ==================== TAB 6: CHAPTERS & UPLOAD STUDIO ====================
  let qaMode = 'question';

  function refreshAllForChapter() {
    renderChapterSwitcher();
    renderGuide();
    renderTopicGrid();
    renderExamSetupCards();
    renderReadingLab();
    fcIndex = 0;
    activeDeck = 'all';
    renderFlashcards();
    renderChaptersStudio();
    updateTopStats();

    document.getElementById('practice-active').hidden = true;
    document.getElementById('practice-summary').hidden = true;
    document.getElementById('practice-setup').hidden = false;
    clearInterval(examTimerInterval);
    document.getElementById('exam-active').hidden = true;
    document.getElementById('exam-summary').hidden = true;
    document.getElementById('exam-setup').hidden = false;
  }

  function switchActiveChapter(id) {
    if (!CM) return;
    CM.setActiveChapterId(id);
    refreshAllForChapter();
  }

  function renderChapterSwitcher() {
    if (!CM) return;
    const sel = document.getElementById('chapter-switcher');
    if (!sel) return;
    const all = CM.getAllChapters();
    const activeId = CM.getActiveChapter().id;
    sel.innerHTML = all.map(c =>
      `<option value="${escapeHtml(c.id)}" ${c.id === activeId ? 'selected' : ''}>${c.builtin ? '📚' : '📘'} ${escapeHtml(c.badge)} — ${escapeHtml(c.title.replace(/^Unit \d+\s*[—-]\s*/i, ''))}</option>`
    ).join('');
  }

  function downloadJsonFile(filename, obj) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function renderChaptersStudio() {
    if (!CM) return;
    const all = CM.getAllChapters();
    const activeId = CM.getActiveChapter().id;
    const listEl = document.getElementById('chapter-list');

    listEl.innerHTML = all.map(ch => {
      const qCount = ch.builtin ? ALL_QUESTIONS.length : (ch.questions || []).length;
      const fcCount = ch.builtin ? GUIDE.flashcards.length : (ch.flashcards || []).length;
      const ruleCount = ch.builtin ? GUIDE.modules.length : (ch.rules || []).length;
      const dictCount = ch.builtin ? 214 : Object.keys(ch.dictionary || {}).length;
      const isAct = ch.id === activeId;
      return `
        <div class="chapter-item ${isAct ? 'active' : ''}">
          <div>
            <strong>${ch.builtin ? '📚' : '📘'} ${escapeHtml(ch.badge)} — ${escapeHtml(ch.title)}</strong>
            <div class="chapter-item-meta">${qCount} Qs • ${fcCount} cards • ${ruleCount} ${ch.builtin ? 'modules' : 'rules'} • ${dictCount} dict words</div>
          </div>
          <div class="chapter-item-actions">
            ${isAct ? `<span class="pill-badge" style="background:var(--coral);">Active</span>` : `<button type="button" class="btn-outline" style="padding:6px 11px;font-size:0.8rem;" data-ch-select="${escapeHtml(ch.id)}">Study</button>`}
            ${!ch.builtin ? `<button type="button" class="btn-ghost" style="padding:6px 9px;font-size:0.8rem;" data-ch-export="${escapeHtml(ch.id)}" title="Download JSON backup">⬇️</button>` : ''}
            ${!ch.builtin ? `<button type="button" class="btn-danger-soft" style="padding:6px 9px;font-size:0.8rem;" data-ch-delete="${escapeHtml(ch.id)}" title="Delete chapter">🗑️</button>` : ''}
          </div>
        </div>
      `;
    }).join('');

    listEl.querySelectorAll('[data-ch-select]').forEach(b => {
      b.addEventListener('click', () => {
        switchActiveChapter(b.dataset.chSelect);
        switchTab('tab-guide');
      });
    });

    listEl.querySelectorAll('[data-ch-export]').forEach(b => {
      b.addEventListener('click', () => {
        const ch = CM.loadCustomChapters().find(c => c.id === b.dataset.chExport);
        if (ch) downloadJsonFile(`${ch.id}.json`, ch);
      });
    });

    listEl.querySelectorAll('[data-ch-delete]').forEach(b => {
      b.addEventListener('click', () => {
        if (confirm('Delete this custom chapter from your browser?')) {
          CM.deleteCustomChapter(b.dataset.chDelete);
          refreshAllForChapter();
        }
      });
    });

    const targetSel = document.getElementById('quick-add-target');
    const customs = CM.loadCustomChapters();
    const todayStr = new Date().toISOString().slice(0, 10);
    const optsHtml = customs.map(c =>
      `<option value="${escapeHtml(c.id)}" ${c.id === activeId ? 'selected' : ''}>📘 ${escapeHtml(c.badge)} — ${escapeHtml(c.title)}</option>`
    ).join('');
    targetSel.innerHTML = optsHtml + `<option value="__new_today__">✨ + New Daily Pack (${todayStr})</option>`;
  }

  function renderQuickAddForm() {
    const form = document.getElementById('quick-add-form');
    if (!form) return;

    if (qaMode === 'question') {
      form.innerHTML = `
        <input type="text" id="qa-topic" placeholder="Topic name (e.g. Used to, Might, Daily Vocab)" />
        <input type="text" id="qa-prompt" placeholder="Sentence with _____ blank (e.g. Did you _____ play football?)" required />
        <div class="form-row-2">
          <input type="text" id="qa-opt0" placeholder="Option A" required />
          <input type="text" id="qa-opt1" placeholder="Option B" required />
          <input type="text" id="qa-opt2" placeholder="Option C" required />
          <input type="text" id="qa-opt3" placeholder="Option D" required />
        </div>
        <div class="form-row-2">
          <select id="qa-correct-idx">
            <option value="0">Correct answer: Option A</option>
            <option value="1">Correct answer: Option B</option>
            <option value="2">Correct answer: Option C</option>
            <option value="3">Correct answer: Option D</option>
          </select>
          <input type="text" id="qa-explain-en" placeholder="Short explanation in English (why it's right)" />
        </div>
        <input type="text" id="qa-explain-pt" placeholder="Optional Portuguese tip (for the 🌐 PT button)" />
        <div><button type="submit" class="btn-primary">+ Save 4-Option Question</button></div>
      `;
    } else if (qaMode === 'flashcard') {
      form.innerHTML = `
        <div class="form-row-2">
          <input type="text" id="qa-fc-front" placeholder="Word or expression (English)" required />
          <input type="text" id="qa-fc-tag" placeholder="Tag (e.g. Unit 11A, Phrasal Verb)" />
        </div>
        <div class="form-row-2">
          <input type="text" id="qa-fc-en" placeholder="Simple meaning in English" required />
          <input type="text" id="qa-fc-pt" placeholder="Translation in Portuguese (🇧🇷)" required />
        </div>
        <input type="text" id="qa-fc-ex" placeholder="Example sentence in English" />
        <div><button type="submit" class="btn-primary">+ Save Flashcard</button></div>
      `;
    } else if (qaMode === 'dictionary') {
      form.innerHTML = `
        <input type="text" id="qa-dict-word" placeholder="Word or expression (e.g. umbrella, on time, flatmate)" required />
        <div class="form-row-2">
          <input type="text" id="qa-dict-en" placeholder="Simple meaning in English" required />
          <input type="text" id="qa-dict-pt" placeholder="Meaning in Portuguese (🇧🇷)" required />
        </div>
        <div><button type="submit" class="btn-primary">+ Add to Dotted Dictionary</button></div>
      `;
    } else if (qaMode === 'rule') {
      form.innerHTML = `
        <input type="text" id="qa-rule-title" placeholder="Rule title (e.g. used to / didn't use to)" required />
        <input type="text" id="qa-rule-en" placeholder="Simple rule explanation in English" required />
        <input type="text" id="qa-rule-ex" placeholder="English example (use **word** for bold!)" />
        <div class="form-row-2">
          <input type="text" id="qa-rule-pt" placeholder="Portuguese explanation (optional)" />
          <input type="text" id="qa-rule-expt" placeholder="Portuguese example translation (optional)" />
        </div>
        <div><button type="submit" class="btn-primary">+ Save Study Rule Card</button></div>
      `;
    }
  }

  function initChaptersStudio() {
    if (!CM) return;
    renderChapterSwitcher();
    renderChaptersStudio();
    renderQuickAddForm();

    document.getElementById('chapter-switcher').addEventListener('change', (e) => {
      switchActiveChapter(e.target.value);
    });

    document.getElementById('create-chapter-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const badge = document.getElementById('new-ch-badge').value.trim();
      const title = document.getElementById('new-ch-title').value.trim();
      const subtitle = document.getElementById('new-ch-subtitle').value.trim();
      if (!badge || !title) return;
      const created = CM.createEmptyChapter(badge, title, subtitle || `Created on ${new Date().toISOString().slice(0, 10)}`);
      e.target.reset();
      switchActiveChapter(created.id);
    });

    const statusEl = document.getElementById('import-status-msg');
    function handleJsonImport(text) {
      try {
        const imported = CM.importJsonString(text);
        statusEl.className = 'studio-status ok';
        statusEl.textContent = `✅ Imported ${imported.length} chapter(s): "${imported[0].title}"!`;
        document.getElementById('json-paste-area').value = '';
        switchActiveChapter(imported[0].id);
      } catch (err) {
        statusEl.className = 'studio-status err';
        statusEl.textContent = `❌ Invalid JSON: ${err.message}`;
      }
    }

    document.getElementById('json-file-input').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => handleJsonImport(String(reader.result || ''));
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('import-json-paste-btn').addEventListener('click', () => {
      const txt = document.getElementById('json-paste-area').value.trim();
      if (!txt) {
        statusEl.className = 'studio-status err';
        statusEl.textContent = 'Paste a JSON chapter pack first!';
        return;
      }
      handleJsonImport(txt);
    });

    document.getElementById('copy-ai-prompt-btn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CM.AI_PROMPT_TEMPLATE);
        statusEl.className = 'studio-status ok';
        statusEl.textContent = '📋 AI Prompt copied! Paste it with any PDF/photo of your next chapter.';
      } catch {
        document.getElementById('json-paste-area').value = CM.AI_PROMPT_TEMPLATE;
        statusEl.className = 'studio-status ok';
        statusEl.textContent = '📋 Prompt placed in the box below — select & copy it!';
      }
    });

    document.getElementById('download-template-btn').addEventListener('click', () => {
      downloadJsonFile('chapter-template.json', {
        badge: 'Unit 11',
        title: 'Unit 11 — My New Chapter',
        subtitle: 'English File Pre-Intermediate',
        rules: [{ en: 'used to', defEn: 'Past habits that finished.', exEn: 'I **used to** live in Brazil.', defPt: 'Hábitos passados.', exPt: 'Eu costumava morar no Brasil.' }],
        questions: [{ category: 'grammar', categoryLabel: 'Grammar', type: 'mcq', prompt: 'Did you _____ play rugby?', options: ['use to', 'used to', 'using to', 'used'], answer: 'use to', explainEn: 'After Did, use "use to" without -d.', explainPt: 'Depois de Did, perde o -d.' }],
        flashcards: [{ front: 'used to', backEn: 'Past habit', backPt: 'Costumava', example: 'I used to hate coffee.', tag: 'Unit 11' }],
        dictionary: { uniform: { en: 'special school clothes', pt: 'uniforme' } }
      });
    });

    document.querySelectorAll('#quick-add-tabs [data-qa-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        qaMode = btn.dataset.qaMode;
        document.querySelectorAll('#quick-add-tabs [data-qa-mode]').forEach(b => b.classList.toggle('active', b === btn));
        renderQuickAddForm();
      });
    });

    document.getElementById('quick-add-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const qaStatus = document.getElementById('quick-add-status');
      let targetId = document.getElementById('quick-add-target').value;
      if (targetId === '__new_today__') {
        const today = new Date().toISOString().slice(0, 10);
        const created = CM.createEmptyChapter('Daily', `Daily Study (${today})`, 'My daily class notes & exercises');
        targetId = created.id;
        CM.setActiveChapterId(created.id);
      }

      try {
        if (qaMode === 'question') {
          const opts = [0, 1, 2, 3].map(i => document.getElementById(`qa-opt${i}`).value.trim());
          const ansIdx = Number(document.getElementById('qa-correct-idx').value);
          CM.addItemToChapter(targetId, 'question', {
            topic: document.getElementById('qa-topic').value.trim() || 'Daily Practice',
            prompt: document.getElementById('qa-prompt').value,
            options: opts,
            answer: opts[ansIdx],
            explainEn: document.getElementById('qa-explain-en').value,
            explainPt: document.getElementById('qa-explain-pt').value
          });
          qaStatus.textContent = '✅ 4-Option question added!';
        } else if (qaMode === 'flashcard') {
          CM.addItemToChapter(targetId, 'flashcard', {
            front: document.getElementById('qa-fc-front').value,
            tag: document.getElementById('qa-fc-tag').value,
            backEn: document.getElementById('qa-fc-en').value,
            backPt: document.getElementById('qa-fc-pt').value,
            example: document.getElementById('qa-fc-ex').value
          });
          qaStatus.textContent = '✅ Flashcard added!';
        } else if (qaMode === 'dictionary') {
          CM.addItemToChapter(targetId, 'dictionary', {
            word: document.getElementById('qa-dict-word').value,
            en: document.getElementById('qa-dict-en').value,
            pt: document.getElementById('qa-dict-pt').value
          });
          qaStatus.textContent = '✅ Word added to the clickable dotted dictionary!';
        } else if (qaMode === 'rule') {
          CM.addItemToChapter(targetId, 'rule', {
            en: document.getElementById('qa-rule-title').value,
            defEn: document.getElementById('qa-rule-en').value,
            exEn: document.getElementById('qa-rule-ex').value,
            defPt: document.getElementById('qa-rule-pt').value,
            exPt: document.getElementById('qa-rule-expt').value
          });
          qaStatus.textContent = '✅ Study rule added!';
        }
        qaStatus.className = 'studio-status ok';
        e.target.reset();
        refreshAllForChapter();
      } catch (err) {
        qaStatus.className = 'studio-status err';
        qaStatus.textContent = `❌ ${err.message}`;
      }
    });
  }

  // ==================== BOOT ====================
  function registerServiceWorker() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  function init() {
    initTabs();
    initVocabPopover();
    initCheatSheet();
    initChaptersStudio();
    renderGuide();
    initPractice();
    initInfinite();
    initExam();
    renderReadingLab();
    initFlashcardsAndWriting();
    updateTopStats();
    registerServiceWorker();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
