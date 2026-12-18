// English Study Lab — Clean Workspace Controller (shadcn/ui Zinc + IndexedDB Vault + Multi-Chapter)
(function () {
  'use strict';

  const STORAGE_KEY = 'unit10_study_lab_v2';
  const ALL_QUESTIONS = window.UNIT10_QUESTIONS || [];
  const GUIDE = window.UNIT10_GUIDE;
  const READINGS = window.UNIT10_READINGS || [];
  const GEN = window.UNIT10_GENERATOR;
  const DICT = window.UNIT10_DICTIONARY;
  const CM = window.CHAPTER_MANAGER;
  const VAULT = window.STUDY_VAULT;

  const BOOK_ROADMAP = [
    { num: 1, badge: 'Unit 1', title: 'Word order, Present Tenses & Describing People', builtinId: 'unit1' },
    { num: 2, badge: 'Unit 2', title: 'Past Simple, Past Continuous & Connectors' },
    { num: 3, badge: 'Unit 3', title: 'Future Plans (going to, Present Continuous)' },
    { num: 4, badge: 'Unit 4', title: 'Present Perfect (yet, just, already)' },
    { num: 5, badge: 'Unit 5', title: 'Comparatives, Superlatives & Quantifiers' },
    { num: 6, badge: 'Unit 6', title: 'Predictions (will / won’t) & Verb Review' },
    { num: 7, badge: 'Unit 7', title: 'Infinitives, Gerunds, have to & must' },
    { num: 8, badge: 'Unit 8', title: 'Should, First Conditional & Possessives' },
    { num: 9, badge: 'Unit 9', title: 'Second Conditional & Present Perfect (for/since)' },
    { num: 10, badge: 'Unit 10', title: 'Movement, Phrasal Verbs & The Passive', builtinId: 'unit10' },
    { num: 11, badge: 'Unit 11', title: 'Used to, Might & So/Neither' },
    { num: 12, badge: 'Unit 12', title: 'Past Perfect & Reported Speech' }
  ];

  const UNIT10_TOPICS = [
    { id: 'all', title: 'All Topics Mixed', desc: 'Full review across every Unit 10 topic' },
    { id: 'movement', title: 'Expressing Movement (10A)', desc: 'over, through, across, along, past, into, out of...' },
    { id: 'phrasal_order', title: 'Phrasal Verb Word Order', desc: 'turn it off vs look after her (separable vs inseparable)' },
    { id: 'passive', title: 'The Passive (10C)', desc: 'is/are/was/were + past participle' },
    { id: 'countries', title: 'Countries & Nationalities', desc: 'the Irish, the Swiss, the Dutch, the Poles, the Turks' },
    { id: 'vocab_inv', title: 'Inventions & Art Verbs', desc: 'invented, discovered, directed, designed, based on' },
    { id: 'sports', title: 'Sports Vocabulary (10A)', desc: 'Match sports to definitions + play / go / do' },
    { id: 'vocab_pv', title: 'Complete Phrasal Verbs', desc: 'turn down, fill in, find out, be over, look up, give up' },
    { id: 'pron_sound', title: 'Pronunciation: 3 Sounds', desc: '/ʃ/ shower, /tʃ/ chess, /dʒ/ jazz with audio' },
    { id: 'pron_stress', title: 'Pronunciation: Word Stress', desc: 'Click the stressed syllable in each word' }
  ];

  const VIEW_TITLES = {
    'view-home': 'Home',
    'view-unit': 'Study Unit',
    'view-infinite': 'Infinite Mix',
    'view-library': 'Materials & Uploads'
  };

  // ==================== STATE ====================
  let state = loadState();
  let audioSlow = false;
  let activeView = 'view-home';
  let activeSubTab = 'sub-guide';
  let activeGuideId = GUIDE.modules[0].id;
  let selectedTopic = 'all';
  let homeUnitFilter = 'all';
  let selectedLibraryUnitId = CM ? CM.getActiveChapter().id : 'unit1';
  let qaMode = 'question';

  let pqSession = null;
  let examSession = null;
  let examTimerInterval = null;

  let activeReadingId = READINGS[0].id;
  let activeReadingSetKey = '10A';
  let readingAnswers = {};

  let activeDeck = 'all';
  let fcIndex = 0;

  let infEnabledTopics = GEN ? GEN.TOPICS.map(t => t.id) : [];
  let cachedFilesMeta = [];
  let previewObjectUrls = [];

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
        writingDraft: typeof saved.writingDraft === 'string' ? saved.writingDraft : '',
        writingDrafts: (saved.writingDrafts && typeof saved.writingDrafts === 'object') ? saved.writingDrafts : {}
      };
    } catch {
      return { masteredIds: [], mistakeIds: [], knownCards: [], streak: 0, showPt: false, seenGenKeys: [], writingDraft: '', writingDrafts: {} };
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
    updateStatsUi();
  }

  // ==================== ACTIVE CHAPTER ACCESSORS ====================
  function getActiveChapter() {
    return CM ? CM.getActiveChapter() : { id: 'unit10', builtin: true, badge: 'Unit 10', title: 'Unit 10', subtitle: 'Pre-Intermediate' };
  }

  function isUnit10Active() {
    return getActiveChapter().id === 'unit10';
  }

  function isUnit1Active() {
    return getActiveChapter().id === 'unit1';
  }

  function isUnit2Active() {
    return getActiveChapter().id === 'unit2';
  }

  function isUnit3Active() {
    return getActiveChapter().id === 'unit3';
  }

  function isWorkHotelActive() {
    return getActiveChapter().id === 'work_hotel';
  }

  function getActiveGuide() {
    const ch = getActiveChapter();
    if (ch.getGuide) return ch.getGuide();
    return ch.id === 'unit10' ? GUIDE : null;
  }

  function getActiveQuestions() {
    const ch = getActiveChapter();
    if (ch.getQuestions) return ch.getQuestions();
    return ch.builtin ? ALL_QUESTIONS : (ch.questions || []);
  }

  function getActiveFlashcards() {
    const ch = getActiveChapter();
    if (ch.getFlashcards) return ch.getFlashcards();
    return ch.builtin ? GUIDE.flashcards : (ch.flashcards || []);
  }

  function getActiveReadings() {
    const ch = getActiveChapter();
    if (ch.getReadings) return ch.getReadings();
    return ch.builtin ? READINGS : (ch.readings || []);
  }

  // ==================== HELPERS ====================
  // Mobile-first Audio Engine: plays real MP3 via HTML5 <audio> (works on iPhone even on silent switch,
  // Android Chrome, PWA & in-app browsers) with automatic offline fallback to Web Speech API.
  let cachedVoices = [];
  let activeUtterance = null;
  let speechQueue = [];
  let audioQueue = [];
  let speechTimer = null;
  let audioSessionId = 0;

  function getTtsPlayer() {
    if (typeof document !== 'undefined') {
      const el = document.getElementById('tts-audio-player');
      if (el) return el;
    }
    if (!getTtsPlayer._fallback && typeof Audio !== 'undefined') {
      getTtsPlayer._fallback = new Audio();
      getTtsPlayer._fallback.playsInline = true;
    }
    return getTtsPlayer._fallback || null;
  }

  function loadSpeechVoices() {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
    const list = window.speechSynthesis.getVoices();
    if (list && list.length > 0) cachedVoices = list;
    return cachedVoices;
  }

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    loadSpeechVoices();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', loadSpeechVoices);
    } else {
      window.speechSynthesis.onvoiceschanged = loadSpeechVoices;
    }
  }

  function pickBestEnglishVoice() {
    const voices = loadSpeechVoices();
    if (!voices.length) return null;
    const enVoices = voices.filter(v => /^en([-_]|$)/i.test(v.lang));
    if (!enVoices.length) return null;
    const pickFrom = (arr) =>
      arr.find(v => /en[-_]IE/i.test(v.lang)) ||
      arr.find(v => /en[-_]GB/i.test(v.lang)) ||
      arr.find(v => /en[-_]US/i.test(v.lang)) ||
      arr[0];
    const localEn = enVoices.filter(v => v.localService);
    return pickFrom(localEn.length ? localEn : enVoices);
  }

  function splitLongSegment(segment, maxLen) {
    if (segment.length <= maxLen) return [segment];
    const words = segment.split(' ');
    const out = [];
    let cur = '';
    for (const w of words) {
      if (!w) continue;
      if (!cur) {
        cur = w;
      } else if (cur.length + 1 + w.length <= maxLen) {
        cur += ' ' + w;
      } else {
        out.push(cur);
        cur = w;
      }
    }
    if (cur) out.push(cur);
    return out;
  }

  function splitForMobileSpeech(text) {
    const clean = String(text || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\*\*|\[\[|\]\]/g, '')
      .replace(/_{2,}/g, ' blank ')
      .replace(/[•·→]/g, ', ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return [];
    const MAX_LEN = 155;
    if (clean.length <= MAX_LEN) return [clean];
    const parts = clean.match(/[^.!?]+[.!?]*/g) || [clean];
    const chunks = [];
    let buf = '';
    for (const p of parts) {
      const s = p.trim();
      if (!s) continue;
      if ((buf ? buf + ' ' + s : s).length <= MAX_LEN) {
        buf = buf ? buf + ' ' + s : s;
      } else {
        if (buf) {
          chunks.push(buf);
          buf = '';
        }
        if (s.length <= MAX_LEN) {
          buf = s;
        } else {
          const splitParts = splitLongSegment(s, MAX_LEN);
          chunks.push(...splitParts.slice(0, -1));
          buf = splitParts[splitParts.length - 1];
        }
      }
    }
    if (buf) chunks.push(buf);
    return chunks;
  }

  function buildTtsMp3Url(chunk, lang) {
    return `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${lang}&q=${encodeURIComponent(chunk)}`;
  }

  function stopAllAudio() {
    clearTimeout(speechTimer);
    audioQueue = [];
    speechQueue = [];
    activeUtterance = null;
    const player = getTtsPlayer();
    if (player) {
      player.onended = null;
      player.onerror = null;
      player.onloadedmetadata = null;
      try { player.pause(); } catch {}
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending) {
        try { synth.cancel(); } catch {}
      }
    }
  }

  function speakNextNativeChunk(sessionId) {
    if (sessionId !== audioSessionId || !speechQueue.length) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    const chunk = speechQueue.shift();
    const utter = new SpeechSynthesisUtterance(chunk);
    const voice = pickBestEnglishVoice();
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = 'en-GB';
    }
    utter.rate = audioSlow ? 0.74 : 0.96;
    utter.pitch = 1.0;
    utter.volume = 1.0;

    // Keep strong reference so mobile browsers never GC mid-speech
    activeUtterance = utter;

    utter.onend = () => {
      if (sessionId !== audioSessionId) return;
      if (speechQueue.length) speakNextNativeChunk(sessionId);
      else activeUtterance = null;
    };
    utter.onerror = () => {
      if (sessionId !== audioSessionId) return;
      speechQueue = [];
      activeUtterance = null;
    };

    try {
      if (synth.paused) synth.resume();
      synth.speak(utter);
    } catch {}
  }

  function speakWithNativeTts(chunks, sessionId) {
    if (sessionId !== audioSessionId || !chunks.length) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;
    speechQueue = chunks.slice();
    if (synth.speaking || synth.pending) {
      try { synth.cancel(); } catch {}
      speechTimer = setTimeout(() => {
        if (sessionId !== audioSessionId) return;
        if (synth.paused) synth.resume();
        speakNextNativeChunk(sessionId);
      }, 60);
    } else {
      if (synth.paused) synth.resume();
      speakNextNativeChunk(sessionId);
    }
  }

  function playNextMp3Chunk(sessionId, lang = 'en-IE') {
    if (sessionId !== audioSessionId || !audioQueue.length) return;
    const player = getTtsPlayer();
    if (!player) {
      speakWithNativeTts(audioQueue.slice(), sessionId);
      audioQueue = [];
      return;
    }

    const chunk = audioQueue.shift();
    const url = buildTtsMp3Url(chunk, lang);
    const rate = audioSlow ? 0.78 : 1.0;
    let handledFailure = false;

    const handleFailure = () => {
      if (handledFailure || sessionId !== audioSessionId) return;
      handledFailure = true;
      player.onended = null;
      player.onerror = null;
      player.onloadedmetadata = null;
      if (lang === 'en-IE') {
        audioQueue.unshift(chunk);
        playNextMp3Chunk(sessionId, 'en-GB');
      } else {
        const remaining = [chunk, ...audioQueue];
        audioQueue = [];
        speakWithNativeTts(remaining, sessionId);
      }
    };

    player.onended = () => {
      if (sessionId !== audioSessionId) return;
      if (audioQueue.length) {
        playNextMp3Chunk(sessionId, lang);
      }
    };
    player.onerror = handleFailure;
    player.onloadedmetadata = () => {
      if (sessionId !== audioSessionId) return;
      try { player.playbackRate = audioSlow ? 0.78 : 1.0; } catch {}
    };

    try {
      player.defaultPlaybackRate = rate;
      player.playbackRate = rate;
      if (player.src === url) {
        player.currentTime = 0;
      } else {
        player.src = url;
      }
      // Must be called synchronously inside the user's click gesture on mobile!
      const p = player.play();
      if (p && typeof p.catch === 'function') {
        p.catch((err) => {
          if (sessionId !== audioSessionId) return;
          if (err && err.name === 'AbortError') return;
          handleFailure();
        });
      }
    } catch {
      handleFailure();
    }
  }

  function speakEnglish(text) {
    const chunks = splitForMobileSpeech(text);
    if (!chunks.length) return;

    audioSessionId += 1;
    const sessionId = audioSessionId;
    stopAllAudio();

    const isOnline = typeof navigator === 'undefined' ? true : navigator.onLine !== false;
    const player = getTtsPlayer();

    if (isOnline && player) {
      audioQueue = chunks.slice();
      playNextMp3Chunk(sessionId, 'en-IE');
    } else {
      speakWithNativeTts(chunks, sessionId);
    }
  }

  function normalizeText(str) {
    return String(str || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/[.,!?"]/g, '').replace(/\s+/g, ' ').trim();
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
    return escapeHtml(s)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
      .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  }

  function formatRich(s) {
    return String(s || '')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
      .replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  }

  function annotateVocab(html, excludeList) {
    return DICT ? DICT.annotateHtml(html, excludeList) : html;
  }

  function renderPtToggleBlock(ptHtml, uid, compact) {
    const hiddenAttr = state.showPt ? '' : 'hidden';
    const btnLabel = state.showPt ? 'Hide PT' : (compact ? 'PT' : 'Translate to Portuguese');
    return `
      <div class="pt-toggle-wrap">
        <button type="button" class="btn-translate" data-pt-toggle="${uid}">${btnLabel}</button>
        <div class="pt-box" id="pt-${uid}" ${hiddenAttr}>
          <span class="pt-box-label">PT</span>${ptHtml}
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
        btn.textContent = willShow ? 'Hide PT' : 'Translate to Portuguese';
      });
    });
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
    if (activeVocabTrigger === triggerEl && !pop.hidden) { closeVocabPopover(); return; }
    if (activeVocabTrigger) activeVocabTrigger.classList.remove('active-tip');
    activeVocabTrigger = triggerEl;
    triggerEl.classList.add('active-tip');

    currentPopoverWord = triggerEl.textContent.trim();
    document.getElementById('vp-word').textContent = currentPopoverWord;
    document.getElementById('vp-en').textContent = entry.en;
    document.getElementById('vp-pt').textContent = `PT: ${entry.pt}`;

    vocabOpenedAt = Date.now();
    pop.hidden = false;

    if (window.innerWidth <= 900) {
      pop.style.left = '';
      pop.style.top = '';
      return;
    }

    const rect = triggerEl.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    const margin = 12;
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
      if (!pop.hidden && !e.target.closest('#vocab-popover') && Date.now() - vocabOpenedAt > 220) {
        closeVocabPopover();
      }
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !pop.hidden) closeVocabPopover(); });
    window.addEventListener('scroll', () => {
      if (!pop.hidden && window.innerWidth > 900 && Date.now() - vocabOpenedAt > 300) closeVocabPopover();
    }, { passive: true });
    window.addEventListener('resize', () => {
      if (!pop.hidden && window.innerWidth > 900) closeVocabPopover();
    }, { passive: true });
  }

  // ==================== NAVIGATION (PRIMARY VIEWS + UNIT SUB-TABS) ====================
  function switchView(viewId) {
    closeVocabPopover();
    activeView = viewId;
    document.querySelectorAll('main > section[role="tabpanel"]').forEach(sec => {
      sec.hidden = sec.id !== viewId;
    });
    document.querySelectorAll('.nav-item, .mobile-nav-btn').forEach(btn => {
      btn.setAttribute('aria-selected', String(btn.dataset.view === viewId));
    });
    const ch = getActiveChapter();
    document.getElementById('topbar-crumb').textContent = viewId === 'view-unit'
      ? `${ch.badge} · ${ch.title.replace(/^Unit \d+\s*[—-]\s*/i, '')}`
      : (VIEW_TITLES[viewId] || 'Study Lab');

    if (viewId === 'view-home') renderHomeDashboard();
    if (viewId === 'view-library') renderLibraryView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function switchUnitSubTab(subId) {
    activeSubTab = subId;
    document.querySelectorAll('#unit-subtabs .seg-btn').forEach(btn => {
      btn.setAttribute('aria-selected', String(btn.dataset.sub === subId));
    });
    document.querySelectorAll('.unit-subpanel').forEach(panel => {
      panel.hidden = panel.id !== subId;
    });
  }

  function initNavigation() {
    document.querySelectorAll('.nav-item, .mobile-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });

    document.querySelectorAll('#unit-subtabs .seg-btn').forEach(btn => {
      btn.addEventListener('click', () => switchUnitSubTab(btn.dataset.sub));
    });

    document.getElementById('sidebar-new-unit-btn').addEventListener('click', () => switchView('view-library'));
    document.getElementById('home-upload-btn').addEventListener('click', () => switchView('view-library'));
    document.getElementById('home-new-chapter-btn').addEventListener('click', () => switchView('view-library'));
    document.getElementById('home-start-mix').addEventListener('click', () => switchView('view-infinite'));
    document.getElementById('home-open-unit').addEventListener('click', () => { switchView('view-unit'); switchUnitSubTab('sub-guide'); });
    document.getElementById('home-open-exam').addEventListener('click', () => { switchView('view-unit'); switchUnitSubTab('sub-exam'); });
    document.getElementById('unit-open-files-btn').addEventListener('click', () => {
      selectedLibraryUnitId = getActiveChapter().id;
      switchView('view-library');
    });

    document.getElementById('audio-speed-btn').addEventListener('click', () => {
      audioSlow = !audioSlow;
      document.getElementById('audio-speed-label').textContent = audioSlow ? '0.7x' : '1.0x';
      const player = getTtsPlayer();
      if (player) {
        const rate = audioSlow ? 0.78 : 1.0;
        try {
          player.defaultPlaybackRate = rate;
          player.playbackRate = rate;
        } catch {}
      }
    });

    document.getElementById('global-pt-btn').addEventListener('click', () => {
      state.showPt = !state.showPt;
      saveState();
      renderGuide();
      renderReadingLab();
      renderFlashcards();
      renderCheatSheetContent();
      document.querySelectorAll('.pt-box').forEach(b => { b.hidden = !state.showPt; });
      document.querySelectorAll('[data-pt-toggle]').forEach(btn => {
        btn.textContent = state.showPt ? 'Hide PT' : 'Translate to Portuguese';
      });
    });
  }

  // ==================== STATS & CHAPTER SWITCHING ====================
  function updateStatsUi() {
    const ch = getActiveChapter();
    const activeQs = getActiveQuestions();
    const activeIds = new Set(activeQs.map(q => q.id));
    const total = activeQs.length;
    const mastered = state.masteredIds.filter(id => activeIds.has(id)).length;

    document.getElementById('streak-count').textContent = state.streak;
    document.getElementById('mastered-count').textContent = mastered;
    document.getElementById('total-q-count').textContent = total;
    document.getElementById('sidebar-mastery-text').textContent = `${mastered} / ${total}`;

    const prog = document.getElementById('overall-progress');
    prog.max = total || 1;
    prog.value = mastered;

    const stamp = document.getElementById('brand-stamp');
    if (stamp) stamp.textContent = 'A2';

    // Unit header
    document.getElementById('unit-view-badge').textContent = ch.badge;
    document.getElementById('unit-view-sub').textContent = ch.subtitle || 'CEFR A2 · Pre-Intermediate';
    document.getElementById('unit-view-title').textContent = ch.title;

    const unitFiles = cachedFilesMeta.filter(f => f.unitId === ch.id).length;
    document.getElementById('unit-files-count').textContent = unitFiles;

    // Mistakes badge
    const activeMistakes = state.mistakeIds.filter(id => activeIds.has(id));
    const mBtn = document.getElementById('practice-mistakes-btn');
    if (activeMistakes.length > 0) {
      mBtn.hidden = false;
      document.getElementById('mistakes-badge').textContent = activeMistakes.length;
    } else {
      mBtn.hidden = true;
    }

    // Global PT toggle button
    const ptBtn = document.getElementById('global-pt-btn');
    ptBtn.setAttribute('aria-pressed', String(state.showPt));
    document.getElementById('global-pt-label').textContent = state.showPt ? 'EN + PT' : 'English';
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

  function renderChapterSwitcher() {
    if (!CM) return;
    const all = CM.getAllChapters();
    const activeCh = CM.getActiveChapter();
    const activeId = activeCh.id;
    const sel = document.getElementById('chapter-switcher');
    sel.innerHTML = all.map(c => {
      const qCount = c.getQuestions ? c.getQuestions().length : (c.questions || []).length;
      const statusTag = qCount > 0 ? `(${qCount} Qs)` : '(Soon)';
      return `<option value="${escapeHtml(c.id)}" ${c.id === activeId ? 'selected' : ''}>${escapeHtml(c.badge)} ${statusTag} — ${escapeHtml(c.title.replace(/^Unit \d+\s*[—-]\s*/i, ''))}</option>`;
    }).join('');

    const mobLabel = document.getElementById('mobile-unit-btn-label');
    if (mobLabel) mobLabel.textContent = activeCh.badge;

    const strip = document.getElementById('mobile-unit-strip');
    if (strip) {
      strip.innerHTML = all.map(c => {
        const qCount = c.getQuestions ? c.getQuestions().length : (c.questions || []).length;
        const isAct = c.id === activeId;
        const shortLabel = c.id === 'work_hotel' ? 'Jobs' : c.badge.replace(/^Unit\s+/i, 'U');
        return `<button type="button" class="unit-strip-pill ${isAct ? 'active' : ''} ${qCount === 0 ? 'soon-pill' : ''}" data-strip-unit="${escapeHtml(c.id)}">
          ${qCount > 0 ? '<span class="ready-dot" aria-hidden="true"></span>' : ''}
          <span>${escapeHtml(shortLabel)}</span>
        </button>`;
      }).join('') + `<button type="button" class="unit-strip-pill add-pill" id="strip-add-unit-btn">+ Pack</button>`;

      strip.querySelectorAll('[data-strip-unit]').forEach(btn => {
        btn.addEventListener('click', () => switchActiveChapter(btn.dataset.stripUnit));
      });
      const addBtn = strip.querySelector('#strip-add-unit-btn');
      if (addBtn) addBtn.addEventListener('click', () => switchView('view-library'));
    }
  }

  function renderUnitPickerContent() {
    if (!CM) return;
    const body = document.getElementById('unit-picker-body');
    if (!body) return;
    const all = CM.getAllChapters();
    const activeId = CM.getActiveChapter().id;

    body.innerHTML = `
      <div class="unit-picker-list">
        ${all.map(u => {
          const qs = u.getQuestions ? u.getQuestions() : (u.questions || []);
          const fcCount = u.getFlashcards ? u.getFlashcards().length : (u.flashcards || []).length;
          const uIds = new Set(qs.map(q => q.id));
          const mastered = state.masteredIds.filter(id => uIds.has(id)).length;
          const isAct = u.id === activeId;
          const isReady = qs.length > 0;
          return `
            <button type="button" class="unit-picker-item ${isAct ? 'active' : ''}" data-pick-unit="${escapeHtml(u.id)}">
              <div class="unit-picker-head">
                <span class="badge ${isAct ? 'badge-primary' : ''}">${escapeHtml(u.badge)}</span>
                <span class="badge ${isAct || isReady ? 'badge-ok' : ''}">${isAct ? 'Active ✓' : (isReady ? `Ready · ${qs.length} Qs` : 'Coming soon')}</span>
              </div>
              <div class="unit-picker-title">${escapeHtml(u.title.replace(/^Unit \d+\s*[—-]\s*/i, ''))}</div>
              ${isReady ? `
                <div class="unit-picker-meta">
                  <span>${qs.length} Qs</span>
                  <span>·</span>
                  <span>${fcCount} cards</span>
                  <span>·</span>
                  <span>${mastered}/${qs.length} done</span>
                </div>
                <progress value="${mastered}" max="${qs.length || 1}"></progress>
              ` : `
                <div class="unit-picker-meta"><span>Attach PDFs/photos or add questions anytime</span></div>
              `}
            </button>
          `;
        }).join('')}
      </div>
      <button type="button" class="btn-outline" id="up-new-unit-btn" style="width:100%">+ Upload PDFs / Add Custom Pack</button>
    `;

    const dialog = document.getElementById('unit-picker-dialog');
    body.querySelectorAll('[data-pick-unit]').forEach(btn => {
      btn.addEventListener('click', () => {
        const pickedId = btn.dataset.pickUnit;
        switchActiveChapter(pickedId);
        if (dialog && dialog.open) dialog.close();
        if (activeView === 'view-home' || activeView === 'view-infinite') {
          switchView('view-unit');
        } else if (activeView === 'view-library') {
          renderLibraryView();
        }
      });
    });

    const newBtn = body.querySelector('#up-new-unit-btn');
    if (newBtn) {
      newBtn.addEventListener('click', () => {
        if (dialog && dialog.open) dialog.close();
        switchView('view-library');
      });
    }
  }

  function switchActiveChapter(id) {
    if (!CM) return;
    CM.setActiveChapterId(id);
    selectedLibraryUnitId = id;
    refreshAllForChapter();
  }

  function refreshAllForChapter() {
    renderChapterSwitcher();
    renderHomeDashboard();
    renderGuide();
    renderTopicGrid();
    renderExamSetupCards();
    renderReadingLab();
    fcIndex = 0;
    activeDeck = 'all';
    renderFlashcards();
    renderWritingLab();
    renderCheatSheetContent();
    updateStatsUi();

    document.getElementById('practice-active').hidden = true;
    document.getElementById('practice-summary').hidden = true;
    document.getElementById('practice-setup').hidden = false;
    clearInterval(examTimerInterval);
    document.getElementById('exam-active').hidden = true;
    document.getElementById('exam-summary').hidden = true;
    document.getElementById('exam-setup').hidden = false;
  }

  // ==================== VIEW 1: HOME DASHBOARD ====================
  async function syncVaultMeta() {
    if (!VAULT) return;
    cachedFilesMeta = await VAULT.getAllFilesMeta();
    updateStatsUi();
    if (activeView === 'view-home') renderHomeDashboard();
  }

  function renderHomeDashboard() {
    const ch = getActiveChapter();
    const activeQs = getActiveQuestions();
    const activeIds = new Set(activeQs.map(q => q.id));
    const mastered = state.masteredIds.filter(id => activeIds.has(id)).length;

    document.getElementById('kpi-active-unit').textContent = ch.badge;
    document.getElementById('kpi-active-sub').textContent = ch.title.replace(/^Unit \d+\s*[—-]\s*/i, '');
    document.getElementById('kpi-mastered').textContent = mastered;
    document.getElementById('kpi-total-qs').textContent = `of ${activeQs.length} in unit`;
    document.getElementById('kpi-streak').textContent = state.streak;
    document.getElementById('kpi-files').textContent = cachedFilesMeta.length;

    document.getElementById('home-active-badge').textContent = `${ch.badge.toUpperCase()} • ACTIVE`;
    document.getElementById('home-continue-title').textContent = ch.title;
    const activeCards = getActiveFlashcards();
    document.getElementById('home-continue-desc').textContent = ch.id === 'work_hotel'
      ? `Vocabulary-first A2 guide (learn each word with audio + short sentences), ${activeQs.length} quick vocab questions, 2 easy A2 readings, and ${activeCards.length} flashcards.`
      : ch.id === 'unit1'
      ? `Complete Unit 1 study guide (1A–1C + Practical English), ${activeQs.length} questions (Student’s Book, Workbook & File Tests 1A/1B), 3 Reading articles, and ${activeCards.length} flashcards.`
      : ch.id === 'unit2'
        ? `Visual Unit 2 guide (-ed sounds /t/ /d/ /ɪd/, in/on/at Pyramid & Connectors), ${activeQs.length} questions (File Test 2A + Focus Trainer + Book), 2 Readings, and ${activeCards.length} flashcards.`
        : ch.id === 'unit3'
          ? `Clear Unit 3 guide (Airports, Going to vs Pres. Continuous, Verbs + Preps, who/which/where & Paraphrasing), ${activeQs.length} test-style questions, 2 Readings, Email Writing Lab, and ${activeCards.length} flashcards.`
          : ch.id === 'unit10'
        ? `Complete Unit 10 study guide, ${activeQs.length} exam questions (File Tests 10A & 10B), Reading Lab, and ${activeCards.length} flashcards.`
        : `${activeQs.length} quiz questions, ${activeCards.length} flashcards, and ${(ch.rules || []).length} study rules.`;

    // Units Filter & Grid (All 12 A2 Course Units + Custom Packs)
    const all = CM ? CM.getAllChapters() : [ch];
    const readyCount = all.filter(u => (u.getQuestions ? u.getQuestions().length : (u.questions || []).length) > 0).length;
    const soonCount = all.length - readyCount;

    const filterBar = document.getElementById('home-units-filter');
    if (filterBar) {
      const filters = [
        { id: 'all', label: `All (${all.length})` },
        { id: 'ready', label: `Ready (${readyCount})` },
        { id: 'soon', label: `Coming soon (${soonCount})` }
      ];
      filterBar.innerHTML = filters.map(f =>
        `<button type="button" class="unit-filter-pill ${homeUnitFilter === f.id ? 'active' : ''}" data-unit-filter="${f.id}">${f.label}</button>`
      ).join('');
      filterBar.querySelectorAll('[data-unit-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
          homeUnitFilter = btn.dataset.unitFilter;
          renderHomeDashboard();
        });
      });
    }

    const filteredUnits = all.filter(u => {
      const qLen = u.getQuestions ? u.getQuestions().length : (u.questions || []).length;
      if (homeUnitFilter === 'ready') return qLen > 0;
      if (homeUnitFilter === 'soon') return qLen === 0;
      return true;
    });

    const grid = document.getElementById('home-units-grid');
    grid.innerHTML = filteredUnits.map(u => {
      const uQs = u.getQuestions ? u.getQuestions() : (u.questions || []);
      const qCount = uQs.length;
      const isReady = qCount > 0;
      const uIds = new Set(uQs.map(q => q.id));
      const uMastered = state.masteredIds.filter(id => uIds.has(id)).length;
      const uPct = qCount > 0 ? Math.round((uMastered / qCount) * 100) : 0;
      const fcCount = u.getFlashcards ? u.getFlashcards().length : (u.flashcards || []).length;
      const fCount = cachedFilesMeta.filter(f => f.unitId === u.id).length;
      const isAct = u.id === ch.id;
      return `
        <div class="unit-card ${isAct ? 'active-unit' : ''} ${!isReady ? 'coming-soon' : ''}">
          <div class="unit-card-top">
            <span class="badge ${isAct ? 'badge-primary' : ''}">${escapeHtml(u.badge)}</span>
            <span class="badge ${isReady ? 'badge-ok' : ''}">${isAct ? 'Active' : (isReady ? 'Ready' : 'Coming soon')}</span>
          </div>
          <div>
            <h3>${escapeHtml(u.title.replace(/^Unit \d+\s*[—-]\s*/i, ''))}</h3>
            <p style="font-size:12px;color:var(--fg-muted);margin-top:4px;">${escapeHtml(u.subtitle || '')}</p>
          </div>
          ${isReady ? `
            <div class="unit-card-meta">
              <span>${qCount} questions</span>
              <span>${fcCount} flashcards</span>
              <span>${fCount} files</span>
            </div>
            <div class="unit-card-progress">
              <div class="unit-card-progress-row">
                <span>Mastery</span>
                <span>${uMastered}/${qCount} (${uPct}%)</span>
              </div>
              <progress value="${uMastered}" max="${qCount || 1}"></progress>
            </div>
            <div class="unit-card-footer">
              <button type="button" class="btn-primary btn-sm" style="flex:1" data-home-study="${escapeHtml(u.id)}">Study</button>
              <button type="button" class="btn-outline btn-sm" data-home-exam="${escapeHtml(u.id)}">Exam</button>
              <button type="button" class="btn-outline btn-sm" data-home-files="${escapeHtml(u.id)}">Files (${fCount})</button>
            </div>
          ` : `
            <div class="unit-card-meta">
              <span>${fCount} saved ${fCount === 1 ? 'file' : 'files'}</span>
              <span>·</span>
              <span>Ready for PDFs & quiz pack</span>
            </div>
            <div class="unit-card-footer" style="grid-template-columns:1fr auto;">
              <button type="button" class="btn-outline btn-sm" style="flex:1" data-home-files="${escapeHtml(u.id)}">+ Upload PDF / Add</button>
              <button type="button" class="btn-ghost btn-sm" data-home-study="${escapeHtml(u.id)}">Open</button>
            </div>
          `}
        </div>
      `;
    }).join('');

    grid.querySelectorAll('[data-home-study]').forEach(btn => {
      btn.addEventListener('click', () => {
        switchActiveChapter(btn.dataset.homeStudy);
        switchView('view-unit');
        switchUnitSubTab('sub-guide');
      });
    });

    grid.querySelectorAll('[data-home-exam]').forEach(btn => {
      btn.addEventListener('click', () => {
        switchActiveChapter(btn.dataset.homeExam);
        switchView('view-unit');
        switchUnitSubTab('sub-exam');
      });
    });

    grid.querySelectorAll('[data-home-files]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedLibraryUnitId = btn.dataset.homeFiles;
        switchView('view-library');
      });
    });
  }

  // ==================== QUICK NOTES MODAL ====================
  function renderCheatSheetContent() {
    const body = document.getElementById('cheatsheet-body');
    if (isWorkHotelActive()) {
      body.innerHTML = `
        <div class="cs-block">
          <h2>Urgent Kitchen Calls (Kitchen Porter)</h2>
          <p style="font-size:13px;color:var(--fg-secondary);">
            • <strong>“Behind!” / “Behind you!”</strong> — Walking behind a colleague<br>
            • <strong>“Hot! Coming through!”</strong> — Carrying hot pans/food<br>
            • <strong>“Sharp!”</strong> — Carrying knives · <strong>“Corner!”</strong> — Turning a blind corner<br>
            • <strong>“Where does this go?”</strong> · <strong>“We’re running low on...”</strong> · <strong>FIFO</strong> (older stock in front)
          </p>
        </div>
        <div class="cs-block">
          <h2>Ireland/UK 4-Colour Cleaning System</h2>
          <p style="font-size:13px;color:var(--fg-secondary);">
            • <strong>RED:</strong> Toilets & bathroom floors · <strong>YELLOW:</strong> Bathroom sinks & mirrors<br>
            • <strong>BLUE:</strong> Bedrooms, desks, corridors, general · <strong>GREEN:</strong> Kitchens & food areas<br>
            • Always put out a <strong>Wet Floor sign</strong> & <strong>NEVER mix bleach</strong> with other chemicals!
          </p>
        </div>
        <div class="cs-block">
          <h2>Hotel Housekeeping Golden Rules</h2>
          <p style="font-size:13px;color:var(--fg-secondary);">
            • Knock firmly & say <strong>“Housekeeping!”</strong> twice before opening.<br>
            • <strong>DND (Do Not Disturb):</strong> NEVER knock or enter — log room & time.<br>
            • <strong>Checkout</strong> = full clean · <strong>Stayover</strong> = refresh clean · Always hand in <strong>Lost Property</strong>.
          </p>
        </div>
        <div class="cs-block">
          <h2>Interview Lifesaver Phrases</h2>
          <p style="font-size:13px;color:var(--fg-secondary);">
            • <em>“Sorry, could you repeat that slowly, please?”</em><br>
            • <em>“I’m reliable, punctual, a fast learner, and available to start immediately.”</em><br>
            • <em>“Could you tell me the usual shift times and if I need black non-slip shoes?”</em>
          </p>
        </div>
      `;
      bindPtToggles(body);
      return;
    }
    if (isUnit3Active()) {
      body.innerHTML = `
        <div class="cs-block">
          <h2>Airport Journey & Key Test Words (3A)</h2>
          <p style="font-size:13px;color:var(--fg-secondary);">
            • <strong>Leaving:</strong> <strong>terminal</strong> → <strong>trolley</strong> → <strong>check-in / bag drop</strong> → <strong>security check</strong> → <strong>passport control</strong> → <strong>departure lounge</strong> → <strong>gate</strong>.<br>
            • <strong>Landing:</strong> passport control → <strong>baggage reclaim</strong> → <strong>customs</strong> (nothing to declare) → <strong>arrivals</strong> (take the <strong>lift</strong> with heavy bags!).
          </p>
        </div>
        <div class="cs-block">
          <h2>Future: BE GOING TO vs PRESENT CONTINUOUS (3A & 3B)</h2>
          <p style="font-size:13px;color:var(--fg-secondary);">
            • <strong>be going to + verb:</strong> general plans/intentions (<em>One day I’m going to travel</em>) & predictions with evidence (<em>Hurry up! We’re going to miss the train!</em>).<br>
            • <strong>Present Continuous (am/is/are + -ing):</strong> fixed calendar arrangements (<em>Are you seeing Daniel tomorrow? We aren’t going away at Christmas.</em>).
          </p>
        </div>
        <div class="cs-block">
          <h2>Must-Know Verbs + Prepositions (3B)</h2>
          <p style="font-size:13px;color:var(--fg-secondary);">
            • <strong>arrive IN</strong> (city/country) ≠ <strong>arrive AT</strong> (work/airport/hotel) · <strong>wait FOR</strong> · <strong>fall IN love WITH</strong><br>
            • <strong>worry ABOUT</strong> · <strong>write TO</strong> · <strong>spend money ON</strong> · <strong>pay FOR</strong> · <strong>agree / disagree WITH</strong> · <strong>depend ON</strong> · <strong>ask FOR</strong> · <strong>listen TO</strong> · <strong>believe IN</strong> · <strong>belong TO</strong>
          </p>
        </div>
        <div class="cs-block">
          <h2>who / which / where + Paraphrasing + Letter G (3C)</h2>
          <p style="font-size:13px;color:var(--fg-secondary);">
            • <strong>somebody WHO</strong> (person) · <strong>something WHICH</strong> (thing/animal) · <strong>place/somewhere WHERE + subject</strong> (place).<br>
            • <strong>a kind of</strong> (category) · <strong>opposite of</strong> (contrary) · <strong>similar to</strong> · <strong>for example</strong> · <strong>like</strong>.<br>
            • <strong>Letter g:</strong> Silent <strong>/aɪ/</strong> (<em>sights, flight, sign</em>) · Soft <strong>/dʒ/</strong> (<em>region, general, emergency</em>) · Hard <strong>/ɡ/</strong> (<em>guide, garden, organize, gift</em>).
          </p>
        </div>
      `;
      bindPtToggles(body);
      return;
    }
    if (isUnit2Active()) {
      body.innerHTML = `
        <div class="cs-block">
          <h2>The 3 Sounds of -ED (/ɪd/, /t/, /d/)</h2>
          <p style="font-size:13px;color:var(--fg-secondary);">
            • <strong>/ɪd/ (+1 syllable):</strong> ONLY after <strong>T</strong> or <strong>D</strong> → <em>wan-ted, nee-ded, star-ted, ren-ted, de-ci-ded</em>.<br>
            • <strong>/t/ (throat STILL — no vibration):</strong> p, k, f, s, sh, ch → <em>worked, asked, booked, stopped, missed, watched</em>.<br>
            • <strong>/d/ (throat VIBRATES):</strong> all vowels & b, g, l, m, n, r, v, z → <em>called, arrived, lived, played, stayed</em>.
          </p>
        </div>
        <div class="cs-block">
          <h2>IN / ON / AT Zoom Pyramid</h2>
          <p style="font-size:13px;color:var(--fg-secondary);">
            • <strong>IN (Big / Inside):</strong> years, months, seasons, morning/afternoon/evening · countries, cities, rooms, car.<br>
            • <strong>ON (Medium / Surface):</strong> days, dates, Friday night · wall, table, balcony, floor · bus, train, plane, bike.<br>
            • <strong>AT (Exact Point):</strong> clock times, <em>at night</em>, <em>at the weekend</em>, <em>at Christmas</em> · bus stop, airport, home, work, school.
          </p>
        </div>
        <div class="cs-block">
          <h2>Connectors (2C): Cause/Result vs Contrast</h2>
          <p style="font-size:13px;color:var(--fg-secondary);">
            • <strong>because</strong> = reason (Why?) · <strong>so</strong> = result (What happened next?).<br>
            • <strong>but</strong> = contrast (middle) · <strong>although</strong> = contrast (start or middle — NEVER use <em>although</em> + <em>but</em> together!).<br>
            • Sequencers: <strong>Then / After that</strong> (NEVER just "After," alone!), <strong>Suddenly</strong>, <strong>The next day</strong>, <strong>When</strong>.
          </p>
        </div>
        <div class="cs-block">
          <h2>Past Simple vs Past Continuous</h2>
          <p style="font-size:13px;color:var(--fg-secondary);">
            • <strong>Long background movie:</strong> <code>was / were + -ing</code> · <strong>Short interruption:</strong> <code>Past Simple</code>.<br>
            • <strong>No "did" when Who/What is the subject:</strong> <em>What happened?</em> · <em>Who found them?</em>
          </p>
        </div>
      `;
      bindPtToggles(body);
      return;
    }
    if (isUnit1Active()) {
      body.innerHTML = `
        <div class="cs-block">
          <h2>Word Order in Questions (QUASI)</h2>
          <p style="font-size:13px;color:var(--fg-secondary);">
            • <strong>Formula:</strong> <code>Question word + Auxiliary + Subject + Infinitive</code><br>
            • Examples: <em>Where <strong>do you work</strong>?</em> · <em>What <strong>did you do</strong> last weekend?</em> · <em>Who <strong>is she talking</strong> to?</em><br>
            • With <strong>be</strong>, no <em>do/did</em>: <em>Where <strong>were you</strong> born?</em> · <em>Why <strong>are you</strong> late?</em>
          </p>
          ${renderPtToggleBlock('Fórmula QUASI: Palavra de pergunta + Auxiliar (do/does/did/is/are) + Sujeito + Verbo. Com o verbo BE não usa do/did!', 'cs-u1-q', true)}
        </div>
        <div class="cs-block">
          <h2>Present Simple vs Present Continuous</h2>
          <p style="font-size:13px;color:var(--fg-secondary);">
            • <strong>Present Simple (routines/facts):</strong> <em>usually, always, never, every day, at weekends</em>. Don’t forget <strong>-s/-es</strong> for he/she/it!<br>
            • <strong>Present Continuous (right now / temporary):</strong> <em>at the moment, now, look!, this week</em> (<code>am/is/are + -ing</code>).<br>
            • <strong>Stative verbs (NEVER -ing):</strong> <code>love, like, prefer, want, need, know</code> → <em>Do you prefer…?</em>
          </p>
          ${renderPtToggleBlock('Rotina = Present Simple. Agora/temporário = Present Continuous. Verbos de sentimento/preferência (prefer, love, know, want) nunca usam -ing!', 'cs-u1-p', true)}
        </div>
        <div class="cs-block">
          <h2>Prepositions of Place & Relative Clauses</h2>
          <p style="font-size:13px;color:var(--fg-secondary);">
            • <strong>Needs “of”:</strong> <code>in front of</code>, <code>on the left of</code>, <code>on the right of</code>.<br>
            • <strong>No “of”:</strong> <code>behind</code>, <code>near</code>, <code>under</code>, <code>between A and B</code> · Fixed: <code>in the middle</code>, <code>on the walls</code>.<br>
            • <strong>who</strong> (people) · <strong>which</strong> (things/animals) · <strong>where</strong> (places).
          </p>
        </div>
        <div class="cs-block">
          <h2>Key Unit 1 Opposites</h2>
          <p style="font-size:13px;color:var(--fg-secondary);">
            • <strong>generous ≠ mean</strong> · <strong>hard-working ≠ lazy</strong> · <strong>talkative ≠ quiet</strong><br>
            • <strong>funny ≠ serious</strong> · <strong>friendly ≠ unfriendly/unkind</strong> · <strong>extrovert ≠ shy</strong><br>
            • <strong>slim ≠ overweight</strong> · <strong>curly ≠ straight</strong> · <strong>bald</strong> (no hair) · <strong>medium height</strong>
          </p>
        </div>
      `;
      bindPtToggles(body);
      return;
    }

    const irrRows = GUIDE.irregularVerbs.map(v =>
      `<tr><td><strong>${v.base}</strong></td><td>${v.past}</td><td><strong>${v.pp}</strong></td>${state.showPt ? `<td>${v.pt}</td>` : ''}</tr>`
    ).join('');

    body.innerHTML = `
      <div class="cs-block">
        <h2>Phrasal Verbs: Separable vs Inseparable</h2>
        <p style="font-size:13px;color:var(--fg-secondary);">
          • <strong>Never separate:</strong> <code>look for</code>, <code>look after</code>, <code>get on with</code>, <code>look forward to</code>.<br>
          • <strong>Pronoun ALWAYS in the middle:</strong> <code>turn it off</code>, <code>put them on</code>, <code>call her back</code>, <code>pick you up</code>, <code>fill it in</code>, <code>look it up</code>.
        </p>
        ${renderPtToggleBlock('Supercola (nunca separam): look for, look after, get on with. Sanduíche (pronome no meio): turn it off, put them on, call her back.', 'cs-pv', true)}
      </div>
      <div class="cs-block">
        <h2>Prepositions of Movement</h2>
        <p style="font-size:13px;color:var(--fg-secondary);">
          • <strong>across</strong> (road, river, field) vs <strong>through</strong> (tunnel, park, forest).<br>
          • <strong>into / out of</strong> (+ noun) vs <strong>in / out</strong> (no noun after: <em>Come in!</em>).<br>
          • <strong>along</strong> (street/canal) · <strong>past</strong> (without stopping) · <strong>towards</strong> (direction) · <strong>turn round</strong> (go back).
        </p>
      </div>
      <div class="cs-block">
        <h2>Countries & People</h2>
        <p style="font-size:13px;color:var(--fg-secondary);">
          • <strong>Add -s:</strong> the Americans, the Belgians, the Italians, the Brazilians, the Russians.<br>
          • <strong>No -s:</strong> the Irish, the English, the Spanish, the French, the Chinese, the Japanese, the Swiss, the Dutch.<br>
          • <strong>Special:</strong> Poland → <strong>the Poles</strong> · Turkey → <strong>the Turks</strong>.
        </p>
      </div>
      <div class="cs-block">
        <h2>Irregular Verbs (3rd Form for Passive Voice)</h2>
        <div class="guide-table-wrap">
          <table class="guide-table">
            <thead><tr><th>Base</th><th>Past</th><th>Past Participle</th>${state.showPt ? '<th>PT</th>' : ''}</tr></thead>
            <tbody>${irrRows}</tbody>
          </table>
        </div>
      </div>
    `;
    bindPtToggles(body);
  }

  function initDialogs() {
    const csDialog = document.getElementById('cheatsheet-dialog');
    renderCheatSheetContent();
    const openCs = () => {
      renderCheatSheetContent();
      csDialog.showModal();
    };
    document.getElementById('open-cheatsheet-btn').addEventListener('click', openCs);
    const mobileCsBtn = document.getElementById('mobile-cheatsheet-btn');
    if (mobileCsBtn) mobileCsBtn.addEventListener('click', openCs);

    const upDialog = document.getElementById('unit-picker-dialog');
    const mobileUnitBtn = document.getElementById('mobile-unit-switcher-btn');
    if (mobileUnitBtn && upDialog) {
      mobileUnitBtn.addEventListener('click', () => {
        renderUnitPickerContent();
        upDialog.showModal();
      });
    }

    // Light dismiss fallback for Safari
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      document.querySelectorAll('dialog[closedby="any"]').forEach(dialog => {
        const outside = (e) => {
          const r = dialog.getBoundingClientRect();
          return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };
        let pressedOutside = false;
        dialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e); });
        dialog.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e)) dialog.close(); });
      });
    }
  }

  // ==================== STUDY GUIDE ====================
  function renderGuide() {
    const ch = getActiveChapter();
    const nav = document.getElementById('guide-nav');
    const body = document.getElementById('guide-body');

    const activeGuide = getActiveGuide();
    if (!activeGuide || !Array.isArray(activeGuide.modules)) {
      nav.innerHTML = `
        <button type="button" class="guide-nav-btn active">
          <span class="guide-nav-badge">${escapeHtml(ch.badge)}</span>
          <span class="guide-nav-title">Overview & Notes</span>
        </button>
      `;

      const rules = ch.rules || [];
      const rulesHtml = rules.length === 0
        ? `<div class="callout amber"><div class="callout-title">No study notes in this unit yet</div><div>Go to <strong>Materials & Uploads</strong> to attach your class PDFs/photos, import a quiz pack, or add rules manually.</div></div>`
        : `<div class="rule-cards-grid">${rules.map((it, iIdx) => {
            const uid = `cg-${ch.id}-${iIdx}`;
            const ptParts = [it.defPt ? `<strong>${escapeHtml(it.defPt)}</strong>` : '', it.exPt ? `<em>${escapeHtml(it.exPt)}</em>` : ''].filter(Boolean).join('<br>');
            return `
              <div class="rule-card">
                <div class="rule-card-top">
                  <span class="rule-word">${escapeHtml(it.en)}</span>
                  ${it.audio ? `<button type="button" class="btn-audio-inline" data-speak="${escapeHtml(it.audio)}">Listen</button>` : ''}
                </div>
                <div class="rule-pt">${escapeHtml(it.defEn)}</div>
                ${it.exEn ? `<p class="rule-example-en">${annotateVocab(formatBold(it.exEn), [it.en])}</p>` : ''}
                ${ptParts ? renderPtToggleBlock(ptParts, uid, true) : ''}
              </div>
            `;
          }).join('')}</div>`;

      body.innerHTML = `
        <div class="guide-header">
          <span class="badge">${escapeHtml(ch.badge)}</span>
          <h3>${escapeHtml(ch.title)}</h3>
          <p style="color:var(--fg-muted);font-size:13px;">${escapeHtml(ch.subtitle || '')}</p>
        </div>
        <div class="guide-section">
          <h4>Grammar & Vocabulary Notes</h4>
          ${rulesHtml}
        </div>
        <div class="guide-cta-bar">
          <span style="font-size:13px;color:var(--fg-muted);">${(ch.questions || []).length} questions · ${(ch.flashcards || []).length} flashcards</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-outline btn-sm" id="custom-go-add">Add Files / Items</button>
            ${(ch.questions || []).length > 0 ? `<button type="button" class="btn-primary btn-sm" id="custom-practice-now">Practice Quiz →</button>` : ''}
          </div>
        </div>
      `;

      body.querySelectorAll('[data-speak]').forEach(btn => btn.addEventListener('click', () => speakEnglish(btn.dataset.speak)));
      bindPtToggles(body);
      const goAdd = body.querySelector('#custom-go-add');
      if (goAdd) goAdd.addEventListener('click', () => { selectedLibraryUnitId = ch.id; switchView('view-library'); });
      const pracNow = body.querySelector('#custom-practice-now');
      if (pracNow) pracNow.addEventListener('click', () => { switchUnitSubTab('sub-practice'); startPracticeSession('all'); });
      return;
    }

    const modules = activeGuide.modules;
    if (!modules.some(m => m.id === activeGuideId)) activeGuideId = modules[0].id;

    nav.innerHTML = modules.map(m => `
      <button type="button" class="guide-nav-btn ${m.id === activeGuideId ? 'active' : ''}" data-guide-id="${m.id}">
        <span class="guide-nav-badge">${m.badge}</span>
        <span class="guide-nav-title">${m.title}</span>
      </button>
    `).join('');

    nav.querySelectorAll('.guide-nav-btn').forEach(btn => {
      btn.addEventListener('click', () => { activeGuideId = btn.dataset.guideId; renderGuide(); });
    });

    const mod = modules.find(m => m.id === activeGuideId) || modules[0];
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
                ${it.audio ? `<button type="button" class="btn-audio-inline" data-speak="${escapeHtml(it.audio)}">Listen</button>` : ''}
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
            <div class="versus-box">
              <div class="versus-word">${sec.left.word}</div>
              <div style="font-size:13px;">${sec.left.meaningEn}</div>
              <ul>${sec.left.examples.map(e => `<li>${e}</li>`).join('')}</ul>
            </div>
            <div class="versus-box">
              <div class="versus-word">${sec.right.word}</div>
              <div style="font-size:13px;">${sec.right.meaningEn}</div>
              <ul>${sec.right.examples.map(e => `<li>${e}</li>`).join('')}</ul>
            </div>
          </div>
          ${renderPtToggleBlock(ptHtml, uid, false)}
        `;
      } else if (sec.type === 'callout') {
        content = `
          <div class="callout ${sec.tone || ''}">
            <div class="callout-title">${formatRich(sec.titleEn)}</div>
            <div>${formatRich(sec.bodyEn)}</div>
            ${renderPtToggleBlock(`<strong>${sec.titlePt}</strong> ${sec.bodyPt}`, `c-${mod.id}-${sIdx}`, false)}
          </div>
        `;
      } else if (sec.type === 'table') {
        content = `
          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead><tr>${sec.headers.map(h => `<th>${h}</th>`).join('')}</tr></thead>
              <tbody>${sec.rows.map(r => `<tr>${r.map((cell, i) => `<td>${i === 0 ? `<strong>${formatRich(cell)}</strong>` : formatRich(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
          ${sec.notePt ? renderPtToggleBlock(sec.notePt, `t-${mod.id}-${sIdx}`, false) : ''}
        `;
      } else if (sec.type === 'bullets') {
        const ptList = sec.items.map(i => `• ${i.pt}`).join('<br>');
        content = `
          <ul class="guide-bullets">${sec.items.map(i => `<li>${annotateVocab(formatRich(i.en), [])}</li>`).join('')}</ul>
          ${renderPtToggleBlock(ptList, `b-${mod.id}-${sIdx}`, false)}
        `;
      } else if (sec.type === 'steps') {
        const stepList = Array.isArray(sec.steps) ? sec.steps : (Array.isArray(sec.items) ? sec.items : []);
        content = `
          <div class="guide-steps-list">
            ${stepList.map((st, idx) => `
              <div class="guide-step-card">
                <div class="guide-step-num">${escapeHtml(st.num || String(idx + 1))}</div>
                <div class="guide-step-body">
                  <div class="guide-step-title">${formatRich(st.titleEn || st.title || '')}</div>
                  <div class="guide-step-desc">${annotateVocab(formatRich(st.bodyEn || st.en || ''), [])}</div>
                  ${st.exampleEn ? `<div class="rule-example-en" style="margin-top:6px;">${annotateVocab(formatBold(st.exampleEn), [])}</div>` : ''}
                  ${st.pt ? renderPtToggleBlock(st.pt, `st-${mod.id}-${sIdx}-${idx}`, true) : ''}
                </div>
              </div>
            `).join('')}
          </div>
        `;
      } else if (sec.type === 'exampleBox') {
        content = `
          <div class="example-model-grid">
            ${sec.models.map((m, idx) => {
              const speakText = m.paragraphs.map(p => p.replace(/<[^>]+>/g, '').replace(/\*\*/g, '')).join(' ');
              return `
                <div class="example-model-card">
                  <div class="example-model-head">
                    <div>
                      <span class="badge" style="margin-bottom:4px;">${escapeHtml(m.badge || 'MODEL TEXT')}</span>
                      <h5>${escapeHtml(m.title)}</h5>
                    </div>
                    <button type="button" class="btn-audio-inline" data-speak="${escapeHtml(speakText)}">Listen</button>
                  </div>
                  <div class="example-model-body">
                    ${m.paragraphs.map(p => `<p>${annotateVocab(p.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>'), [])}</p>`).join('')}
                  </div>
                  ${m.pt ? renderPtToggleBlock(m.pt, `exm-${mod.id}-${sIdx}-${idx}`, false) : ''}
                </div>
              `;
            }).join('')}
          </div>
        `;
      } else if (sec.type === 'pyramid') {
        const fmtP = (s) => String(s).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
        content = `
          <div class="pyramid-stack">
            ${sec.levels.map((lv, idx) => `
              <div class="pyramid-tier tier-${idx}">
                <div class="pyramid-tier-head">
                  <span class="pyramid-word">${escapeHtml(lv.word)}</span>
                  <span class="pyramid-scope">${escapeHtml(lv.scope)}</span>
                </div>
                <div class="pyramid-cols">
                  ${lv.cols.map(col => `
                    <div class="pyramid-col">
                      <div class="pyramid-col-label">${escapeHtml(col.label)}</div>
                      <div class="pyramid-col-body">${fmtP(col.text)}</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
          ${sec.notePt ? renderPtToggleBlock(sec.notePt, `pyr-${mod.id}-${sIdx}`, false) : ''}
        `;
      } else if (sec.type === 'decisionTree') {
        content = `
          <div class="decision-grid">
            ${sec.branches.map((br, idx) => `
              <div class="decision-card tone-${br.tone || 'neutral'}">
                <div class="decision-top">
                  <span class="decision-tag">${escapeHtml(br.tag)}</span>
                  <span class="decision-result">${escapeHtml(br.result)}</span>
                </div>
                <div class="decision-rule">${formatRich(br.ruleEn)}</div>
                ${br.examples && br.examples.length ? `
                  <div class="decision-examples">
                    ${br.examples.map(ex => {
                      const speak = ex.audio || ex.text.replace(/\*\*/g, '');
                      return `<button type="button" class="decision-ex-chip" data-speak="${escapeHtml(speak)}">${formatRich(ex.text)} <span style="opacity:0.6;font-size:11px;">▶</span></button>`;
                    }).join('')}
                  </div>
                ` : ''}
                ${br.pt ? renderPtToggleBlock(br.pt, `dt-${mod.id}-${sIdx}-${idx}`, true) : ''}
              </div>
            `).join('')}
          </div>
        `;
      } else if (sec.type === 'vocabGrid') {
        content = `<div class="vocab-cards-grid">${sec.items.map((it, iIdx) => {
          const uid = `vg-${mod.id}-${sIdx}-${iIdx}`;
          const speakWord = it.audioWord || it.word;
          const speakEx = (it.exEn || '').replace(/\*\*/g, '');
          return `
            <div class="vocab-word-card">
              <div class="vocab-word-head">
                <span class="vocab-word-main">${escapeHtml(it.word)}</span>
                <button type="button" class="btn-audio-inline" data-speak="${escapeHtml(speakWord)}">Listen</button>
              </div>
              <div class="vocab-word-meaning">${formatBold(it.en)}</div>
              ${it.exEn ? `
                <div class="vocab-word-use">
                  <span>${formatBold(it.exEn)}</span>
                  <button type="button" class="btn-ghost btn-sm" style="height:26px;padding:0 8px;font-size:11px;flex-shrink:0;" data-speak="${escapeHtml(speakEx)}">▶</button>
                </div>
              ` : ''}
              ${it.pt ? renderPtToggleBlock(`<strong>${escapeHtml(it.pt)}</strong>${it.exPt ? ` · <em>${escapeHtml(it.exPt)}</em>` : ''}`, uid, true) : ''}
            </div>
          `;
        }).join('')}</div>`;
      } else if (sec.type === 'stressList') {
        content = `<div class="stress-demo-grid">${sec.words.map(w => {
          const full = w.syllables.join('');
          const chips = w.syllables.map((s, idx) => idx === w.stress ? `<span class="syl-strong">${s.toUpperCase()}</span>` : `<span>${s}</span>`).join('·');
          return `<button type="button" class="stress-demo-chip" data-speak="${escapeHtml(full)}">${chips}</button>`;
        }).join('')}</div>`;
      }
      return `<div class="guide-section"><h4>${sec.heading}</h4>${content}</div>`;
    }).join('');

    const topicMap = {
      movement: 'movement', phrasal: 'phrasal_order', passive: 'passive', countries: 'countries', pronunciation: 'pron_sound',
      u1_word_order: 'word_order', u1_present_simple: 'present_tenses', u1_present_cont: 'present_tenses',
      u1_people: 'personality', u1_clothes_preps: 'clothes', u1_practical: 'practical_english', u1_pron: 'pron_sound',
      u2_ed_pron: 'ed_sounds', u2_in_on_at: 'in_on_at', u2_connectors: 'connectors',
      u2_past_simple: 'past_tenses', u2_past_cont: 'past_tenses', u2_holidays: 'holidays_verbs',
      u3_airports: 'airports', u3_future: 'future_plans', u3_verbs_preps: 'verbs_preps',
      u3_relatives: 'relative_clauses', u3_pron: 'pron_g_stress', u3_restaurant: 'restaurant',
      wh_interview: 'interview', wh_kitchen: 'kitchen', wh_housekeeping: 'housekeeping',
      wh_cleaning: 'cleaning', wh_ireland: 'cleaning', wh_scripts: 'interview', wh_pron: 'all'
    };
    body.innerHTML = `
      <div class="guide-header">
        <span class="badge">${mod.badge}</span>
        <h3>${mod.title}</h3>
        ${mod.subtitle ? `<p class="guide-subtitle">${formatRich(mod.subtitle)}</p>` : ''}
        ${mod.introEn ? `
          <div class="guide-intro">
            <div>${formatRich(mod.introEn)}</div>
            ${mod.introPt ? renderPtToggleBlock(`<strong>${mod.titlePt || mod.title}:</strong> ${mod.introPt}`, `intro-${mod.id}`, true) : ''}
          </div>
        ` : ''}
      </div>
      ${sectionsHtml}
      <div class="guide-cta-bar">
        <span style="font-size:13px;font-weight:500;color:var(--fg-muted);">Ready to test this section?</span>
        <button type="button" class="btn-primary btn-sm" id="guide-practice-this">Practice ${mod.title} →</button>
      </div>
    `;

    body.querySelectorAll('[data-speak]').forEach(btn => btn.addEventListener('click', () => speakEnglish(btn.dataset.speak)));
    bindPtToggles(body);
    document.getElementById('guide-practice-this').addEventListener('click', () => {
      selectedTopic = topicMap[mod.id] || 'all';
      renderTopicGrid();
      switchUnitSubTab('sub-practice');
      startPracticeSession(selectedTopic);
    });
  }

  // ==================== SHARED QUESTION RENDERER ====================
  function categoryLabel(cat, q) {
    if (q && q.categoryLabel) return q.categoryLabel;
    const found = UNIT10_TOPICS.find(t => t.id === cat);
    return found ? found.title : cat;
  }

  function renderInteractiveQuestion(container, q, opts) {
    const { hardMode, instantFeedback, onAnswered, nextLabel, extraAction } = opts;
    let answered = false;

    const examBadge = q.exam === '10A' ? 'File Test 10A'
      : q.exam === '10B' ? 'File Test 10B'
      : q.exam === '1A' ? 'File Test 1A'
      : q.exam === '1B' ? 'File Test 1B'
      : q.exam === '2A' ? 'File Test 2A'
      : q.exam === 'FOCUS' ? 'Focus Trainer'
      : q.exam === 'SB_BK' ? 'Book & Booklet'
      : q.exam === 'BOOKLET' ? 'Test Booklet'
      : q.exam === 'SB_WB' ? 'Student’s Book & WB'
      : q.exam === 'WORK' ? 'Work & Hotel'
      : q.exam === 'GENERATED' ? 'Auto-Generated'
      : (q.exam || 'Practice');
    const excludeVocab = [q.answer, q.word, q.referenceWord, ...(q.options || []), ...(q.accepted || []), ...(q.choices || [])];

    if (q.type === 'mcq' || q.type === 'sound') {
      const shuffledOptions = q.options.some(o => o.includes('Both options')) ? q.options : shuffle(q.options);
      const promptHtml = q.type === 'sound' ? q.prompt : annotateVocab(q.prompt, excludeVocab);
      const hasTips = promptHtml.includes('class="vocab-tip"');

      container.innerHTML = `
        <div class="q-instruction">
          <span>${q.type === 'sound' ? 'Pronunciation · Choose the matching sound' : 'Multiple Choice · Select one answer'}</span>
          <span class="badge">${escapeHtml(examBadge)}</span>
        </div>
        <div class="q-prompt">${promptHtml}</div>
        ${hasTips ? `<div class="vocab-hint-bar">Click any dotted word to view its meaning</div>` : ''}
        ${q.type === 'sound' ? `
          <div class="sound-row">
            <span class="phoneme-pill">${q.phoneme}</span>
            <button type="button" class="btn-audio-inline" id="q-speak-ref">Listen: "${q.referenceWord}"</button>
          </div>
        ` : ''}
        <div class="options-stack">
          ${shuffledOptions.map((opt, idx) => `
            <div style="display:flex;gap:8px;align-items:stretch;">
              <button type="button" class="option-btn" style="flex:1" data-opt="${escapeHtml(opt)}">
                <span><strong style="font-family:var(--font-mono);margin-right:6px;">${String.fromCharCode(65 + idx)}.</strong>${escapeHtml(opt)}</span>
                <span class="opt-status"></span>
              </button>
              ${q.type === 'sound' && !opt.startsWith('/') ? `<button type="button" class="btn-outline" style="height:auto;" data-speak-opt="${escapeHtml(opt)}" title="Listen">Listen</button>` : ''}
            </div>
          `).join('')}
        </div>
        <div id="q-feedback-slot"></div>
      `;

      const refBtn = container.querySelector('#q-speak-ref');
      if (refBtn) refBtn.addEventListener('click', () => speakEnglish(q.referenceWord));
      container.querySelectorAll('[data-speak-opt]').forEach(b => b.addEventListener('click', () => speakEnglish(b.dataset.speakOpt)));

      container.querySelectorAll('.option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const picked = btn.dataset.opt;
          const isCorrect = picked === q.answer;
          if (instantFeedback) {
            container.querySelectorAll('.option-btn').forEach(b => {
              b.disabled = true;
              if (b.dataset.opt === q.answer) { b.classList.add('correct'); b.querySelector('.opt-status').textContent = '✓'; }
              else if (b === btn && !isCorrect) { b.classList.add('wrong'); b.querySelector('.opt-status').textContent = '✕'; }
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
          <span>Pronunciation · Click the stressed syllable</span>
          <span class="badge">${escapeHtml(examBadge)}</span>
        </div>
        <div class="q-prompt" style="text-align:center">Which syllable is stressed in <strong>${q.word}</strong>?</div>
        <div style="text-align:center;margin-bottom:8px;">
          <button type="button" class="btn-audio-inline" id="q-speak-word">Listen to "${q.word}"</button>
        </div>
        <div class="syllable-row">
          ${q.syllables.map((syl, idx) => `<button type="button" class="syllable-btn" data-syl-idx="${idx}">${syl}</button>`).join('')}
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
          <span>Complete the Phrasal Verb</span>
          <span class="badge">${escapeHtml(examBadge)}</span>
        </div>
        <div class="q-prompt">${promptHtml}</div>
        ${hasTips ? `<div class="vocab-hint-bar">Click any dotted word to view its meaning</div>` : ''}
        ${showChips ? `<div class="word-bank">${shuffle(q.choices).map(ch => `<button type="button" class="word-chip" data-chip="${escapeHtml(ch)}">${escapeHtml(ch)}</button>`).join('')}</div>` : ''}
        <form class="text-answer-row" id="fill-form">
          <input type="text" class="text-answer-input" id="fill-input" placeholder="Type the missing word..." autocomplete="off" />
          <button type="submit" class="btn-primary btn-lg">Check</button>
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
      container.querySelectorAll('.word-chip').forEach(chip => chip.addEventListener('click', () => submitFill(chip.dataset.chip)));
      form.addEventListener('submit', (e) => { e.preventDefault(); submitFill(input.value); });
    } else if (q.type === 'passive') {
      let useTyping = Boolean(hardMode);
      let placedWords = [];
      const bank = shuffle(q.wordBank);
      const activeAnnotated = annotateVocab(escapeHtml(q.original), excludeVocab);
      const hasPassiveTips = activeAnnotated.includes('class="vocab-tip"');

      function renderPassiveInner() {
        const isRe = Boolean(q.isReorder);
        container.innerHTML = `
          <div class="q-instruction">
            <span>${isRe ? 'Word Order · Put the words in the correct order' : 'Passive Voice · Present or Past'}</span>
            <button type="button" class="btn-outline btn-sm" id="toggle-passive-mode">
              ${useTyping ? 'Use Word Blocks' : 'Switch to Typing'}
            </button>
          </div>
          <div class="q-original-box">
            <div style="font-size:11px;font-family:var(--font-mono);color:var(--fg-muted);margin-bottom:4px;">${isRe ? 'SCRAMBLED WORDS' : 'ACTIVE SENTENCE'}</div>
            <strong>${activeAnnotated}</strong>
            ${hasPassiveTips ? `<div style="font-size:12px;color:var(--fg-muted);margin-top:6px;">Click any dotted word to view its meaning</div>` : ''}
          </div>
          ${useTyping ? `
            <form class="text-answer-row" id="passive-type-form">
              ${q.starter ? `<span class="starter-fixed" style="align-self:center;">${escapeHtml(q.starter)}</span>` : ''}
              <input type="text" class="text-answer-input" id="passive-input" placeholder="${isRe ? 'Type the full question in order...' : 'was / were / is / are + past participle + by...'}" autocomplete="off" />
              <button type="submit" class="btn-primary btn-lg">Check</button>
            </form>
          ` : `
            <div class="q-starter-row">
              ${q.starter ? `<span class="starter-fixed">${escapeHtml(q.starter)}</span>` : ''}
              ${placedWords.map((w, i) => `<button type="button" class="word-chip placed" data-remove-idx="${i}">${escapeHtml(w.text)} ×</button>`).join('')}
              ${placedWords.length === 0 ? `<span style="color:var(--fg-muted);font-size:13px;">Click the blocks below in order...</span>` : ''}
            </div>
            <div class="word-bank">
              ${bank.map((w, i) => {
                const isUsed = placedWords.some(p => p.bankIdx === i);
                return `<button type="button" class="word-chip ${isUsed ? 'used' : ''}" data-bank-idx="${i}">${escapeHtml(w)}</button>`;
              }).join('')}
            </div>
            <div style="display:flex;gap:8px;justify-content:flex-end;">
              <button type="button" class="btn-ghost btn-sm" id="passive-clear-btn">Clear</button>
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
          const fullRight = q.starter ? `${q.starter} ${q.answer}.` : q.answer;
          const userDisplay = q.starter ? `${q.starter} ${userStr}` : userStr;
          if (instantFeedback) {
            showFeedback(container.querySelector('#q-feedback-slot'), isCorrect, fullRight, q.explainEn, q.explainPt, nextLabel, () => onAnswered(isCorrect, userDisplay), extraAction ? { label: extraAction.label, onClick: () => extraAction.onClick(isCorrect) } : null);
          } else {
            onAnswered(isCorrect, userDisplay);
          }
        }

        if (useTyping) {
          const form = container.querySelector('#passive-type-form');
          const inp = container.querySelector('#passive-input');
          inp.focus();
          form.addEventListener('submit', (e) => { e.preventDefault(); checkPassive(inp.value); });
        } else {
          container.querySelectorAll('[data-bank-idx]').forEach(btn => {
            btn.addEventListener('click', () => { if (!answered) { placedWords.push({ bankIdx: Number(btn.dataset.bankIdx), text: bank[Number(btn.dataset.bankIdx)] }); renderPassiveInner(); } });
          });
          container.querySelectorAll('[data-remove-idx]').forEach(btn => {
            btn.addEventListener('click', () => { if (!answered) { placedWords.splice(Number(btn.dataset.removeIdx), 1); renderPassiveInner(); } });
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
        <div class="feedback-title">${isCorrect ? 'Correct' : 'Incorrect'}</div>
        ${!isCorrect ? `<div style="margin-bottom:6px;font-size:13px;"><strong>Answer:</strong> ${escapeHtml(correctAnswer)}</div>` : ''}
        <div style="font-size:13px;">${explainEn}</div>
        ${explainPt ? renderPtToggleBlock(explainPt, uid, false) : ''}
        <div class="feedback-actions">
          ${extraAction ? `<button type="button" class="btn-outline btn-sm" id="feedback-extra-btn">${extraAction.label}</button>` : ''}
          <button type="button" class="btn-primary btn-sm" id="feedback-next-btn">${nextLabel || 'Next →'}</button>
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

  // ==================== PRACTICE QUIZ ====================
  function getDynamicTopics() {
    const activeQs = getActiveQuestions();
    if (isUnit10Active()) return UNIT10_TOPICS;
    const map = new Map();
    for (const q of activeQs) {
      const cat = q.category || 'general';
      if (!map.has(cat)) {
        map.set(cat, { id: cat, title: q.categoryLabel || cat, desc: `Practice questions from ${q.categoryLabel || cat}` });
      }
    }
    return [{ id: 'all', title: 'All Questions Mixed', desc: `All questions in ${getActiveChapter().badge}` }, ...Array.from(map.values())];
  }

  function renderTopicGrid() {
    const grid = document.getElementById('topic-grid');
    const activeQs = getActiveQuestions();
    const topicsList = getDynamicTopics();
    if (!topicsList.some(t => t.id === selectedTopic)) selectedTopic = 'all';

    if (activeQs.length === 0) {
      grid.innerHTML = `<div class="callout amber" style="grid-column:1/-1;"><div class="callout-title">No quiz questions in this unit yet</div><div>Go to <strong>Materials & Uploads</strong> to import a quiz pack or add questions manually.</div></div>`;
      return;
    }

    grid.innerHTML = topicsList.map(t => {
      const count = t.id === 'all' ? activeQs.length : activeQs.filter(q => q.category === t.id).length;
      return `
        <button type="button" class="topic-card ${selectedTopic === t.id ? 'selected' : ''}" data-topic="${t.id}">
          <div class="topic-card-head">
            <span class="topic-title">${t.title}</span>
            <span class="topic-count">${count} Qs</span>
          </div>
          <div class="topic-desc">${t.desc}</div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.topic-card').forEach(card => {
      card.addEventListener('click', () => { selectedTopic = card.dataset.topic; renderTopicGrid(); });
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
    if (!customQuestions && countVal !== 'all') pool = pool.slice(0, Number(countVal));
    if (pool.length === 0) return;

    pqSession = { topicId, questions: pool, index: 0, correct: 0, wrong: 0, hardMode, history: [] };
    document.getElementById('practice-setup').hidden = true;
    document.getElementById('practice-summary').hidden = true;
    document.getElementById('practice-active').hidden = false;
    renderPracticeQuestion();
  }

  function renderPracticeQuestion() {
    const s = pqSession;
    const q = s.questions[s.index];
    document.getElementById('pq-category-badge').textContent = categoryLabel(q.category, q);
    document.getElementById('pq-counter').textContent = `${s.index + 1} / ${s.questions.length}`;
    document.getElementById('pq-correct-count').textContent = s.correct;
    document.getElementById('pq-wrong-count').textContent = s.wrong;

    const prog = document.getElementById('pq-progress');
    prog.max = s.questions.length;
    prog.value = s.index;

    const isLast = s.index === s.questions.length - 1;
    renderInteractiveQuestion(document.getElementById('pq-card'), q, {
      hardMode: s.hardMode,
      instantFeedback: true,
      nextLabel: isLast ? 'View Summary' : 'Next →',
      onAnswered: (isCorrect, userAns) => {
        recordResult(q.id, isCorrect);
        if (isCorrect) s.correct += 1; else s.wrong += 1;
        s.history.push({ q, isCorrect, userAns });
        s.index += 1;
        if (s.index >= s.questions.length) showPracticeSummary();
        else renderPracticeQuestion();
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

    sumEl.innerHTML = `
      <div class="summary-card">
        <div class="summary-score-hero">
          <div>
            <span class="badge" style="margin-bottom:8px;">SESSION COMPLETE</span>
            <h2>${pct >= 85 ? 'Strong result — ready for this topic.' : pct >= 60 ? 'Good progress. Review your missed items below.' : 'Good warm-up. Retry the missed questions to reinforce the rules.'}</h2>
            <p style="font-size:13px;color:var(--fg-muted);margin-top:4px;">${s.correct} of ${s.questions.length} correct</p>
          </div>
          <div class="big-score">${pct}%</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;">
          ${wrongQuestions.length > 0 ? `<button type="button" class="btn-primary" id="retry-wrong-pq">Retry ${wrongQuestions.length} mistakes</button>` : ''}
          <button type="button" class="btn-secondary" id="new-round-pq">New round</button>
          <button type="button" class="btn-outline" id="back-topics-pq">Back to topics</button>
        </div>
        <h3>Review</h3>
        <div class="review-list">
          ${s.history.map((h, i) => `
            <div class="review-item ${h.isCorrect ? 'ok' : 'err'}">
              <div><strong>#${i + 1}</strong> ${h.q.prompt || h.q.original || h.q.word}</div>
              ${!h.isCorrect ? `<div style="margin-top:4px;font-size:12px;">Your answer: <em>${escapeHtml(h.userAns)}</em> · <strong>Correct:</strong> ${escapeHtml(h.q.type === 'passive' ? (h.q.starter ? `${h.q.starter} ${h.q.answer}` : h.q.answer) : h.q.type === 'stress' ? h.q.syllables.map((sy, idx) => idx === h.q.stressIndex ? sy.toUpperCase() : sy).join('-') : h.q.answer)}</div>` : ''}
              <div style="margin-top:4px;color:var(--fg-muted);font-size:12px;">${h.q.explainEn}</div>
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
    sumEl.querySelector('#back-topics-pq').addEventListener('click', () => { sumEl.hidden = true; document.getElementById('practice-setup').hidden = false; });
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

  // ==================== MOCK EXAMS ====================
  function renderExamSetupCards() {
    const grid = document.getElementById('exam-cards-grid');
    const ch = getActiveChapter();

    if (ch.id === 'work_hotel') {
      grid.innerHTML = `
        <div class="exam-choice-card">
          <span class="badge badge-primary" style="align-self:flex-start;">FULL WORK & INTERVIEW TEST</span>
          <h3>Complete Hospitality & Interview Pack</h3>
          <p>All 60 real-life questions covering Job Interviews, Kitchen Porter, Housekeeping, Cleaner & Working in Ireland.</p>
          <ul class="exam-breakdown-list">
            <li>Job Interviews: 15 Qs (Answers, Visa, Smart Questions)</li>
            <li>Kitchen Porter: 15 Qs (Safety Calls, Utensils, FIFO)</li>
            <li>Housekeeping: 15 Qs (DND, Checkout/Stayover, Guests)</li>
            <li>Cleaner & Work in Ireland: 15 Qs (4 Colours, Safety, Rota)</li>
          </ul>
          <button type="button" class="btn-primary" data-start-exam="WORK_ALL">Start Full Test (60 Qs)</button>
        </div>
        <div class="exam-choice-card">
          <span class="badge badge-ok" style="align-self:flex-start;">QUICK INTERVIEW DRILL</span>
          <h3>Pre-Interview Warm-Up (30 Qs)</h3>
          <p>Fast 30-question mixed simulation: all 15 Interview questions + 15 mixed Kitchen, Housekeeping & Safety questions.</p>
          <ul class="exam-breakdown-list">
            <li>Job Interviews: 15 Qs</li>
            <li>Mixed Hotel / KP / Cleaning: 15 Qs</li>
          </ul>
          <button type="button" class="btn-outline" data-start-exam="WORK_QUICK">Start Quick Drill (30 Qs)</button>
        </div>
      `;
    } else if (ch.id === 'unit1') {
      grid.innerHTML = `
        <div class="exam-choice-card">
          <span class="badge badge-primary" style="align-self:flex-start;">FILE TEST 1A</span>
          <h3>Official Test Version A</h3>
          <p>All 50 questions from File Test 1A covering Grammar, Vocabulary, and Pronunciation.</p>
          <ul class="exam-breakdown-list">
            <li>Grammar: 20 pts (Word Order, Paloma’s email, Present tenses)</li>
            <li>Vocabulary: 20 pts (Clothes, Prepositions, Personality/Appearance)</li>
            <li>Pronunciation: 10 pts (Matching Sounds & Word Stress)</li>
          </ul>
          <button type="button" class="btn-primary" data-start-exam="1A">Start Test 1A</button>
        </div>
        <div class="exam-choice-card">
          <span class="badge" style="align-self:flex-start;">FILE TEST 1B</span>
          <h3>Official Test Version B</h3>
          <p>Complete Version B (50 questions) with Stefan’s email and fresh sentences to test real mastery.</p>
          <ul class="exam-breakdown-list">
            <li>Grammar: 20 pts (Stefan’s email, Present tenses, Word Order)</li>
            <li>Vocabulary: 20 pts (Personality/Appearance, Clothes, Prepositions)</li>
            <li>Pronunciation: 10 pts (Word Stress & Matching Sounds)</li>
          </ul>
          <button type="button" class="btn-primary" data-start-exam="1B">Start Test 1B</button>
        </div>
        <div class="exam-choice-card">
          <span class="badge badge-ok" style="align-self:flex-start;">STUDENT’S BOOK & WORKBOOK</span>
          <h3>Coursebook Practice Pack</h3>
          <p>75 official exercises from Unit 1 Student’s Book (1A–1C, Grammar & Vocab Bank, Practical English) and Workbook.</p>
          <ul class="exam-breakdown-list">
            <li>Grammar & Verbs: 34 Qs (1A Verb Phrases, Word Order, Spelling, Present tenses)</li>
            <li>Vocabulary & Practical English: 35 Qs (People, Adjectives, Clothes, Hotel & Social English)</li>
            <li>Pronunciation: 6 Qs (Alphabet, Final -s/-es, /ə/ vs /ɜː/)</li>
          </ul>
          <button type="button" class="btn-outline" data-start-exam="SB_WB">Start Book Pack (75 Qs)</button>
        </div>
        <div class="exam-choice-card">
          <span class="badge" style="align-self:flex-start;">NEF TEST BOOKLET</span>
          <h3>Booklet Extra Pack</h3>
          <p>25 extra exam questions from the New English File Test Booklet (File 1A & 1B).</p>
          <ul class="exam-breakdown-list">
            <li>Grammar: 10 pts (Word Order & who / which / where)</li>
            <li>Vocabulary: 10 pts (Personality, Body Odd-One-Out, Classroom)</li>
            <li>Pronunciation: 5 pts (Extra Word Stress)</li>
          </ul>
          <button type="button" class="btn-outline" data-start-exam="BOOKLET">Start Booklet Exam</button>
        </div>
      `;
    } else if (ch.id === 'unit2') {
      grid.innerHTML = `
        <div class="exam-choice-card">
          <span class="badge badge-primary" style="align-self:flex-start;">FILE TEST 2A (OFFICIAL PDF)</span>
          <h3>Official File Test 2A (50 pts)</h3>
          <p>All 50 exact questions from your File Test 2A PDF (Grammar, Vocabulary & Pronunciation).</p>
          <ul class="exam-breakdown-list">
            <li>Grammar: 20 pts (Past Simple/Cont, Lucy & Jean, so/because/but/although)</li>
            <li>Vocabulary: 20 pts (Verb phrases, Holidays, at/in/on)</li>
            <li>Pronunciation: 10 pts (Past sounds & Word stress)</li>
          </ul>
          <button type="button" class="btn-primary" data-start-exam="2A">Start File Test 2A</button>
        </div>
        <div class="exam-choice-card">
          <span class="badge badge-ok" style="align-self:flex-start;">SPECIAL FOCUS TRAINER</span>
          <h3>-ed Sounds, in/on/at & Connectors (45 Qs)</h3>
          <p>Intensive 45-question drill focused 100% on the 3 trickiest Unit 2 topics with instant explanations.</p>
          <ul class="exam-breakdown-list">
            <li>-ed Pronunciation (/ɪd/, /t/, /d/ with audio): 15 Qs</li>
            <li>Prepositions (in / on / at — Time & Place): 15 Qs</li>
            <li>Connectors & Sequencers (because/so/but/although): 15 Qs</li>
          </ul>
          <button type="button" class="btn-outline" data-start-exam="U2_FOCUS">Start Focus Trainer (45 Qs)</button>
        </div>
        <div class="exam-choice-card">
          <span class="badge" style="align-self:flex-start;">STUDENT’S BOOK & BOOKLET</span>
          <h3>Extended Coursebook Pack (50 Qs)</h3>
          <p>50 extra exercises from Student’s Book Grammar/Vocab Bank 2A–2C and NEF Test Booklet.</p>
          <ul class="exam-breakdown-list">
            <li>Past Simple & Continuous: 20 Qs</li>
            <li>Holidays, in/on/at & Verbs + Prepositions: 25 Qs</li>
            <li>Extra Word Stress: 5 Qs</li>
          </ul>
          <button type="button" class="btn-outline" data-start-exam="U2_SBBK">Start Book Pack (50 Qs)</button>
        </div>
      `;
    } else if (ch.id === 'unit3') {
      grid.innerHTML = `
        <div class="exam-choice-card">
          <span class="badge badge-primary" style="align-self:flex-start;">UNIT 3 MOCK EXAM</span>
          <h3>Complete Unit 3 Exam (54 Qs)</h3>
          <p>Full test-style exam covering every grammar, vocabulary, and pronunciation section from Unit 3.</p>
          <ul class="exam-breakdown-list">
            <li>Grammar: 21 pts (Pres. Continuous, Going to, who/which/where)</li>
            <li>Vocabulary: 23 pts (Airports, Paraphrasing, Verbs + Preps)</li>
            <li>Pronunciation: 10 pts (Letter g sounds & Word stress)</li>
          </ul>
          <button type="button" class="btn-primary" data-start-exam="3A_MOCK">Start Unit 3 Exam</button>
        </div>
        <div class="exam-choice-card">
          <span class="badge badge-ok" style="align-self:flex-start;">TEST WORDS FOCUS TRAINER</span>
          <h3>Key Words & Usage Trainer (45 Qs)</h3>
          <p>Intensive drill focused on how to spell and use every key Unit 3 test word in context.</p>
          <ul class="exam-breakdown-list">
            <li>Airport Words (Typing + Context): 15 Qs</li>
            <li>Verbs + Prepositions (Exact Pairs): 15 Qs</li>
            <li>Paraphrasing & Relative Clauses: 15 Qs</li>
          </ul>
          <button type="button" class="btn-outline" data-start-exam="U3_VOCAB_FOCUS">Start Words Trainer (45 Qs)</button>
        </div>
        <div class="exam-choice-card">
          <span class="badge" style="align-self:flex-start;">COURSEBOOK & PRACTICAL ENGLISH</span>
          <h3>Book & Restaurant Pack (36 Qs)</h3>
          <p>Extra practice from Unit 3A–3C & Practical English: NOW vs FUTURE, Silent e, Stress & Restaurant.</p>
          <ul class="exam-breakdown-list">
            <li>Future Grammar & Informal Email: 12 Qs</li>
            <li>Letter g, Silent e & Extra Stress: 14 Qs</li>
            <li>At the Restaurant & Social English: 10 Qs</li>
          </ul>
          <button type="button" class="btn-outline" data-start-exam="U3_BOOK_PACK">Start Book Pack (36 Qs)</button>
        </div>
      `;
    } else if (ch.id === 'unit10') {
      grid.innerHTML = `
        <div class="exam-choice-card">
          <span class="badge badge-primary" style="align-self:flex-start;">FILE TEST 10A</span>
          <h3>Official Test Version A</h3>
          <p>All 50 questions from File Test 10A covering Grammar, Vocabulary, and Pronunciation.</p>
          <ul class="exam-breakdown-list">
            <li>Grammar: 20 pts (Ex. 1, 2 & 3)</li>
            <li>Vocabulary: 20 pts (Ex. 4, 5 & 6)</li>
            <li>Pronunciation: 10 pts (Ex. 7 & 8)</li>
          </ul>
          <button type="button" class="btn-primary" data-start-exam="10A">Start Test 10A</button>
        </div>
        <div class="exam-choice-card">
          <span class="badge" style="align-self:flex-start;">FILE TEST 10B</span>
          <h3>Official Test Version B</h3>
          <p>Complete Version B (52 questions) with alternative sentences to test real mastery.</p>
          <ul class="exam-breakdown-list">
            <li>Grammar: 22 questions (Ex. 1, 2 & 3)</li>
            <li>Vocabulary: 20 questions (Ex. 4, 5 & 6)</li>
            <li>Pronunciation: 10 questions (Ex. 7 & 8)</li>
          </ul>
          <button type="button" class="btn-primary" data-start-exam="10B">Start Test 10B</button>
        </div>
        <div class="exam-choice-card">
          <span class="badge badge-ok" style="align-self:flex-start;">EXTRA + COUNTRIES</span>
          <h3>Extended Mock Exam</h3>
          <p>40 questions from the Student’s Book & Workbook including Countries & Nationalities.</p>
          <ul class="exam-breakdown-list">
            <li>Grammar & Countries: 22 questions</li>
            <li>Vocabulary & Sports: 10 questions</li>
            <li>Pronunciation: 8 questions</li>
          </ul>
          <button type="button" class="btn-outline" data-start-exam="EXTRA">Start Extended Exam</button>
        </div>
      `;
    } else {
      const qs = getActiveQuestions();
      grid.innerHTML = `
        <div class="exam-choice-card">
          <span class="badge badge-primary" style="align-self:flex-start;">${escapeHtml(ch.badge)} TEST</span>
          <h3>${escapeHtml(ch.title)}</h3>
          <p>${qs.length > 0 ? `Timed mock exam with all ${qs.length} questions from this unit.` : 'Add questions in Materials & Uploads to unlock the mock exam.'}</p>
          ${qs.length > 0 ? `<button type="button" class="btn-primary" data-start-exam="CUSTOM">Start Test (${qs.length} Qs)</button>` : `<button type="button" class="btn-outline" id="exam-go-add-btn">Add Questions</button>`}
        </div>
      `;
      const addBtn = grid.querySelector('#exam-go-add-btn');
      if (addBtn) addBtn.addEventListener('click', () => switchView('view-library'));
    }

    grid.querySelectorAll('[data-start-exam]').forEach(btn => btn.addEventListener('click', () => startExam(btn.dataset.startExam)));
  }

  function buildExamQuestions(version) {
    if (version === 'CUSTOM') {
      return shuffle(getActiveQuestions()).map(q => ({ ...q, examSection: q.categoryLabel || q.category || 'Unit Test' }));
    }
    if (version === 'WORK_ALL' || version === 'WORK_QUICK') {
      const whQs = (window.WORK_HOTEL_DATA && window.WORK_HOTEL_DATA.questions) ? window.WORK_HOTEL_DATA.questions : [];
      const secName = (cat) => cat === 'interview' ? 'Job Interviews'
        : cat === 'kitchen' ? 'Kitchen Porter'
        : cat === 'housekeeping' ? 'Housekeeping'
        : 'Cleaner & Work in Ireland';
      if (version === 'WORK_ALL') {
        return whQs.map(q => ({ ...q, examSection: secName(q.category) }));
      }
      const intQs = shuffle(whQs.filter(q => q.category === 'interview'));
      const restQs = shuffle(whQs.filter(q => q.category !== 'interview')).slice(0, 15);
      return [...intQs, ...restQs].map(q => ({ ...q, examSection: secName(q.category) }));
    }
    if (version === '3A_MOCK' || version === 'U3_VOCAB_FOCUS' || version === 'U3_BOOK_PACK') {
      const u3Qs = (window.UNIT3_DATA && window.UNIT3_DATA.questions) ? window.UNIT3_DATA.questions : [];
      const u3Cat = (cat, ex) => u3Qs.filter(q => q.category === cat && q.exam === ex);
      if (version === '3A_MOCK') {
        return [
          ...u3Cat('future_plans', '3A_MOCK').map(q => ({ ...q, examSection: 'Grammar · Future Plans' })),
          ...u3Cat('relative_clauses', '3A_MOCK').map(q => ({ ...q, examSection: 'Grammar · Relative Clauses' })),
          ...u3Cat('airports', '3A_MOCK').map(q => ({ ...q, examSection: 'Vocabulary · Airports' })),
          ...u3Cat('paraphrasing', '3A_MOCK').map(q => ({ ...q, examSection: 'Vocabulary · Paraphrasing' })),
          ...u3Cat('verbs_preps', '3A_MOCK').map(q => ({ ...q, examSection: 'Vocabulary · Verbs + Preps' })),
          ...u3Cat('pron_g_stress', '3A_MOCK').map(q => ({ ...q, examSection: 'Pronunciation' }))
        ];
      }
      if (version === 'U3_VOCAB_FOCUS') {
        return [
          ...u3Cat('airports', 'U3_VOCAB_FOCUS').map(q => ({ ...q, examSection: 'Airport Words' })),
          ...u3Cat('verbs_preps', 'U3_VOCAB_FOCUS').map(q => ({ ...q, examSection: 'Verbs + Prepositions' })),
          ...u3Cat('paraphrasing', 'U3_VOCAB_FOCUS').map(q => ({ ...q, examSection: 'Paraphrasing Words' })),
          ...u3Cat('relative_clauses', 'U3_VOCAB_FOCUS').map(q => ({ ...q, examSection: 'who / which / where' }))
        ];
      }
      return [
        ...u3Cat('future_plans', 'U3_BOOK_PACK').map(q => ({ ...q, examSection: 'Future Grammar & Email' })),
        ...u3Cat('pron_g_stress', 'U3_BOOK_PACK').map(q => ({ ...q, examSection: 'Pronunciation (g, Silent e, Stress)' })),
        ...u3Cat('restaurant', 'U3_BOOK_PACK').map(q => ({ ...q, examSection: 'Practical English · Restaurant' }))
      ];
    }
    if (version === '2A' || version === 'U2_FOCUS' || version === 'U2_SBBK') {
      const u2Qs = (window.UNIT2_DATA && window.UNIT2_DATA.questions) ? window.UNIT2_DATA.questions : [];
      const u2Cat = (cat, ex) => u2Qs.filter(q => q.category === cat && q.exam === ex);
      if (version === '2A') {
        return [
          ...u2Cat('past_tenses', '2A').map(q => ({ ...q, examSection: 'Grammar' })),
          ...u2Cat('connectors', '2A').map(q => ({ ...q, examSection: 'Grammar' })),
          ...u2Cat('holidays_verbs', '2A').map(q => ({ ...q, examSection: 'Vocabulary' })),
          ...u2Cat('in_on_at', '2A').map(q => ({ ...q, examSection: 'Vocabulary' })),
          ...u2Cat('ed_sounds', '2A').map(q => ({ ...q, examSection: 'Pronunciation' })),
          ...u2Cat('pron_stress', '2A').map(q => ({ ...q, examSection: 'Pronunciation' }))
        ];
      }
      if (version === 'U2_FOCUS') {
        return [
          ...u2Cat('ed_sounds', 'FOCUS').map(q => ({ ...q, examSection: '-ed Sounds (/ɪd/ /t/ /d/)' })),
          ...u2Cat('in_on_at', 'FOCUS').map(q => ({ ...q, examSection: 'in / on / at' })),
          ...u2Cat('connectors', 'FOCUS').map(q => ({ ...q, examSection: 'Connectors & Sequencers' }))
        ];
      }
      return [
        ...u2Cat('past_tenses', 'SB_BK').map(q => ({ ...q, examSection: 'Past Simple & Continuous' })),
        ...u2Cat('holidays_verbs', 'SB_BK').map(q => ({ ...q, examSection: 'Holidays & Verbs' })),
        ...u2Cat('in_on_at', 'SB_BK').map(q => ({ ...q, examSection: 'Prepositions' })),
        ...u2Cat('pron_stress', 'SB_BK').map(q => ({ ...q, examSection: 'Pronunciation' }))
      ];
    }
    if (version === '1A' || version === '1B' || version === 'BOOKLET' || version === 'SB_WB') {
      const u1Qs = (window.UNIT1_DATA && window.UNIT1_DATA.questions) ? window.UNIT1_DATA.questions : [];
      const u1Cat = (cat) => u1Qs.filter(q => q.category === cat && q.exam === version);
      if (version === 'SB_WB') {
        return [
          ...u1Cat('verb_phrases').map(q => ({ ...q, examSection: 'Grammar & Verbs' })),
          ...u1Cat('word_order').map(q => ({ ...q, examSection: 'Grammar & Verbs' })),
          ...u1Cat('present_tenses').map(q => ({ ...q, examSection: 'Grammar & Verbs' })),
          ...u1Cat('personality').map(q => ({ ...q, examSection: 'Vocabulary & Practical English' })),
          ...u1Cat('clothes').map(q => ({ ...q, examSection: 'Vocabulary & Practical English' })),
          ...u1Cat('practical_english').map(q => ({ ...q, examSection: 'Vocabulary & Practical English' })),
          ...u1Cat('pron_sound').map(q => ({ ...q, examSection: 'Pronunciation' }))
        ];
      }
      if (version === '1A') {
        return [
          ...u1Cat('word_order').map(q => ({ ...q, examSection: 'Grammar' })),
          ...u1Cat('present_tenses').map(q => ({ ...q, examSection: 'Grammar' })),
          ...u1Cat('grammar_mix').map(q => ({ ...q, examSection: 'Grammar' })),
          ...u1Cat('clothes').map(q => ({ ...q, examSection: 'Vocabulary' })),
          ...u1Cat('prepositions').map(q => ({ ...q, examSection: 'Vocabulary' })),
          ...u1Cat('personality').map(q => ({ ...q, examSection: 'Vocabulary' })),
          ...u1Cat('pron_sound').map(q => ({ ...q, examSection: 'Pronunciation' })),
          ...u1Cat('pron_stress').map(q => ({ ...q, examSection: 'Pronunciation' }))
        ];
      }
      if (version === '1B') {
        return [
          ...u1Cat('present_tenses').map(q => ({ ...q, examSection: 'Grammar' })),
          ...u1Cat('grammar_mix').map(q => ({ ...q, examSection: 'Grammar' })),
          ...u1Cat('word_order').map(q => ({ ...q, examSection: 'Grammar' })),
          ...u1Cat('personality').map(q => ({ ...q, examSection: 'Vocabulary' })),
          ...u1Cat('clothes').map(q => ({ ...q, examSection: 'Vocabulary' })),
          ...u1Cat('prepositions').map(q => ({ ...q, examSection: 'Vocabulary' })),
          ...u1Cat('pron_stress').map(q => ({ ...q, examSection: 'Pronunciation' })),
          ...u1Cat('pron_sound').map(q => ({ ...q, examSection: 'Pronunciation' }))
        ];
      }
      return [
        ...u1Cat('word_order').map(q => ({ ...q, examSection: 'Grammar' })),
        ...u1Cat('relative_clauses').map(q => ({ ...q, examSection: 'Grammar' })),
        ...u1Cat('personality').map(q => ({ ...q, examSection: 'Vocabulary' })),
        ...u1Cat('body_class').map(q => ({ ...q, examSection: 'Vocabulary' })),
        ...u1Cat('pron_stress').map(q => ({ ...q, examSection: 'Pronunciation' }))
      ];
    }
    const byCat = (cat, ex) => ALL_QUESTIONS.filter(q => q.category === cat && q.exam === ex);
    if (version === '10A' || version === '10B') {
      return [
        ...byCat('movement', version).map(q => ({ ...q, examSection: 'Grammar' })),
        ...byCat('phrasal_order', version).map(q => ({ ...q, examSection: 'Grammar' })),
        ...byCat('passive', version).map(q => ({ ...q, examSection: 'Grammar' })),
        ...byCat('vocab_inv', version).map(q => ({ ...q, examSection: 'Vocabulary' })),
        ...byCat('sports', version).map(q => ({ ...q, examSection: 'Vocabulary' })),
        ...byCat('vocab_pv', version).map(q => ({ ...q, examSection: 'Vocabulary' })),
        ...byCat('pron_sound', version).map(q => ({ ...q, examSection: 'Pronunciation' })),
        ...byCat('pron_stress', version).map(q => ({ ...q, examSection: 'Pronunciation' }))
      ];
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
    examSession = { version, questions, index: 0, instant, startedAt: Date.now(), history: [] };

    document.getElementById('exam-setup').hidden = true;
    document.getElementById('exam-summary').hidden = true;
    document.getElementById('exam-active').hidden = false;

    const timerEl = document.getElementById('exam-timer');
    timerEl.hidden = !showTimer;
    clearInterval(examTimerInterval);
    if (showTimer) {
      timerEl.textContent = '00:00';
      examTimerInterval = setInterval(() => {
        const secs = Math.floor((Date.now() - examSession.startedAt) / 1000);
        timerEl.textContent = `${String(Math.floor(secs / 60)).padStart(2, '0')}:${String(secs % 60).padStart(2, '0')}`;
      }, 1000);
    }
    renderExamQuestion();
  }

  function renderExamQuestion() {
    const s = examSession;
    const q = s.questions[s.index];
    document.getElementById('exam-section-badge').textContent = `${s.version} · ${q.examSection}`;
    document.getElementById('exam-counter').textContent = `${s.index + 1} / ${s.questions.length}`;
    const prog = document.getElementById('exam-progress');
    prog.max = s.questions.length;
    prog.value = s.index;

    const isLast = s.index === s.questions.length - 1;
    renderInteractiveQuestion(document.getElementById('exam-card'), q, {
      hardMode: false,
      instantFeedback: s.instant,
      nextLabel: isLast ? 'Finish Exam' : 'Next →',
      onAnswered: (isCorrect, userAns) => {
        recordResult(q.id, isCorrect);
        s.history.push({ q, isCorrect, userAns });
        s.index += 1;
        if (s.index >= s.questions.length) finishExam();
        else renderExamQuestion();
      }
    });
  }

  function finishExam() {
    clearInterval(examTimerInterval);
    const s = examSession;
    const total = s.questions.length;
    const correct = s.history.filter(h => h.isCorrect).length;
    const pct = Math.round((correct / total) * 100);
    const secs = Math.floor((Date.now() - s.startedAt) / 1000);
    const timeStr = `${Math.floor(secs / 60)}m ${secs % 60}s`;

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

    sumEl.innerHTML = `
      <div class="summary-card">
        <div class="summary-score-hero">
          <div>
            <span class="badge" style="margin-bottom:8px;">SCORE REPORT · ${s.version}</span>
            <h2>${pct >= 85 ? 'Excellent score — exam ready.' : pct >= 70 ? 'Solid performance. Review missed items below.' : 'Good practice run. Focus on the sections below.'}</h2>
            <p style="font-size:13px;color:var(--fg-muted);margin-top:4px;">${correct} / ${total} points · Time: ${timeStr}</p>
          </div>
          <div class="big-score">${pct}%</div>
        </div>
        <div class="section-scores-grid">
          ${Object.entries(sections).map(([secName, sc]) => `
            <div class="sec-score-box">
              <div style="font-size:12px;color:var(--fg-muted);">${secName}</div>
              <div style="font-family:var(--font-mono);font-size:20px;font-weight:700;margin-top:4px;color:${sc.ok / sc.total >= 0.7 ? 'var(--ok)' : 'var(--err)'}">${sc.ok} / ${sc.total}</div>
            </div>
          `).join('')}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:20px;">
          ${wrongQuestions.length > 0 ? `<button type="button" class="btn-primary" id="exam-retry-wrong">Practice ${wrongQuestions.length} mistakes</button>` : ''}
          <button type="button" class="btn-outline" id="exam-back-menu">Back to Mock Exams</button>
        </div>
        <h3>Answer Key</h3>
        <div class="review-list">
          ${s.history.map((h, i) => `
            <div class="review-item ${h.isCorrect ? 'ok' : 'err'}">
              <div><strong>#${i + 1} [${h.q.examSection}]</strong> ${h.q.prompt || h.q.original || h.q.word}</div>
              ${!h.isCorrect ? `<div style="margin-top:4px;font-size:12px;">Your answer: <em>${escapeHtml(h.userAns)}</em> · <strong>Correct:</strong> ${escapeHtml(h.q.type === 'passive' ? (h.q.starter ? `${h.q.starter} ${h.q.answer}` : h.q.answer) : h.q.type === 'stress' ? h.q.syllables.map((sy, idx) => idx === h.q.stressIndex ? sy.toUpperCase() : sy).join('-') : h.q.answer)}</div>` : ''}
              <div style="margin-top:4px;color:var(--fg-muted);font-size:12px;">${h.q.explainEn}</div>
              ${h.q.explainPt ? renderPtToggleBlock(h.q.explainPt, `exrev-${i}`, true) : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `;
    bindPtToggles(sumEl);
    const retryBtn = sumEl.querySelector('#exam-retry-wrong');
    if (retryBtn) retryBtn.addEventListener('click', () => { switchUnitSubTab('sub-practice'); startPracticeSession('mistakes', wrongQuestions); });
    sumEl.querySelector('#exam-back-menu').addEventListener('click', () => { sumEl.hidden = true; document.getElementById('exam-setup').hidden = false; });
  }

  function initExam() {
    renderExamSetupCards();
    document.getElementById('exit-exam-btn').addEventListener('click', () => {
      clearInterval(examTimerInterval);
      document.getElementById('exam-active').hidden = true;
      document.getElementById('exam-setup').hidden = false;
    });
  }

  // ==================== READING LAB ====================
  function renderReadingLab() {
    const sel = document.getElementById('reading-selector');
    const artEl = document.getElementById('reading-article');
    const qCol = document.getElementById('reading-questions');
    const activeReadings = getActiveReadings();

    if (activeReadings.length === 0) {
      sel.innerHTML = '';
      artEl.innerHTML = `
        <span class="badge" style="margin-bottom:8px;">${escapeHtml(getActiveChapter().badge)}</span>
        <h3>No reading articles in this unit yet</h3>
        <p style="font-size:13px;color:var(--fg-muted);margin:8px 0 16px;">Attach reading articles via a JSON pack in Materials & Uploads, or jump straight to a ready A2 Reading Lab:</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-outline btn-sm" data-rd-jump="work_hotel">Work & Jobs Reading</button>
          <button type="button" class="btn-outline btn-sm" data-rd-jump="unit1">Unit 1 Reading</button>
          <button type="button" class="btn-outline btn-sm" data-rd-jump="unit2">Unit 2 Reading</button>
          <button type="button" class="btn-outline btn-sm" data-rd-jump="unit3">Unit 3 Reading</button>
          <button type="button" class="btn-outline btn-sm" data-rd-jump="unit10">Unit 10 Reading</button>
        </div>
      `;
      qCol.innerHTML = '';
      artEl.querySelectorAll('[data-rd-jump]').forEach(b => {
        b.addEventListener('click', () => switchActiveChapter(b.dataset.rdJump));
      });
      return;
    }

    if (!activeReadings.some(r => r.id === activeReadingId)) {
      activeReadingId = activeReadings[0].id;
      activeReadingSetKey = Object.keys(activeReadings[0].sets || {})[0] || '';
    } else {
      const currentR = activeReadings.find(r => r.id === activeReadingId);
      if (currentR && currentR.sets && !currentR.sets[activeReadingSetKey]) {
        activeReadingSetKey = Object.keys(currentR.sets)[0] || '';
      }
    }

    const buttons = [];
    activeReadings.forEach(r => {
      Object.entries(r.sets || {}).forEach(([setKey, setObj]) => {
        const active = r.id === activeReadingId && setKey === activeReadingSetKey;
        buttons.push(`<button type="button" class="reading-pill ${active ? 'active' : ''}" data-rid="${r.id}" data-skey="${setKey}">${r.title} · ${setObj.label}</button>`);
      });
    });
    sel.innerHTML = buttons.join('');
    sel.querySelectorAll('.reading-pill').forEach(b => {
      b.addEventListener('click', () => { activeReadingId = b.dataset.rid; activeReadingSetKey = b.dataset.skey; renderReadingLab(); });
    });

    const reading = activeReadings.find(r => r.id === activeReadingId) || activeReadings[0];
    const setObj = reading.sets[activeReadingSetKey] || Object.values(reading.sets)[0];

    const parasHtml = reading.paragraphs.map(p => {
      const processed = p.text.replace(/\[\[([^\]]+)\]\]/g, (_, word) => `<span class="glossary-word" tabindex="0" role="button" data-gword="${escapeHtml(word)}">${escapeHtml(word)}</span>`);
      return `<div class="reading-para"><h4>${p.speaker}</h4><p>${processed}</p></div>`;
    }).join('');

    artEl.innerHTML = `
      <span class="badge" style="margin-bottom:8px;">${reading.badge}</span>
      <h2>${reading.title}</h2>
      <p class="reading-subtitle">${reading.subtitle}</p>
      <div style="margin-bottom:16px;">
        <button type="button" class="btn-audio-inline" id="reading-listen-btn">Listen to full article</button>
      </div>
      ${parasHtml}
      <div class="glossary-toast" id="glossary-toast" hidden>
        <div id="glossary-toast-text" style="flex:1"></div>
        <button type="button" class="btn-translate-dark" id="glossary-pt-btn">PT</button>
        <button type="button" class="btn-ghost btn-icon" style="color:#fff;" id="glossary-close">✕</button>
      </div>
    `;

    artEl.querySelector('#reading-listen-btn').addEventListener('click', () => speakEnglish(reading.paragraphs.map(p => p.text).join(' ')));

    const toast = artEl.querySelector('#glossary-toast');
    const toastText = artEl.querySelector('#glossary-toast-text');
    const toastPtBtn = artEl.querySelector('#glossary-pt-btn');
    let currentGlossEntry = null;
    let toastShowingPt = state.showPt;

    function updateToastDisplay() {
      if (!currentGlossEntry) return;
      const { word, entry } = currentGlossEntry;
      toastText.innerHTML = `<strong>${escapeHtml(word)}</strong>: ${escapeHtml(entry.en)}${toastShowingPt ? ` <span style="color:#bbf7d0;">· PT: ${escapeHtml(entry.pt)}</span>` : ''}`;
      toastPtBtn.textContent = toastShowingPt ? 'Hide PT' : 'PT';
    }
    toastPtBtn.addEventListener('click', () => { toastShowingPt = !toastShowingPt; updateToastDisplay(); });
    artEl.querySelector('#glossary-close').addEventListener('click', () => { toast.hidden = true; });
    artEl.querySelectorAll('.glossary-word').forEach(span => {
      const showDef = () => {
        const w = span.dataset.gword;
        currentGlossEntry = { word: w, entry: reading.glossary[w] || { en: 'Key expression', pt: 'Expressão-chave' } };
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
              if (picked) { if (opt === item.answer) cls = 'correct'; else if (opt === picked) cls = 'wrong'; }
              return `<button type="button" class="option-btn ${cls}" data-rq-id="${item.id}" data-rq-opt="${escapeHtml(opt)}" ${picked ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
            }).join('')}
          </div>
          ${picked ? `
            <div class="rq-feedback ${isOk ? 'ok' : 'err'}">
              <strong>${isOk ? 'Correct.' : 'Incorrect.'}</strong> ${item.explainEn}
              ${item.quote ? `<div style="margin-top:4px;font-style:italic;opacity:0.88">“${escapeHtml(item.quote)}”</div>` : ''}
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
              if (picked) { if (opt === item.answer) cls = 'correct'; else if (opt === picked) cls = 'wrong'; }
              return `<button type="button" class="option-btn ${cls}" data-rq-id="${item.id}" data-rq-opt="${opt}" ${picked ? 'disabled' : ''}>${opt}</button>`;
            }).join('')}
          </div>
          ${picked ? `<div class="rq-feedback ${isOk ? 'ok' : 'err'}">${item.explainEn}${item.explainPt ? renderPtToggleBlock(item.explainPt, `rq-${item.id}`, true) : ''}</div>` : ''}
        </div>
      `;
    }).join('');

    qCol.innerHTML = `
      <div class="rq-card" style="background:var(--primary);color:#fff;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
        <div style="font-size:13px;"><strong>Progress:</strong> ${answeredCount} / ${allItems.length} · ${correctCount} correct</div>
        ${answeredCount > 0 ? `<button type="button" class="btn-translate-dark" id="reset-reading-btn">Reset</button>` : ''}
      </div>
      <h3>Part 1 — Multiple Choice (A–D)</h3>
      ${mcqHtml}
      <h3 style="margin-top:8px;">Part 2 — True or False</h3>
      ${tfHtml}
    `;
    bindPtToggles(qCol);
    qCol.querySelectorAll('[data-rq-id]').forEach(btn => {
      btn.addEventListener('click', () => { readingAnswers[btn.dataset.rqId] = btn.dataset.rqOpt; renderReadingLab(); });
    });
    const resetBtn = qCol.querySelector('#reset-reading-btn');
    if (resetBtn) resetBtn.addEventListener('click', () => { allItems.forEach(it => delete readingAnswers[it.id]); renderReadingLab(); });
  }

  // ==================== FLASHCARDS & WRITING ====================
  function getActiveDeckCards() {
    const allCards = getActiveFlashcards();
    if (activeDeck === 'all') return allCards;
    if (activeDeck === 'review') return allCards.filter(c => !state.knownCards.includes(c.id));
    return allCards.filter(c => c.deck === activeDeck);
  }

  function renderFlashcards() {
    const allCards = getActiveFlashcards();
    const decks = isWorkHotelActive()
      ? [
          { id: 'all', label: `All (${allCards.length})` },
          { id: 'review', label: `To review (${allCards.filter(c => !state.knownCards.includes(c.id)).length})` },
          { id: 'interview', label: 'Interview' },
          { id: 'kitchen', label: 'Kitchen Porter' },
          { id: 'housekeeping', label: 'Housekeeping' },
          { id: 'cleaning', label: 'Cleaner & Safety' },
          { id: 'work_ireland', label: 'Work in Ireland' }
        ]
      : isUnit1Active()
      ? [
          { id: 'all', label: `All (${allCards.length})` },
          { id: 'review', label: `To review (${allCards.filter(c => !state.knownCards.includes(c.id)).length})` },
          { id: 'personality', label: 'Personality' },
          { id: 'appearance', label: 'Appearance' },
          { id: 'clothes', label: 'Clothes' },
          { id: 'verbs', label: 'Verb Phrases' },
          { id: 'prepositions', label: 'Prepositions' },
          { id: 'practical', label: 'Practical English' },
          { id: 'grammar', label: 'Grammar' }
        ]
      : isUnit2Active()
        ? [
            { id: 'all', label: `All (${allCards.length})` },
            { id: 'review', label: `To review (${allCards.filter(c => !state.knownCards.includes(c.id)).length})` },
            { id: 'ed_sounds', label: '-ed Sounds' },
            { id: 'prepositions', label: 'in / on / at' },
            { id: 'connectors', label: 'Connectors' },
            { id: 'holidays', label: 'Holidays' },
            { id: 'past_verbs', label: 'Past Verbs' }
          ]
      : isUnit3Active()
        ? [
            { id: 'all', label: `All (${allCards.length})` },
            { id: 'review', label: `To review (${allCards.filter(c => !state.knownCards.includes(c.id)).length})` },
            { id: 'airports', label: 'Airports' },
            { id: 'verbs_preps', label: 'Verbs + Preps' },
            { id: 'paraphrasing', label: 'Paraphrasing' },
            { id: 'future_grammar', label: 'Future Grammar' },
            { id: 'relatives_pron', label: 'Relatives & Pron.' }
          ]
      : isUnit10Active()
        ? [
            { id: 'all', label: `All (${allCards.length})` },
            { id: 'review', label: `To review (${allCards.filter(c => !state.knownCards.includes(c.id)).length})` },
            { id: 'phrasal', label: 'Phrasal Verbs' },
            { id: 'movement', label: 'Movement' },
            { id: 'countries', label: 'Countries' },
            { id: 'passive', label: 'Passive' }
          ]
        : [
            { id: 'all', label: `All (${allCards.length})` },
            { id: 'review', label: `To review (${allCards.filter(c => !state.knownCards.includes(c.id)).length})` }
          ];
    if (!decks.some(d => d.id === activeDeck)) activeDeck = 'all';

    const bar = document.getElementById('deck-filter-bar');
    bar.innerHTML = decks.map(d => `<button type="button" class="deck-chip ${activeDeck === d.id ? 'active' : ''}" data-deck="${d.id}">${d.label}</button>`).join('');
    bar.querySelectorAll('.deck-chip').forEach(b => {
      b.addEventListener('click', () => { activeDeck = b.dataset.deck; fcIndex = 0; renderFlashcards(); });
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
      document.getElementById('fc-front').textContent = allCards.length === 0 ? 'No flashcards yet' : 'All cards mastered';
      document.getElementById('fc-back').textContent = allCards.length === 0 ? 'Add cards in Materials & Uploads' : 'Well done!';
      document.getElementById('fc-example').textContent = '';
      ptBox.hidden = true;
      return;
    }

    if (fcIndex >= cards.length) fcIndex = 0;
    if (fcIndex < 0) fcIndex = cards.length - 1;
    const card = cards[fcIndex];
    const knownInActive = allCards.filter(c => state.knownCards.includes(c.id)).length;
    document.getElementById('fc-counter').textContent = `Card ${fcIndex + 1} of ${cards.length}`;
    document.getElementById('fc-known-stat').textContent = `Mastered: ${knownInActive} / ${allCards.length}`;
    document.getElementById('fc-tag').textContent = card.tag;
    document.getElementById('fc-front').textContent = card.front;
    document.getElementById('fc-back').textContent = card.backEn;
    document.getElementById('fc-example').textContent = card.example;
    ptBox.textContent = `PT: ${card.backPt}`;
    ptBox.hidden = !state.showPt;
    ptBtn.textContent = state.showPt ? 'Hide PT' : 'PT Translation';
  }

  function initFlashcardsAndWriting() {
    const cardEl = document.getElementById('flashcard-el');
    cardEl.addEventListener('click', (e) => { if (!e.target.closest('button')) cardEl.classList.toggle('flipped'); });
    cardEl.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); cardEl.classList.toggle('flipped'); } });

    document.getElementById('fc-toggle-pt').addEventListener('click', (e) => {
      e.stopPropagation();
      const ptBox = document.getElementById('fc-pt-box');
      const willShow = ptBox.hidden;
      ptBox.hidden = !willShow;
      e.currentTarget.textContent = willShow ? 'Hide PT' : 'PT Translation';
    });
    document.getElementById('fc-audio-front').addEventListener('click', (e) => { e.stopPropagation(); const c = getActiveDeckCards()[fcIndex]; if (c) speakEnglish(c.front.replace('→ ?', '')); });
    document.getElementById('fc-audio-example').addEventListener('click', (e) => { e.stopPropagation(); const c = getActiveDeckCards()[fcIndex]; if (c) speakEnglish(c.example); });
    document.getElementById('fc-prev').addEventListener('click', () => { fcIndex -= 1; renderFlashcards(); });
    document.getElementById('fc-next').addEventListener('click', () => { fcIndex += 1; renderFlashcards(); });
    document.getElementById('fc-know').addEventListener('click', () => {
      const c = getActiveDeckCards()[fcIndex];
      if (c && !state.knownCards.includes(c.id)) { state.knownCards.push(c.id); saveState(); }
      fcIndex += 1; renderFlashcards();
    });
    document.getElementById('fc-review').addEventListener('click', () => {
      const c = getActiveDeckCards()[fcIndex];
      if (c) { state.knownCards = state.knownCards.filter(id => id !== c.id); saveState(); }
      fcIndex += 1; renderFlashcards();
    });

    // Writing
    const textarea = document.getElementById('writing-textarea');
    const badge = document.getElementById('word-counter-badge');
    function updateWordCount() {
      const ch = getActiveChapter();
      const words = textarea.value.trim() ? textarea.value.trim().split(/\s+/).length : 0;
      badge.textContent = `${words} words (goal: 100–150)`;
      badge.classList.toggle('in-range', words >= 100 && words <= 150);
      badge.classList.toggle('over-range', words > 150);
      if (!state.writingDrafts) state.writingDrafts = {};
      state.writingDrafts[ch.id] = textarea.value;
      if (ch.id === 'unit10') state.writingDraft = textarea.value;
      saveState();
    }
    textarea.addEventListener('input', updateWordCount);
    document.getElementById('writing-clear-btn').addEventListener('click', () => { textarea.value = ''; updateWordCount(); });
    document.getElementById('writing-read-btn').addEventListener('click', () => { if (textarea.value.trim()) speakEnglish(textarea.value); });
    window._updateWritingWordCount = updateWordCount;
    renderWritingLab();
    renderFlashcards();
  }

  function renderWritingLab() {
    const promptCard = document.querySelector('#sub-writing .writing-prompt-card');
    const textarea = document.getElementById('writing-textarea');
    if (!promptCard || !textarea) return;
    const ch = getActiveChapter();

    const defaultUnit10Writing = {
      badge: 'WRITING TASK • 100–150 WORDS',
      title: 'Write about an invention that has changed your life',
      checklist: [
        '1. <strong>What is the invention?</strong>',
        '2. <strong>Why has it changed your life? Give your reasons.</strong>',
        '3. <strong>What did people use before it was invented?</strong>',
        '4. <strong>How often do you use it?</strong>',
        '5. <strong>Do you think there might be a better invention in the future?</strong>'
      ],
      starters: [
        'The invention that has changed my life is ',
        'It was invented by ',
        'Before it was invented, people used ',
        'Nowadays, it is used by millions of people every day. ',
        'I use it every day because ',
        'In the future, I think there might be '
      ],
      modelTitle: 'View model answer (126 words)',
      modelParagraphs: [
        'The invention that has changed my life is the smartphone. The first smartphone was invented by IBM, and today smartphones are used by billions of people all over the world.',
        'It has changed my life because I am living in Ireland to study English, and it helps me stay in touch with my family and friends in Brazil every day. I also use it to look up new English words, find out bus times, and navigate around the city.',
        'Before it was invented, people used paper maps, dictionaries, and public telephones to call home. I use my smartphone many times a day, from when my alarm goes off until I go to bed.',
        'In the future, I think there might be smart glasses that do everything without holding a phone!'
      ],
      placeholder: 'The invention that has changed my life is...'
    };

    const genericA2Writing = {
      badge: `${ch.badge.toUpperCase()} WRITING · 100–150 WORDS`,
      title: `Free A2 Writing Practice — ${ch.badge}`,
      checklist: [
        '1. <strong>Introduction:</strong> Say clearly what you are writing about.',
        '2. <strong>Main details:</strong> Use grammar and vocabulary from this A2 unit.',
        '3. <strong>Connectors:</strong> Join ideas with <em>because, so, but, although, however</em>.',
        '4. <strong>Ending:</strong> Finish with a short conclusion or opinion.'
      ],
      starters: [
        'I am writing about ',
        'At the moment, ',
        'In my opinion, ',
        'For example, ',
        'However, ',
        'Finally, I think '
      ],
      modelTitle: 'Tips for a great CEFR A2 text',
      modelParagraphs: [
        'Aim for 100 to 150 words organised into 3 short paragraphs (introduction, main body, conclusion).',
        'Check verb tenses, word order in questions, and spelling before you finish. Click “Listen to my text” to hear how natural your sentences sound!'
      ],
      placeholder: `Write your ${ch.badge} practice text here (100–150 words)...`
    };

    const w = (isWorkHotelActive() && window.WORK_HOTEL_DATA && window.WORK_HOTEL_DATA.writing)
      ? { ...window.WORK_HOTEL_DATA.writing, placeholder: 'Good morning! Thank you for seeing me. My name is ...' }
      : (isUnit1Active() && window.UNIT1_DATA && window.UNIT1_DATA.writing)
        ? { ...window.UNIT1_DATA.writing, placeholder: 'My name is ... At the moment, I am living in Ireland and...' }
        : (isUnit2Active() && window.UNIT2_DATA && window.UNIT2_DATA.writing)
          ? { ...window.UNIT2_DATA.writing, placeholder: 'I travelled to ... Last summer, I went on holiday with...' }
          : (isUnit3Active() && window.UNIT3_DATA && window.UNIT3_DATA.writing)
            ? { ...window.UNIT3_DATA.writing, placeholder: 'Hi Emma,\n\nThanks for your email! My family and I are all well. I’m coming to visit you on...' }
            : isUnit10Active()
            ? defaultUnit10Writing
            : genericA2Writing;

    promptCard.innerHTML = `
      <span class="badge" style="margin-bottom:8px;">${escapeHtml(w.badge)}</span>
      <h3>${escapeHtml(w.title)}</h3>
      <p style="font-size:13px;color:var(--fg-muted);margin-top:4px;">Check off all exam prompts as you write:</p>
      <ul class="writing-checklist" id="writing-checklist">
        ${w.checklist.map(item => `<li><label><input type="checkbox" /> ${item}</label></li>`).join('')}
      </ul>
      <h4 style="font-size:12px;color:var(--fg-muted);text-transform:uppercase;letter-spacing:0.05em;">Sentence Starters (click to insert)</h4>
      <div class="phrase-chips">
        ${w.starters.map(st => `<button type="button" class="chip-insert">${escapeHtml(st)}</button>`).join('')}
      </div>
      <details class="model-answer-box">
        <summary>${escapeHtml(w.modelTitle)}</summary>
        <div class="model-answer-text">
          ${w.modelParagraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('')}
        </div>
      </details>
    `;

    textarea.placeholder = w.placeholder || 'Write your text here...';
    const savedDraft = (state.writingDrafts && typeof state.writingDrafts[ch.id] === 'string')
      ? state.writingDrafts[ch.id]
      : (ch.id === 'unit10' ? (state.writingDraft || '') : '');
    textarea.value = savedDraft;

    const badge = document.getElementById('word-counter-badge');
    const words = textarea.value.trim() ? textarea.value.trim().split(/\s+/).length : 0;
    badge.textContent = `${words} words (goal: 100–150)`;
    badge.classList.toggle('in-range', words >= 100 && words <= 150);
    badge.classList.toggle('over-range', words > 150);

    promptCard.querySelectorAll('.chip-insert').forEach(btn => {
      btn.addEventListener('click', () => {
        const text = btn.textContent;
        const s = textarea.selectionStart; const e = textarea.selectionEnd;
        const val = textarea.value;
        const pre = s > 0 && val[s - 1] !== ' ' && val[s - 1] !== '\n' ? ' ' : '';
        textarea.value = val.slice(0, s) + pre + text + val.slice(e);
        textarea.focus();
        textarea.setSelectionRange(s + pre.length + text.length, s + pre.length + text.length);
        if (window._updateWritingWordCount) window._updateWritingWordCount();
      });
    });
  }

  // ==================== INFINITE MIX ====================
  function renderInfiniteControls() {
    if (!GEN) return;
    const row = document.getElementById('inf-topics-row');
    row.innerHTML = GEN.TOPICS.map(t => {
      const active = infEnabledTopics.includes(t.id);
      return `<button type="button" class="inf-topic-chip ${active ? 'active' : ''}" data-inf-topic="${t.id}">${t.label}</button>`;
    }).join('');

    row.querySelectorAll('.inf-topic-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.infTopic;
        if (infEnabledTopics.includes(id)) {
          if (infEnabledTopics.length === 1) return;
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
    const q = GEN.generateNext({
      enabledTopics: infEnabledTopics,
      mcqOnly,
      seenKeys: new Set(state.seenGenKeys),
      forceTopic: forceTopic || null
    });

    const recordGen = (isCorrect) => {
      state.streak = isCorrect ? state.streak + 1 : 0;
      if (q.key && !state.seenGenKeys.includes(q.key)) state.seenGenKeys.push(q.key);
      saveState();
      document.getElementById('inf-unique-count').textContent = state.seenGenKeys.length;
    };

    renderInteractiveQuestion(document.getElementById('inf-card'), q, {
      hardMode: false,
      instantFeedback: true,
      nextLabel: 'Next Random →',
      extraAction: { label: 'Same topic, new sentence', onClick: (ok) => { recordGen(ok); loadNextInfiniteQuestion(q.genTopic); } },
      onAnswered: (ok) => { recordGen(ok); loadNextInfiniteQuestion(); }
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

  // ==================== MATERIALS & UPLOADS (VAULT + JSON + QUICK ADD) ====================
  function revokePreviewUrls() {
    previewObjectUrls.forEach(u => URL.revokeObjectURL(u));
    previewObjectUrls = [];
  }

  function downloadJsonFile(filename, obj) {
    const blob = new Blob([JSON.stringify(obj, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function renderVaultFilesForSelectedUnit() {
    if (!VAULT) return;
    revokePreviewUrls();
    const files = await VAULT.getFilesByUnit(selectedLibraryUnitId);
    document.getElementById('lib-files-badge').textContent = `${files.length} ${files.length === 1 ? 'file' : 'files'}`;
    const grid = document.getElementById('vault-files-grid');

    if (files.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;font-size:13px;color:var(--fg-muted);padding:12px 0;">No PDFs or photos attached to this unit yet. Drop files above to save them offline.</div>`;
      return;
    }

    grid.innerHTML = files.map(f => {
      const isImg = /^image\//i.test(f.type);
      const url = isImg && f.blob ? URL.createObjectURL(f.blob) : '';
      if (url) previewObjectUrls.push(url);
      return `
        <div class="vault-file-card">
          <div class="vault-thumb" data-preview-id="${escapeHtml(f.id)}">
            ${isImg && url
              ? `<img src="${url}" alt="${escapeHtml(f.name)}" />`
              : `<div class="vault-pdf-icon"><svg class="icon" style="width:28px;height:28px;" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg><span>PDF</span></div>`
            }
          </div>
          <div class="vault-file-info">
            <div class="vault-file-name" title="${escapeHtml(f.name)}">${escapeHtml(f.name)}</div>
            <div class="vault-file-meta">
              <span>${VAULT.formatSize(f.size)} · ${f.addedAt}</span>
              <button type="button" class="btn-ghost" style="height:24px;padding:0 6px;font-size:11px;color:var(--err);" data-del-file="${escapeHtml(f.id)}">Delete</button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('[data-preview-id]').forEach(el => {
      el.addEventListener('click', () => openFilePreview(el.dataset.previewId));
    });

    grid.querySelectorAll('[data-del-file]').forEach(btn => {
      btn.addEventListener('click', async () => {
        await VAULT.deleteFile(btn.dataset.delFile);
        await syncVaultMeta();
        renderVaultFilesForSelectedUnit();
      });
    });
  }

  async function openFilePreview(fileId) {
    if (!VAULT) return;
    const rec = await VAULT.getFileById(fileId);
    if (!rec || !rec.blob) return;
    const url = URL.createObjectURL(rec.blob);
    previewObjectUrls.push(url);

    const dialog = document.getElementById('file-preview-dialog');
    document.getElementById('fp-title').textContent = rec.name;
    document.getElementById('fp-meta').textContent = `${VAULT.formatSize(rec.size)} · Added ${rec.addedAt}`;
    const dl = document.getElementById('fp-download-link');
    dl.href = url;
    dl.download = rec.name;

    const mediaBox = document.getElementById('fp-media-box');
    if (/^image\//i.test(rec.type)) {
      mediaBox.innerHTML = `<img src="${url}" alt="${escapeHtml(rec.name)}" />`;
    } else {
      mediaBox.innerHTML = `<iframe src="${url}" title="${escapeHtml(rec.name)}"></iframe>`;
    }
    dialog.showModal();
  }

  function renderLibraryView() {
    if (!CM) return;
    const all = CM.getAllChapters();
    if (!all.some(c => c.id === selectedLibraryUnitId)) selectedLibraryUnitId = all[0].id;
    const sel = document.getElementById('lib-unit-select');
    sel.innerHTML = all.map(c =>
      `<option value="${escapeHtml(c.id)}" ${c.id === selectedLibraryUnitId ? 'selected' : ''}>${escapeHtml(c.badge)} — ${escapeHtml(c.title.replace(/^Unit \d+\s*[—-]\s*/i, ''))}</option>`
    ).join('');

    const current = all.find(c => c.id === selectedLibraryUnitId);
    const isExtraCustom = current && !current.courseUnit;
    const hasCustomOverlay = current && CM.loadCustomChapters().some(c => c.id === current.id);
    document.getElementById('lib-export-json-btn').hidden = !(isExtraCustom || hasCustomOverlay);
    document.getElementById('lib-delete-unit-btn').hidden = !isExtraCustom;

    // Quick add target dropdown: all 12 A2 units + extra custom packs + new daily pack
    const targetSel = document.getElementById('quick-add-target');
    const todayStr = new Date().toISOString().slice(0, 10);
    targetSel.innerHTML = all.map(c =>
      `<option value="${escapeHtml(c.id)}" ${c.id === selectedLibraryUnitId ? 'selected' : ''}>${escapeHtml(c.badge)} — ${escapeHtml(c.title.replace(/^Unit \d+\s*[—-]\s*/i, ''))}</option>`
    ).join('') + `<option value="__new_today__">+ New Daily Pack (${todayStr})</option>`;

    renderVaultFilesForSelectedUnit();
  }

  function renderQuickAddForm() {
    const form = document.getElementById('quick-add-form');
    if (qaMode === 'question') {
      form.innerHTML = `
        <div class="form-row-2">
          <input type="text" id="qa-topic" placeholder="Topic (e.g. Used to, Might)" />
          <input type="text" id="qa-prompt" placeholder="Sentence with _____ blank" required />
        </div>
        <div class="form-row-2">
          <input type="text" id="qa-opt0" placeholder="Option A" required />
          <input type="text" id="qa-opt1" placeholder="Option B" required />
          <input type="text" id="qa-opt2" placeholder="Option C" required />
          <input type="text" id="qa-opt3" placeholder="Option D" required />
        </div>
        <div class="form-row-2">
          <select id="qa-correct-idx">
            <option value="0">Correct: Option A</option>
            <option value="1">Correct: Option B</option>
            <option value="2">Correct: Option C</option>
            <option value="3">Correct: Option D</option>
          </select>
          <input type="text" id="qa-explain-en" placeholder="Short explanation in English" />
        </div>
        <input type="text" id="qa-explain-pt" placeholder="Optional Portuguese tip" />
        <div><button type="submit" class="btn-primary">Save 4-Option Question</button></div>
      `;
    } else if (qaMode === 'flashcard') {
      form.innerHTML = `
        <div class="form-row-2">
          <input type="text" id="qa-fc-front" placeholder="Word or expression (English)" required />
          <input type="text" id="qa-fc-tag" placeholder="Tag (e.g. Unit 11A)" />
        </div>
        <div class="form-row-2">
          <input type="text" id="qa-fc-en" placeholder="Simple meaning in English" required />
          <input type="text" id="qa-fc-pt" placeholder="Portuguese translation" required />
        </div>
        <input type="text" id="qa-fc-ex" placeholder="Example sentence in English" />
        <div><button type="submit" class="btn-primary">Save Flashcard</button></div>
      `;
    } else if (qaMode === 'dictionary') {
      form.innerHTML = `
        <input type="text" id="qa-dict-word" placeholder="Word or expression (e.g. umbrella, on time)" required />
        <div class="form-row-2">
          <input type="text" id="qa-dict-en" placeholder="Simple meaning in English" required />
          <input type="text" id="qa-dict-pt" placeholder="Portuguese meaning" required />
        </div>
        <div><button type="submit" class="btn-primary">Add to Dotted Dictionary</button></div>
      `;
    } else if (qaMode === 'rule') {
      form.innerHTML = `
        <input type="text" id="qa-rule-title" placeholder="Rule title (e.g. used to / didn't use to)" required />
        <input type="text" id="qa-rule-en" placeholder="Rule explanation in English" required />
        <input type="text" id="qa-rule-ex" placeholder="Example sentence (use **word** for bold)" />
        <div class="form-row-2">
          <input type="text" id="qa-rule-pt" placeholder="Portuguese explanation (optional)" />
          <input type="text" id="qa-rule-expt" placeholder="Portuguese example (optional)" />
        </div>
        <div><button type="submit" class="btn-primary">Save Rule Card</button></div>
      `;
    }
  }

  function initLibrary() {
    if (!CM) return;
    renderChapterSwitcher();
    renderQuickAddForm();

    document.getElementById('chapter-switcher').addEventListener('change', (e) => {
      switchActiveChapter(e.target.value);
    });

    document.getElementById('lib-unit-select').addEventListener('change', (e) => {
      selectedLibraryUnitId = e.target.value;
      renderLibraryView();
    });

    document.getElementById('lib-study-selected-btn').addEventListener('click', () => {
      switchActiveChapter(selectedLibraryUnitId);
      switchView('view-unit');
      switchUnitSubTab('sub-guide');
    });

    document.getElementById('lib-export-json-btn').addEventListener('click', () => {
      const ch = CM.loadCustomChapters().find(c => c.id === selectedLibraryUnitId);
      if (ch) downloadJsonFile(`${ch.id}.json`, ch);
    });

    document.getElementById('lib-delete-unit-btn').addEventListener('click', () => {
      if (confirm('Delete this custom unit?')) {
        CM.deleteCustomChapter(selectedLibraryUnitId);
        selectedLibraryUnitId = 'unit1';
        refreshAllForChapter();
        renderLibraryView();
      }
    });

    // PDF & Photo Upload (click + drag & drop)
    const vaultInput = document.getElementById('vault-file-input');
    const dropzone = document.getElementById('vault-dropzone');
    const vaultStatus = document.getElementById('vault-status');

    async function handleVaultFiles(fileList) {
      if (!VAULT || !fileList || fileList.length === 0) return;
      try {
        const added = await VAULT.addFiles(selectedLibraryUnitId, fileList);
        vaultStatus.className = 'studio-status ok';
        vaultStatus.textContent = `Saved ${added.length} file(s) offline to this unit.`;
        await syncVaultMeta();
        renderVaultFilesForSelectedUnit();
      } catch (err) {
        vaultStatus.className = 'studio-status err';
        vaultStatus.textContent = `Error saving file: ${err.message}`;
      }
    }

    vaultInput.addEventListener('change', (e) => { handleVaultFiles(e.target.files); e.target.value = ''; });
    dropzone.addEventListener('dragover', (e) => { e.preventDefault(); dropzone.classList.add('dragover'); });
    dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
    dropzone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragover');
      handleVaultFiles(e.dataTransfer.files);
    });

    // Create new unit
    document.getElementById('create-chapter-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const badge = document.getElementById('new-ch-badge').value.trim();
      const title = document.getElementById('new-ch-title').value.trim();
      const subtitle = document.getElementById('new-ch-subtitle').value.trim();
      if (!badge || !title) return;
      const created = CM.createEmptyChapter(badge, title, subtitle || `Created ${new Date().toISOString().slice(0, 10)}`);
      e.target.reset();
      switchActiveChapter(created.id);
      renderLibraryView();
    });

    // Import JSON
    const importStatus = document.getElementById('import-status-msg');
    function handleJsonImport(text) {
      try {
        const imported = CM.importJsonString(text);
        importStatus.className = 'studio-status ok';
        importStatus.textContent = `Imported "${imported[0].title}" (${imported[0].questions.length} Qs).`;
        document.getElementById('json-paste-area').value = '';
        switchActiveChapter(imported[0].id);
        renderLibraryView();
      } catch (err) {
        importStatus.className = 'studio-status err';
        importStatus.textContent = `Invalid JSON: ${err.message}`;
      }
    }

    document.getElementById('json-file-input').addEventListener('change', (e) => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = () => handleJsonImport(String(reader.result || ''));
      reader.readAsText(f);
      e.target.value = '';
    });

    document.getElementById('import-json-paste-btn').addEventListener('click', () => {
      const txt = document.getElementById('json-paste-area').value.trim();
      if (!txt) { importStatus.className = 'studio-status err'; importStatus.textContent = 'Paste JSON first.'; return; }
      handleJsonImport(txt);
    });

    document.getElementById('copy-ai-prompt-btn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(CM.AI_PROMPT_TEMPLATE);
        importStatus.className = 'studio-status ok';
        importStatus.textContent = 'AI prompt copied to clipboard.';
      } catch {
        document.getElementById('json-paste-area').value = CM.AI_PROMPT_TEMPLATE;
        importStatus.className = 'studio-status ok';
        importStatus.textContent = 'Prompt placed in box below — copy it.';
      }
    });

    document.getElementById('download-template-btn').addEventListener('click', () => {
      downloadJsonFile('chapter-template.json', {
        badge: 'Unit 11',
        title: 'Unit 11 — My New Chapter',
        subtitle: 'English File Pre-Intermediate',
        rules: [{ en: 'used to', defEn: 'Past habits that finished.', exEn: 'I **used to** live in Brazil.', defPt: 'Hábitos passados.', exPt: 'Eu costumava morar no Brasil.' }],
        questions: [{ category: 'grammar', categoryLabel: 'Grammar', type: 'mcq', prompt: 'Did you _____ play rugby?', options: ['use to', 'used to', 'using to', 'used'], answer: 'use to', explainEn: 'After Did, drop -d: use to.', explainPt: 'Depois de Did, perde o -d.' }],
        flashcards: [{ front: 'used to', backEn: 'Past habit', backPt: 'Costumava', example: 'I used to hate coffee.', tag: 'Unit 11' }],
        dictionary: { uniform: { en: 'special school clothes', pt: 'uniforme' } }
      });
    });

    // Quick Manual Add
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
        const created = CM.createEmptyChapter('Daily', `Daily Study (${today})`, 'Daily notes & exercises');
        targetId = created.id;
        CM.setActiveChapterId(created.id);
        selectedLibraryUnitId = created.id;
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
          qaStatus.textContent = 'Saved 4-option question.';
        } else if (qaMode === 'flashcard') {
          CM.addItemToChapter(targetId, 'flashcard', {
            front: document.getElementById('qa-fc-front').value,
            tag: document.getElementById('qa-fc-tag').value,
            backEn: document.getElementById('qa-fc-en').value,
            backPt: document.getElementById('qa-fc-pt').value,
            example: document.getElementById('qa-fc-ex').value
          });
          qaStatus.textContent = 'Saved flashcard.';
        } else if (qaMode === 'dictionary') {
          CM.addItemToChapter(targetId, 'dictionary', {
            word: document.getElementById('qa-dict-word').value,
            en: document.getElementById('qa-dict-en').value,
            pt: document.getElementById('qa-dict-pt').value
          });
          qaStatus.textContent = 'Added word to dotted dictionary.';
        } else if (qaMode === 'rule') {
          CM.addItemToChapter(targetId, 'rule', {
            en: document.getElementById('qa-rule-title').value,
            defEn: document.getElementById('qa-rule-en').value,
            exEn: document.getElementById('qa-rule-ex').value,
            defPt: document.getElementById('qa-rule-pt').value,
            exPt: document.getElementById('qa-rule-expt').value
          });
          qaStatus.textContent = 'Saved study rule.';
        }
        qaStatus.className = 'studio-status ok';
        e.target.reset();
        refreshAllForChapter();
        renderLibraryView();
      } catch (err) {
        qaStatus.className = 'studio-status err';
        qaStatus.textContent = err.message;
      }
    });
  }

  // ==================== BOOT ====================
  function registerServiceWorker() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      const hadController = Boolean(navigator.serviceWorker.controller);
      let reloading = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (!hadController || reloading) return;
        reloading = true;
        window.location.reload();
      });
      navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
        .then((reg) => { reg.update().catch(() => {}); })
        .catch(() => {});
    }
  }

  function init() {
    initNavigation();
    initVocabPopover();
    initDialogs();
    initLibrary();
    renderGuide();
    initPractice();
    initInfinite();
    initExam();
    renderReadingLab();
    initFlashcardsAndWriting();
    renderHomeDashboard();
    updateStatsUi();
    syncVaultMeta();
    registerServiceWorker();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
