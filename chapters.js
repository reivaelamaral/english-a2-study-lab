// English A2 Multi-Unit Manager (Units 1–12 + Custom Packs)
// Manages all 12 Pre-Intermediate (CEFR A2) course units, custom user additions,
// JSON import/export, and automatic dotted-dictionary syncing.
window.CHAPTER_MANAGER = (function () {
  'use strict';

  const CUSTOM_CHAPTERS_KEY = 'study_lab_custom_chapters_v1';
  const ACTIVE_CHAPTER_KEY = 'study_lab_active_chapter_v1';

  const COURSE_CATALOG = [
    {
      id: 'work_hotel',
      num: 0,
      badge: 'Work & Jobs',
      title: 'Work Vocabulary — Kitchen Porter, Cleaner & Housekeeping',
      subtitle: 'Level A2 · Learn the words first, then use them in short hotel & interview sentences',
      hasBuiltinContent: () => Boolean(window.WORK_HOTEL_DATA),
      getGuide: () => (window.WORK_HOTEL_DATA ? window.WORK_HOTEL_DATA.guide : null),
      getQuestions: () => (window.WORK_HOTEL_DATA ? window.WORK_HOTEL_DATA.questions || [] : []),
      getReadings: () => (window.WORK_HOTEL_DATA ? window.WORK_HOTEL_DATA.readings || [] : []),
      getFlashcards: () => (window.WORK_HOTEL_DATA ? window.WORK_HOTEL_DATA.flashcards || [] : []),
      getWriting: () => (window.WORK_HOTEL_DATA ? window.WORK_HOTEL_DATA.writing || null : null)
    },
    {
      id: 'unit1',
      num: 1,
      badge: 'Unit 1',
      title: 'Unit 1 — Word Order, Present Tenses & Describing People',
      subtitle: 'CEFR A2 · Present Simple/Continuous, Personality, Appearance & Clothes',
      hasBuiltinContent: () => Boolean(window.UNIT1_DATA),
      getGuide: () => (window.UNIT1_DATA ? window.UNIT1_DATA.guide : null),
      getQuestions: () => (window.UNIT1_DATA ? window.UNIT1_DATA.questions || [] : []),
      getReadings: () => (window.UNIT1_DATA ? window.UNIT1_DATA.readings || [] : []),
      getFlashcards: () => (window.UNIT1_DATA ? window.UNIT1_DATA.flashcards || [] : []),
      getWriting: () => (window.UNIT1_DATA ? window.UNIT1_DATA.writing || null : null)
    },
    {
      id: 'unit2',
      num: 2,
      badge: 'Unit 2',
      title: 'Unit 2 — Past Tenses, in/on/at, Connectors & -ed Sounds',
      subtitle: 'CEFR A2 · File Test 2A, -ed (/t/ /d/ /ɪd/), in/on/at Pyramid & Connectors',
      hasBuiltinContent: () => Boolean(window.UNIT2_DATA),
      getGuide: () => (window.UNIT2_DATA ? window.UNIT2_DATA.guide : null),
      getQuestions: () => (window.UNIT2_DATA ? window.UNIT2_DATA.questions || [] : []),
      getReadings: () => (window.UNIT2_DATA ? window.UNIT2_DATA.readings || [] : []),
      getFlashcards: () => (window.UNIT2_DATA ? window.UNIT2_DATA.flashcards || [] : []),
      getWriting: () => (window.UNIT2_DATA ? window.UNIT2_DATA.writing || null : null)
    },
    {
      id: 'unit3',
      num: 3,
      badge: 'Unit 3',
      title: 'Unit 3 — Future Plans, Airports, Verbs + Prepositions & Relative Clauses',
      subtitle: 'CEFR A2 · Going to, Present Continuous, Airports, Verbs + Preps, who/which/where & Paraphrasing',
      hasBuiltinContent: () => Boolean(window.UNIT3_DATA),
      getGuide: () => (window.UNIT3_DATA ? window.UNIT3_DATA.guide : null),
      getQuestions: () => (window.UNIT3_DATA ? window.UNIT3_DATA.questions || [] : []),
      getReadings: () => (window.UNIT3_DATA ? window.UNIT3_DATA.readings || [] : []),
      getFlashcards: () => (window.UNIT3_DATA ? window.UNIT3_DATA.flashcards || [] : []),
      getWriting: () => (window.UNIT3_DATA ? window.UNIT3_DATA.writing || null : null)
    },
    {
      id: 'unit4',
      num: 4,
      badge: 'Unit 4',
      title: 'Unit 4 — Present Perfect & Indefinite Pronouns',
      subtitle: 'CEFR A2 · Yet, Just, Already, Housework, Shopping & -ed/-ing Adjectives'
    },
    {
      id: 'unit5',
      num: 5,
      badge: 'Unit 5',
      title: 'Unit 5 — Comparatives, Superlatives & Quantifiers',
      subtitle: 'CEFR A2 · Too, Enough, Time Expressions, Cities & Health'
    },
    {
      id: 'unit6',
      num: 6,
      badge: 'Unit 6',
      title: 'Unit 6 — Predictions (will / won’t) & Verb Review',
      subtitle: 'CEFR A2 · Decisions, Offers, Promises, Opposite Verbs & Dreams'
    },
    {
      id: 'unit7',
      num: 7,
      badge: 'Unit 7',
      title: 'Unit 7 — Infinitives, Gerunds, have to & must',
      subtitle: 'CEFR A2 · Verb + to / -ing, Modals of Obligation & Modifiers'
    },
    {
      id: 'unit8',
      num: 8,
      badge: 'Unit 8',
      title: 'Unit 8 — Should, First Conditional & Possessives',
      subtitle: 'CEFR A2 · Advice, Get Phrases, Confusing Verbs & Adverbs of Manner'
    },
    {
      id: 'unit9',
      num: 9,
      badge: 'Unit 9',
      title: 'Unit 9 — Second Conditional & Present Perfect (for / since)',
      subtitle: 'CEFR A2 · Animals, Phobias, Biographies & Word Building'
    },
    {
      id: 'unit10',
      num: 10,
      badge: 'Unit 10',
      title: 'Unit 10 — Movement, Phrasal Verbs & The Passive',
      subtitle: 'CEFR A2 · Prepositions of Movement, Sports, Countries & Inventions',
      hasBuiltinContent: () => Boolean(window.UNIT10_QUESTIONS),
      getGuide: () => window.UNIT10_GUIDE || null,
      getQuestions: () => window.UNIT10_QUESTIONS || [],
      getReadings: () => window.UNIT10_READINGS || [],
      getFlashcards: () => (window.UNIT10_GUIDE && window.UNIT10_GUIDE.flashcards) || [],
      getWriting: () => null
    },
    {
      id: 'unit11',
      num: 11,
      badge: 'Unit 11',
      title: 'Unit 11 — Used to, Might & So / Neither',
      subtitle: 'CEFR A2 · School Subjects, Word Building & Expressing Similarity'
    },
    {
      id: 'unit12',
      num: 12,
      badge: 'Unit 12',
      title: 'Unit 12 — Past Perfect & Reported Speech',
      subtitle: 'CEFR A2 · Questions Without Auxiliaries, Say vs Tell & Revision'
    }
  ];

  const COURSE_IDS = new Set(COURSE_CATALOG.map(u => u.id));

  function loadCustomChapters() {
    try {
      const raw = JSON.parse(localStorage.getItem(CUSTOM_CHAPTERS_KEY) || '[]');
      return Array.isArray(raw) ? raw.map(normalizeChapter) : [];
    } catch {
      return [];
    }
  }

  function saveCustomChapters(list) {
    try {
      localStorage.setItem(CUSTOM_CHAPTERS_KEY, JSON.stringify(list));
    } catch {
      // ignore quota errors
    }
    syncAllCustomDictionaryWords(list);
  }

  function getActiveChapterId() {
    try {
      return localStorage.getItem(ACTIVE_CHAPTER_KEY) || 'unit1';
    } catch {
      return 'unit1';
    }
  }

  function setActiveChapterId(id) {
    try {
      localStorage.setItem(ACTIVE_CHAPTER_KEY, id);
    } catch {
      // ignore
    }
  }

  function slugify(str) {
    return String(str || 'chapter')
      .toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'chapter';
  }

  function matchCourseId(raw) {
    const rawId = String(raw.id || '').trim().toLowerCase();
    if (COURSE_IDS.has(rawId)) return rawId;
    const badgeMatch = String(raw.badge || '').trim().match(/^unit\s*(\d{1,2})$/i);
    if (badgeMatch) {
      const candidate = `unit${Number(badgeMatch[1])}`;
      if (COURSE_IDS.has(candidate)) return candidate;
    }
    return null;
  }

  // Ensures any imported or created chapter matches the exact internal structure
  function normalizeChapter(raw) {
    const matchedCourse = matchCourseId(raw);
    const id = matchedCourse
      ? matchedCourse
      : (raw.id ? String(raw.id) : `ch_${slugify(raw.title || raw.badge)}_${Date.now().toString(36)}`);
    const badge = String(raw.badge || 'Custom').trim();
    const title = String(raw.title || 'New Study Chapter').trim();
    const subtitle = String(raw.subtitle || 'CEFR A2 Custom Study Pack').trim();

    const rawQuestions = Array.isArray(raw.questions) ? raw.questions : [];
    const questions = rawQuestions.map((q, idx) => {
      const qType = q.type || 'mcq';
      const base = {
        id: q.id || `${id}_q${idx + 1}`,
        category: q.category || 'general',
        categoryLabel: q.categoryLabel || q.topic || 'General',
        exam: q.exam || badge,
        type: qType,
        prompt: q.prompt || '',
        explainEn: q.explainEn || q.explain || 'Review this rule in the Study Guide.',
        explainPt: q.explainPt || ''
      };
      if (qType === 'mcq' || qType === 'sound') {
        base.options = Array.isArray(q.options) ? q.options.slice(0, 4) : [];
        base.answer = q.answer || base.options[0] || '';
        if (qType === 'sound') {
          base.referenceWord = q.referenceWord || base.answer;
          base.phoneme = q.phoneme || 'Sound';
        }
      } else if (qType === 'fill') {
        base.answer = q.answer || '';
        base.accepted = Array.isArray(q.accepted) ? q.accepted : [base.answer];
        base.choices = Array.isArray(q.choices) ? q.choices : null;
      } else if (qType === 'passive') {
        base.original = q.original || '';
        base.starter = q.starter || '';
        base.answer = q.answer || '';
        base.accepted = Array.isArray(q.accepted) ? q.accepted : [base.answer];
        base.wordBank = Array.isArray(q.wordBank) ? q.wordBank : base.answer.split(/\s+/);
      } else if (qType === 'stress') {
        base.word = q.word || '';
        base.syllables = Array.isArray(q.syllables) ? q.syllables : [base.word];
        base.stressIndex = Number(q.stressIndex || 0);
      }
      return base;
    }).filter(q => q.prompt || q.original || q.word);

    const flashcards = (Array.isArray(raw.flashcards) ? raw.flashcards : []).map((fc, idx) => ({
      id: fc.id || `${id}_fc${idx + 1}`,
      deck: fc.deck || 'custom',
      front: String(fc.front || '').trim(),
      backEn: String(fc.backEn || fc.back || '').trim(),
      backPt: String(fc.backPt || fc.pt || '').trim(),
      example: String(fc.example || '').trim(),
      tag: String(fc.tag || badge).trim()
    })).filter(fc => fc.front);

    const rules = (Array.isArray(raw.rules) ? raw.rules : []).map(r => ({
      en: String(r.en || r.title || '').trim(),
      defEn: String(r.defEn || r.ruleEn || '').trim(),
      exEn: String(r.exEn || r.example || '').trim(),
      defPt: String(r.defPt || r.rulePt || '').trim(),
      exPt: String(r.exPt || '').trim(),
      audio: String(r.audio || r.exEn || r.en || '').replace(/\*\*/g, '').trim()
    })).filter(r => r.en);

    const readings = Array.isArray(raw.readings) ? raw.readings : [];
    const dictionary = (raw.dictionary && typeof raw.dictionary === 'object') ? raw.dictionary : {};

    return {
      id,
      builtin: false,
      badge,
      title,
      subtitle,
      createdAt: raw.createdAt || new Date().toISOString().slice(0, 10),
      rules,
      questions,
      flashcards,
      readings,
      dictionary
    };
  }

  function syncAllCustomDictionaryWords(customList) {
    if (!window.UNIT10_DICTIONARY || !window.UNIT10_DICTIONARY.addEntries) return;
    if (window.UNIT1_DATA && window.UNIT1_DATA.dictionary) {
      window.UNIT10_DICTIONARY.addEntries(window.UNIT1_DATA.dictionary);
    }
    if (window.UNIT2_DATA && window.UNIT2_DATA.dictionary) {
      window.UNIT10_DICTIONARY.addEntries(window.UNIT2_DATA.dictionary);
    }
    if (window.UNIT3_DATA && window.UNIT3_DATA.dictionary) {
      window.UNIT10_DICTIONARY.addEntries(window.UNIT3_DATA.dictionary);
    }
    if (window.WORK_HOTEL_DATA && window.WORK_HOTEL_DATA.dictionary) {
      window.UNIT10_DICTIONARY.addEntries(window.WORK_HOTEL_DATA.dictionary);
    }
    const list = customList || loadCustomChapters();
    for (const ch of list) {
      if (ch.dictionary) window.UNIT10_DICTIONARY.addEntries(ch.dictionary);
    }
  }

  // Returns all 12 A2 course units in order (merging any custom items added to unit2–unit12),
  // followed by any extra standalone custom/daily chapters.
  function getAllChapters() {
    const customs = loadCustomChapters();
    const customById = new Map(customs.map(c => [c.id, c]));

    const courseChapters = COURSE_CATALOG.map(spec => {
      const userOverlay = customById.get(spec.id);
      const isBuiltinFull = Boolean(spec.hasBuiltinContent && spec.hasBuiltinContent());
      return {
        id: spec.id,
        num: spec.num,
        courseUnit: true,
        builtin: isBuiltinFull,
        badge: spec.badge,
        title: spec.title,
        subtitle: spec.subtitle,
        createdAt: '2026-01-01',
        rules: userOverlay ? userOverlay.rules : [],
        getGuide: () => (spec.getGuide ? spec.getGuide() : null),
        getQuestions: () => {
          const base = spec.getQuestions ? spec.getQuestions() : [];
          const extra = userOverlay ? userOverlay.questions : [];
          return extra.length ? [...base, ...extra] : base;
        },
        getReadings: () => {
          const base = spec.getReadings ? spec.getReadings() : [];
          const extra = userOverlay ? userOverlay.readings : [];
          return extra.length ? [...base, ...extra] : base;
        },
        getFlashcards: () => {
          const base = spec.getFlashcards ? spec.getFlashcards() : [];
          const extra = userOverlay ? userOverlay.flashcards : [];
          return extra.length ? [...base, ...extra] : base;
        },
        getWriting: () => (spec.getWriting ? spec.getWriting() : null)
      };
    });

    const extraCustoms = customs.filter(c => !COURSE_IDS.has(c.id));
    return [...courseChapters, ...extraCustoms];
  }

  function getActiveChapter() {
    const id = getActiveChapterId();
    const all = getAllChapters();
    return all.find(c => c.id === id) || all[0];
  }

  function upsertCustomChapter(chapterObj) {
    const normalized = normalizeChapter(chapterObj);
    const list = loadCustomChapters();
    const idx = list.findIndex(c => c.id === normalized.id);
    if (idx >= 0) {
      // If importing into an existing course unit, merge nicely
      const prev = list[idx];
      list[idx] = {
        ...normalized,
        rules: normalized.rules.length ? normalized.rules : prev.rules,
        questions: normalized.questions.length ? normalized.questions : prev.questions,
        flashcards: normalized.flashcards.length ? normalized.flashcards : prev.flashcards,
        readings: normalized.readings.length ? normalized.readings : prev.readings,
        dictionary: { ...prev.dictionary, ...normalized.dictionary }
      };
    } else {
      list.push(normalized);
    }
    saveCustomChapters(list);
    return normalized;
  }

  function deleteCustomChapter(id) {
    const list = loadCustomChapters().filter(c => c.id !== id);
    saveCustomChapters(list);
    if (getActiveChapterId() === id) setActiveChapterId('unit1');
  }

  function createEmptyChapter(badge, title, subtitle) {
    return upsertCustomChapter({
      badge: badge || 'Daily',
      title: title || 'New Chapter',
      subtitle: subtitle || 'CEFR A2 study notes & exercises',
      rules: [],
      questions: [],
      flashcards: [],
      readings: [],
      dictionary: {}
    });
  }

  function addItemToChapter(chapterId, itemType, payload) {
    const list = loadCustomChapters();
    let ch = list.find(c => c.id === chapterId);
    if (!ch && COURSE_IDS.has(chapterId)) {
      const spec = COURSE_CATALOG.find(u => u.id === chapterId);
      ch = normalizeChapter({
        id: spec.id,
        badge: spec.badge,
        title: spec.title,
        subtitle: spec.subtitle,
        rules: [],
        questions: [],
        flashcards: [],
        readings: [],
        dictionary: {}
      });
      list.push(ch);
    }
    if (!ch) throw new Error('Chapter not found');

    if (itemType === 'question') {
      ch.questions.push({
        id: `${ch.id}_q_${Date.now().toString(36)}`,
        category: slugify(payload.topic || 'general'),
        categoryLabel: payload.topic || 'General',
        exam: ch.badge,
        type: 'mcq',
        prompt: payload.prompt.trim(),
        options: payload.options.map(o => o.trim()),
        answer: payload.answer.trim(),
        explainEn: payload.explainEn.trim() || 'Check your class notes for this rule.',
        explainPt: payload.explainPt.trim() || ''
      });
    } else if (itemType === 'flashcard') {
      ch.flashcards.push({
        id: `${ch.id}_fc_${Date.now().toString(36)}`,
        deck: 'custom',
        front: payload.front.trim(),
        backEn: payload.backEn.trim(),
        backPt: payload.backPt.trim(),
        example: payload.example.trim(),
        tag: payload.tag.trim() || ch.badge
      });
    } else if (itemType === 'rule') {
      ch.rules.push({
        en: payload.en.trim(),
        defEn: payload.defEn.trim(),
        exEn: payload.exEn.trim(),
        defPt: payload.defPt.trim(),
        exPt: payload.exPt.trim(),
        audio: payload.exEn.replace(/\*\*/g, '').trim() || payload.en.trim()
      });
    } else if (itemType === 'dictionary') {
      const key = payload.word.trim().toLowerCase();
      if (key) {
        ch.dictionary[key] = {
          en: payload.en.trim(),
          pt: payload.pt.trim()
        };
      }
    }

    saveCustomChapters(list);
    return ch;
  }

  function importJsonString(jsonStr) {
    const parsed = JSON.parse(jsonStr);
    const arr = Array.isArray(parsed) ? parsed : [parsed];
    const imported = [];
    for (const item of arr) {
      if (!item || typeof item !== 'object' || !item.title) {
        throw new Error('Each chapter must have at least a "title" field.');
      }
      if (Array.isArray(item.questions)) {
        for (const q of item.questions) {
          if ((q.type || 'mcq') === 'mcq' && (!Array.isArray(q.options) || q.options.length < 2)) {
            throw new Error(`Question "${q.prompt || '?'}" needs valid options.`);
          }
        }
      }
      imported.push(upsertCustomChapter(item));
    }
    return imported;
  }

  const AI_PROMPT_TEMPLATE = `Create a valid JSON study pack for my English A2 Study Lab app based on the topic/PDF I am sending.
Rules:
- All prompts, rules, examples, and definitions must be in clear CEFR A2 Pre-Intermediate English (NO mixing Portuguese inside English sentences).
- Include Portuguese translations separately in "explainPt", "defPt", "exPt", "backPt", and "dictionary[word].pt".
- EVERY multiple-choice question ("type": "mcq") MUST have EXACTLY 4 unique options in "options", and "answer" must match one of them.
- Include at least 15 varied questions, 6-10 grammar/vocab rules, 10 flashcards, and 10 useful dictionary words.

Return ONLY valid JSON following this exact format:
{
  "badge": "Unit 2",
  "title": "Unit 2 — Past Simple, Past Continuous & Connectors",
  "subtitle": "CEFR A2 Pre-Intermediate",
  "rules": [
    {
      "en": "Past Continuous (was/were + -ing)",
      "defEn": "Used for an action in progress at a specific moment in the past.",
      "exEn": "It **was raining** when we arrived in Dublin.",
      "defPt": "Usado para uma ação que estava acontecendo em um momento do passado.",
      "exPt": "Estava chovendo quando chegamos em Dublin."
    }
  ],
  "questions": [
    {
      "category": "past_tenses",
      "categoryLabel": "Past Simple & Continuous",
      "type": "mcq",
      "prompt": "What _____ when I called you last night?",
      "options": ["were you doing", "did you doing", "are you doing", "was you doing"],
      "answer": "were you doing",
      "explainEn": "Use Past Continuous (<strong>were you doing</strong>) for an action in progress at that moment.",
      "explainPt": "Use Past Continuous (<strong>were you doing</strong>) para algo que estava acontecendo naquela hora."
    }
  ],
  "flashcards": [
    {
      "front": "go sightseeing",
      "backEn": "Visit famous places as a tourist",
      "backPt": "Fazer passeio turístico",
      "example": "We went sightseeing in Galway.",
      "tag": "Unit 2A"
    }
  ],
  "dictionary": {
    "sightseeing": { "en": "visiting interesting places as a tourist", "pt": "turismo / passeio turístico" }
  }
}`;

  syncAllCustomDictionaryWords();

  return {
    COURSE_CATALOG,
    AI_PROMPT_TEMPLATE,
    getAllChapters,
    getActiveChapter,
    getActiveChapterId,
    setActiveChapterId,
    loadCustomChapters,
    upsertCustomChapter,
    deleteCustomChapter,
    createEmptyChapter,
    addItemToChapter,
    importJsonString,
    normalizeChapter
  };
})();
