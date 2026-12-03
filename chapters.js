// Multi-Chapter Manager: lets the student switch chapters, upload .json packs,
// paste AI-generated chapters, create daily questions/flashcards/words, and export backups!
window.CHAPTER_MANAGER = (function () {
  'use strict';

  const CUSTOM_CHAPTERS_KEY = 'study_lab_custom_chapters_v1';
  const ACTIVE_CHAPTER_KEY = 'study_lab_active_chapter_v1';

  const BUILTIN_UNIT1 = window.UNIT1_DATA ? {
    id: 'unit1',
    builtin: true,
    badge: window.UNIT1_DATA.badge,
    title: window.UNIT1_DATA.title,
    subtitle: window.UNIT1_DATA.subtitle,
    createdAt: '2026-01-01',
    getGuide: () => window.UNIT1_DATA.guide,
    getQuestions: () => window.UNIT1_DATA.questions || [],
    getReadings: () => window.UNIT1_DATA.readings || [],
    getFlashcards: () => window.UNIT1_DATA.flashcards || [],
    getWriting: () => window.UNIT1_DATA.writing || null
  } : null;

  const BUILTIN_UNIT10 = {
    id: 'unit10',
    builtin: true,
    badge: 'Unit 10',
    title: 'Unit 10 — Movement, Phrasal Verbs & Passive',
    subtitle: 'English File Pre-Intermediate (4th Edition)',
    createdAt: '2026-01-01',
    getGuide: () => window.UNIT10_GUIDE,
    getQuestions: () => window.UNIT10_QUESTIONS || [],
    getReadings: () => window.UNIT10_READINGS || [],
    getFlashcards: () => (window.UNIT10_GUIDE && window.UNIT10_GUIDE.flashcards) || [],
    getWriting: () => null
  };

  const BUILTIN_UNITS = [BUILTIN_UNIT1, BUILTIN_UNIT10].filter(Boolean);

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
      return localStorage.getItem(ACTIVE_CHAPTER_KEY) || 'unit10';
    } catch {
      return 'unit10';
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

  // Ensures any imported or created chapter matches the exact internal structure
  function normalizeChapter(raw) {
    const id = raw.id && raw.id !== 'unit10'
      ? String(raw.id)
      : `ch_${slugify(raw.title || raw.badge)}_${Date.now().toString(36)}`;
    const badge = String(raw.badge || 'Custom').trim();
    const title = String(raw.title || 'New Study Chapter').trim();
    const subtitle = String(raw.subtitle || 'Custom Study Pack').trim();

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
    const list = customList || loadCustomChapters();
    for (const ch of list) {
      if (ch.dictionary) window.UNIT10_DICTIONARY.addEntries(ch.dictionary);
    }
  }

  function getAllChapters() {
    const customs = loadCustomChapters();
    return [...BUILTIN_UNITS, ...customs];
  }

  function getActiveChapter() {
    const id = getActiveChapterId();
    const all = getAllChapters();
    return all.find(c => c.id === id) || BUILTIN_UNIT1 || BUILTIN_UNIT10;
  }

  function upsertCustomChapter(chapterObj) {
    const normalized = normalizeChapter(chapterObj);
    const list = loadCustomChapters();
    const idx = list.findIndex(c => c.id === normalized.id);
    if (idx >= 0) list[idx] = normalized;
    else list.push(normalized);
    saveCustomChapters(list);
    return normalized;
  }

  function deleteCustomChapter(id) {
    const list = loadCustomChapters().filter(c => c.id !== id);
    saveCustomChapters(list);
    if (getActiveChapterId() === id) setActiveChapterId('unit10');
  }

  function createEmptyChapter(badge, title, subtitle) {
    return upsertCustomChapter({
      badge: badge || 'Daily',
      title: title || 'New Chapter',
      subtitle: subtitle || 'My study notes & exercises',
      rules: [],
      questions: [],
      flashcards: [],
      readings: [],
      dictionary: {}
    });
  }

  function addItemToChapter(chapterId, itemType, payload) {
    const list = loadCustomChapters();
    const ch = list.find(c => c.id === chapterId);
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
    // Accept either a single chapter object or an array of chapters
    const arr = Array.isArray(parsed) ? parsed : [parsed];
    const imported = [];
    for (const item of arr) {
      if (!item || typeof item !== 'object' || !item.title) {
        throw new Error('Each chapter must have at least a "title" field.');
      }
      // Validate all MCQ questions have 4 options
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

  // Ready-to-copy prompt so the user can generate a compatible JSON chapter from ANY PDF/photo/topic!
  const AI_PROMPT_TEMPLATE = `Create a valid JSON study pack for my English Study Lab app based on the topic/PDF I am sending.
Rules:
- All prompts, rules, examples, and definitions must be in clear Pre-Intermediate English (NO mixing Portuguese inside English sentences).
- Include Portuguese translations separately in "explainPt", "defPt", "exPt", "backPt", and "dictionary[word].pt".
- EVERY multiple-choice question ("type": "mcq") MUST have EXACTLY 4 unique options in "options", and "answer" must match one of them.
- Include at least 15 varied questions, 6-10 grammar/vocab rules, 10 flashcards, and 10 useful dictionary words.

Return ONLY valid JSON following this exact format:
{
  "badge": "Unit 11",
  "title": "Unit 11 — Used to, Might & So/Neither",
  "subtitle": "English File Pre-Intermediate",
  "rules": [
    {
      "en": "used to + infinitive",
      "defEn": "Used for past habits or states that are no longer true now.",
      "exEn": "I **used to** live in Brazil, but now I live in Ireland.",
      "defPt": "Usado para hábitos ou situações do passado que não acontecem mais.",
      "exPt": "Eu costumava morar no Brasil, mas agora moro na Irlanda."
    }
  ],
  "questions": [
    {
      "category": "used_to",
      "categoryLabel": "Used to",
      "type": "mcq",
      "prompt": "Did you _____ play football when you were at school?",
      "options": ["used to", "use to", "using to", "use"],
      "answer": "use to",
      "explainEn": "In questions with <em>Did</em>, drop the -d: <strong>Did you use to...?</strong>",
      "explainPt": "Em perguntas com Did, o verbo perde o -d: <strong>Did you use to...?</strong>"
    }
  ],
  "flashcards": [
    {
      "front": "used to",
      "backEn": "Past habit or state that is finished now",
      "backPt": "Costumava (hábito no passado)",
      "example": "She used to hate coffee, but now she loves it.",
      "tag": "Grammar 11A"
    }
  ],
  "dictionary": {
    "uniform": { "en": "special clothes worn by students at school", "pt": "uniforme" }
  }
}`;

  // Sync saved custom dictionary words immediately on load
  syncAllCustomDictionaryWords();

  return {
    BUILTIN_UNIT10,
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
