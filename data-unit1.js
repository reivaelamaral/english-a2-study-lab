// Complete Unit 1 Study Package (English File 4e Pre-Intermediate File Tests 1A & 1B + NEF Test Booklet)
// 100% English-First with optional PT-BR translations, ALL MCQs have 4 options (A-D)!
window.UNIT1_DATA = {
  id: 'unit1',
  builtin: true,
  badge: 'Unit 1',
  title: 'Unit 1 — Word Order, Present Tenses & Describing People',
  subtitle: 'English File Pre-Intermediate · File Tests 1A, 1B & Test Booklet',

  // ==================== STUDY GUIDE ====================
  guide: {
    modules: [
      {
        id: 'u1_word_order',
        badge: 'Unit 1A',
        title: 'Word Order in Questions (QUASI & ASI)',
        titlePt: 'Ordem das Palavras em Perguntas (QUASI e ASI)',
        subtitle: 'How to put English questions in the right order every single time',
        subtitlePt: 'Como montar perguntas em inglês na ordem certa sem errar nunca',
        introEn: 'In English, questions follow a strict recipe: Question word + Auxiliary + Subject + Infinitive (QUASI). For Yes/No questions, just drop the Question word (ASI)!',
        introPt: 'Em inglês, quase toda pergunta segue a fórmula QUASI: Palavra de pergunta + Auxiliar (do/does/did/are/can) + Pessoa (Sujeito) + Verbo!',
        sections: [
          {
            heading: '1. The QUASI / ASI Recipe',
            type: 'table',
            headers: ['Question word (Q)', 'Auxiliary (A)', 'Subject (S)', 'Infinitive / Main Verb (I)'],
            rows: [
              ['Why', 'are', 'they', 'wearing tracksuits?'],
              ['How many cups of tea', 'did', 'you', 'drink?'],
              ['Which school', 'does', 'Tessa', 'go to?'],
              ['What', 'are', 'you', 'studying at university?'],
              ['— (Yes/No)', 'Do', 'you', 'read the news headlines every day?'],
              ['— (Yes/No)', 'Can', 'Eryk', 'play any musical instruments?']
            ],
            notePt: 'Dica de ouro: o auxiliar (do, does, did, are, can) SEMPRE vem ANTES da pessoa (you, they, Tessa, Eryk)!'
          },
          {
            heading: '2. Common Exam Traps in Word Order',
            type: 'callout',
            tone: 'coral',
            titleEn: 'Watch out for prepositions at the END & "How many..." phrases!',
            bodyEn: '• Prepositions like <em>to</em> or <em>at</em> often stay at the end: <strong>Which school does Sophia go to?</strong> / <strong>What are you listening to?</strong><br>• Keep <em>How many + noun</em> glued together at the start: <strong>How many cups of coffee</strong> did you drink?<br>• Never put the subject before the auxiliary: ❌ <em>Why you are wearing...</em> → ✅ <strong>Why are you wearing...</strong>',
            titlePt: 'Pegadinhas clássicas da Prova 1A e 1B:',
            bodyPt: '• Preposições como <em>to</em> ficam no final: <em>Which school does Tessa go to?</em><br>• <em>How many + substantivo</em> ficam grudados no começo: <em>How many cups of tea did you drink?</em><br>• Nunca coloque a pessoa antes de <em>are/do/does/did</em> na pergunta!'
          }
        ]
      },
      {
        id: 'u1_present',
        badge: 'Unit 1B & 1C',
        title: 'Present Simple vs Present Continuous',
        titlePt: 'Presente Simples vs Presente Contínuo',
        subtitle: 'Habits and facts vs actions happening right now or temporarily',
        subtitlePt: 'Hábitos e fatos permanentes vs ações acontecendo agora ou por um tempo',
        introEn: 'Both tenses talk about the present, but they have completely different jobs. Watch time clues like "every day" (Simple) vs "now / today / at the moment / Listen!" (Continuous).',
        introPt: 'Os dois falam do presente, mas têm funções diferentes! Olhe as pistas de tempo: "every day" = Simples; "now / today / at the moment / Listen!" = Contínuo (-ing).',
        sections: [
          {
            heading: '1. Side-by-Side Comparison',
            type: 'versus',
            left: {
              word: 'PRESENT SIMPLE',
              meaningEn: 'Habits, routines, permanent facts, and stative verbs (love, like, prefer, want, need, know).',
              meaningPt: 'Hábitos, rotina, fatos fixos e verbos de sentimento/opinião (love, prefer, want, know).',
              examples: ['I live in Madrid and I love the theatre.', 'Colette reads the news headlines every day.', 'We don’t know Julieta very well.']
            },
            right: {
              word: 'PRESENT CONTINUOUS (be + -ing)',
              meaningEn: 'Actions happening right now, around now (temporary), or in a photo.',
              meaningPt: 'Ações acontecendo agora mesmo, temporariamente (ex: nas férias), ou numa foto.',
              examples: ['Listen! Someone is playing the violin.', 'It’s the holidays, so I’m not studying – I’m working in a shop.', 'Are you learning any languages at the moment?']
            }
          },
          {
            heading: '2. Exam Trap: Non-Action (Stative) Verbs!',
            type: 'callout',
            tone: 'amber',
            titleEn: 'NEVER use -ing with these verbs on the exam:',
            bodyEn: '<strong>love, like, hate, prefer, want, need, know, understand, believe</strong>.<br>Even if the email talks about "now", use Present Simple: ✅ <em>I <strong>want</strong> some extra money</em> (❌ NOT <em>I am wanting</em>) · ✅ <em>Do you <strong>prefer</strong> the cinema?</em>',
            titlePt: 'Regra de ouro do e-mail da Paloma / Stefan na prova:',
            bodyPt: 'Os verbos <strong>love, prefer, want, need, know</strong> NÃO usam -ing! Mesmo no meio de um texto no contínuo, eles ficam no Present Simple.'
          }
        ]
      },
      {
        id: 'u1_people_clothes',
        badge: 'Unit 1B & 1C',
        title: 'Personality, Appearance & Clothes',
        titlePt: 'Personalidade, Aparência e Roupas',
        subtitle: 'Key vocabulary tested in File Tests 1A & 1B and the Test Booklet',
        subtitlePt: 'Vocabulário que cai diretamente nas Provas 1A, 1B e no Booklet',
        introEn: 'Learn the exact opposites for personality (generous ≠ mean, lazy ≠ hard-working, extrovert ≠ shy) and key clothes definitions!',
        introPt: 'Decore os pares de opostos de personalidade e as definições exatas de roupas que caem na prova!',
        sections: [
          {
            heading: '1. Personality & Appearance (Exam Words)',
            type: 'cards',
            items: [
              { en: 'extrovert / talkative', defEn: 'Loves meeting new people (extrovert) / talks a lot (talkative).', exEn: 'Tamsin is very **extrovert** – she loves meeting new people.', defPt: 'Extrovertido(a) / falante.', exPt: 'Tamsin é muito extrovertida – ela adora conhecer pessoas novas.', audio: 'Tamsin is very extrovert. She loves meeting new people.' },
              { en: 'quiet / shy', defEn: 'Doesn’t say much (quiet) / nervous with new people (shy).', exEn: 'You were very **quiet**. Why didn’t you say anything?', defPt: 'Quieto(a) / tímido(a).', exPt: 'Você estava muito quieto. Por que não disse nada?', audio: 'You were very quiet. Why did you not say anything?' },
              { en: 'generous ≠ mean', defEn: 'Generous = happy to give/pay. Mean = hates spending money.', exEn: 'She’s very **generous** – she pays for everything! Don’t be **mean**!', defPt: 'Generoso(a) ≠ pão-duro / mesquinho(a).', exPt: 'Ela é muito generosa – paga tudo! Não seja pão-duro!', audio: 'She is very generous. Do not be mean!' },
              { en: 'hard-working ≠ lazy', defEn: 'Works a lot (hard-working) ≠ never does any work (lazy).', exEn: 'Lydia never does any work! She’s very **lazy**.', defPt: 'Trabalhador(a)/esforçado(a) ≠ preguiçoso(a).', exPt: 'Lydia nunca faz nada! Ela é muito preguiçosa.', audio: 'Lydia never does any work. She is very lazy.' },
              { en: 'friendly / funny', defEn: 'Nice to everybody (friendly) / makes people laugh (funny).', exEn: 'My teacher’s really **friendly**. David makes me laugh – he’s **funny**.', defPt: 'Amigável/simpático(a) / engraçado(a).', exPt: 'Minha professora é muito simpática. David é muito engraçado.', audio: 'My teacher is really friendly. David is really funny.' },
              { en: 'bald / medium height / overweight / slim', defEn: 'Bald = no hair. Medium height = not tall, not short. Slim = thin in a healthy way.', exEn: 'Jamie doesn’t have any hair – he’s **bald**. He’s **medium height** and a bit **overweight**.', defPt: 'Careca / altura média / acima do peso / magro(a).', exPt: 'Jamie não tem cabelo – ele é careca. Ele tem altura média.', audio: 'Jamie is bald. He is medium height and quite slim.' }
            ]
          },
          {
            heading: '2. Clothes Definitions (Directly from the Exam!)',
            type: 'table',
            headers: ['Word', 'Exam Definition', 'Category'],
            rows: [
              ['a ring', 'Jewellery you wear on your finger', 'Accessories'],
              ['a bracelet / a necklace', 'Jewellery for your wrist / around your neck', 'Accessories'],
              ['a suit', 'A jacket and a pair of trousers or a skirt', 'Formal'],
              ['a T-shirt', 'A casual top you wear in summer', 'Summer'],
              ['gloves / a scarf', 'You wear them on your hands / neck when it’s cold', 'Winter'],
              ['boots / sandals', 'Winter footwear / Summer footwear', 'Footwear'],
              ['a coat / a cardigan', 'You wear a coat over clothes outside / knitted open jumper', 'Outerwear'],
              ['a tracksuit / tights', 'Sportswear set / thin legwear worn under a skirt', 'Casual']
            ],
            notePt: 'Atenção: "jewellery" = joias/bijuterias; "footwear" = calçados (boots no inverno, sandals no verão).'
          }
        ]
      },
      {
        id: 'u1_preps_rel',
        badge: 'Unit 1C + Booklet',
        title: 'Prepositions of Place & Relative Clauses (who/which/where)',
        titlePt: 'Preposições de Lugar e Pronomes Relativos (who/which/where)',
        subtitle: 'Describing a photo or room + defining people, things, and places',
        subtitlePt: 'Como descrever fotos e lugares + explicar o que algo é',
        introEn: 'In Unit 1C you describe where people and things are in a room or photo — and the Test Booklet also tests defining words with who, which, and where!',
        introPt: 'Na Unidade 1C você descreve onde coisas e pessoas estão (em fotos e quartos), e o Booklet também cobra definir palavras com who, which e where!',
        sections: [
          {
            heading: '1. Prepositions of Place (Watch the "OF" trap!)',
            type: 'cards',
            items: [
              { en: 'in front of ≠ behind', defEn: 'In front OF (+ noun) = ahead of something. Behind = at the back (NO "of"!).', exEn: 'There’s a big tree **in front of** our house. Who is standing **behind** you?', defPt: 'Na frente de (sempre tem OF!) ≠ atrás de (SEM of!).', exPt: 'Tem uma árvore grande na frente da nossa casa. Quem está atrás de você?', audio: 'There is a big tree in front of our house. Who is standing behind you?' },
              { en: 'on the wall / in the middle', defEn: 'Flat surfaces (wall, table, floor) = ON. Inside the centre = IN the middle.', exEn: 'My son has posters **on** the walls. That’s me **in** the middle.', defPt: 'Na parede = ON the wall. No meio = IN the middle.', exPt: 'Meu filho tem pôsteres nas paredes. Aquele sou eu no meio.', audio: 'My son has posters on the walls. That is me in the middle.' },
              { en: 'between / next to / near', defEn: 'Between = in the space separating TWO things. Next to = right beside. Near = close to.', exEn: 'There’s a table **between** my desk and the window. Who do you sit **next to**?', defPt: 'Entre (2 coisas) / ao lado de / perto de.', exPt: 'Tem uma mesa entre minha escrivaninha e a janela. Ao lado de quem você senta?', audio: 'There is a table between my desk and the window. My desk is near the window.' }
            ]
          },
          {
            heading: '2. Defining Relative Clauses (Test Booklet)',
            type: 'table',
            headers: ['Word', 'Use for...', 'Exam Example'],
            rows: [
              ['who', 'People', 'A pilot is a person **who** flies a plane.'],
              ['which', 'Things & Animals', 'A dictionary is a book **which** gives definitions. Kangaroos are animals **which** live in Australia.'],
              ['where', 'Places (where an action happens)', 'A pharmacy is a shop **where** you can buy medicines.']
            ],
            notePt: 'Regra fácil: WHO = pessoas | WHICH = coisas e animais | WHERE = lugares onde algo acontece!'
          }
        ]
      },
      {
        id: 'u1_pron',
        badge: 'Worth 10 pts!',
        title: 'Pronunciation: Vowel & -s Sounds + Word Stress',
        titlePt: 'Pronúncia: Sons de Vogais, -S final e Sílaba Forte',
        subtitle: 'Exact sound pairs and word stress tested in File Tests 1A & 1B',
        subtitlePt: 'Os pares exatos de sons e sílabas tônicas das Provas 1A e 1B',
        introEn: 'Pay special attention to the -s ending sound (/s/ vs /z/) and the exact word stress of Unit 1 words like o-ver-WEIGHT, un-KIND, a-CCE-sso-ry, CAR-di-gan, and GE-ne-rous!',
        introPt: 'Atenção especial ao som do -s no final (/s/ vs /z/) e à sílaba forte das palavras da Unidade 1!',
        sections: [
          {
            heading: '1. Official Exam Sound Pairs (1A & 1B)',
            type: 'table',
            headers: ['Sound', 'Exam Word A', 'Matching Exam Word B'],
            rows: [
              ['/iː/ (tree)', 'people', 'mean'],
              ['/e/ (egg)', 'friend', 'belt'],
              ['/ɜː/ (bird)', 'university', 'hard-working'],
              ['/ə/ (computer)', 'necklace', 'occasion'],
              ['/z/ (zebra)', 'trousers', 'wears'],
              ['/s/ (snake)', 'boots', 'laughs']
            ],
            notePt: 'Dica: "boots" e "laughs" terminam com som seco de S (/s/). "trousers" e "wears" vibram como Z (/z/)!'
          },
          {
            heading: '2. Official Unit 1 Stress List (Click to listen!)',
            type: 'stressList',
            words: [
              { syllables: ['cur', 'ly'], stress: 0 },
              { syllables: ['ge', 'ne', 'rous'], stress: 0 },
              { syllables: ['un', 'kind'], stress: 1 },
              { syllables: ['o', 'ver', 'weight'], stress: 2 },
              { syllables: ['a', 'cce', 'sso', 'ry'], stress: 1 },
              { syllables: ['car', 'di', 'gan'], stress: 0 },
              { syllables: ['mous', 'tache'], stress: 1 },
              { syllables: ['op', 'po', 'site'], stress: 0 },
              { syllables: ['un', 'friend', 'ly'], stress: 1 },
              { syllables: ['grand', 'fa', 'ther'], stress: 0 },
              { syllables: ['in', 'tel', 'li', 'gent'], stress: 1 },
              { syllables: ['a', 'broad'], stress: 1 }
            ]
          }
        ]
      }
    ]
  },

  // ==================== QUESTIONS BANK (File Test 1A + 1B + NEF Booklet) ====================
  questions: [
    // ---------- FILE TEST 1A: GRAMMAR EX 1 (Word Order — 6 pts) ----------
    {
      id: 'u1_wo_a1', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: '1A', type: 'passive',
      isReorder: true,
      original: 'read / every / do / the / day / news headlines / you ?',
      starter: '',
      answer: 'Do you read the news headlines every day?',
      accepted: ['do you read the news headlines every day', 'do you read the news headlines every day?'],
      wordBank: ['Do', 'you', 'read', 'the', 'news headlines', 'every', 'day?'],
      explainEn: 'Yes/No question (ASI): <strong>Do</strong> + <strong>you</strong> + <strong>read</strong> + the news headlines + every day?',
      explainPt: 'Pergunta de Sim/Não (ASI): Auxiliar (Do) + pessoa (you) + verbo (read) + resto + tempo no final.'
    },
    {
      id: 'u1_wo_a2', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: '1A', type: 'passive',
      isReorder: true,
      original: 'wearing / are / they / why / tracksuits ?',
      starter: '',
      answer: 'Why are they wearing tracksuits?',
      accepted: ['why are they wearing tracksuits', 'why are they wearing tracksuits?'],
      wordBank: ['Why', 'are', 'they', 'wearing', 'tracksuits?'],
      explainEn: 'QUASI order: <strong>Why</strong> (Q) + <strong>are</strong> (A) + <strong>they</strong> (S) + <strong>wearing</strong> tracksuits?',
      explainPt: 'Ordem QUASI: Why + are + they + wearing tracksuits?'
    },
    {
      id: 'u1_wo_a3', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: '1A', type: 'passive',
      isReorder: true,
      original: 'cups / many / drink / how / of / did / tea / you ?',
      starter: '',
      answer: 'How many cups of tea did you drink?',
      accepted: ['how many cups of tea did you drink', 'how many cups of tea did you drink?'],
      wordBank: ['How', 'many', 'cups', 'of', 'tea', 'did', 'you', 'drink?'],
      explainEn: 'Keep <strong>How many cups of tea</strong> together at the start, then <strong>did you drink?</strong>',
      explainPt: 'Mantenha "How many cups of tea" junto no começo, depois auxiliar + pessoa + verbo: did you drink?'
    },
    {
      id: 'u1_wo_a4', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: '1A', type: 'passive',
      isReorder: true,
      original: 'musical / can / any / instruments / Eryk / play ?',
      starter: '',
      answer: 'Can Eryk play any musical instruments?',
      accepted: ['can eryk play any musical instruments', 'can eryk play any musical instruments?'],
      wordBank: ['Can', 'Eryk', 'play', 'any', 'musical', 'instruments?'],
      explainEn: 'Modal question: <strong>Can</strong> + subject (<strong>Eryk</strong>) + verb (<strong>play</strong>) + any musical instruments?',
      explainPt: 'Pergunta com Can: Can + Eryk + play + any musical instruments?'
    },
    {
      id: 'u1_wo_a5', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: '1A', type: 'passive',
      isReorder: true,
      original: 'to / Tessa / which / does / school / go ?',
      starter: '',
      answer: 'Which school does Tessa go to?',
      accepted: ['which school does tessa go to', 'which school does tessa go to?'],
      wordBank: ['Which', 'school', 'does', 'Tessa', 'go', 'to?'],
      explainEn: 'Keep <strong>Which school</strong> together and put the preposition <strong>to</strong> at the end!',
      explainPt: 'Deixe "Which school" junto no começo e a preposição "to" vai no final: Which school does Tessa go to?'
    },
    {
      id: 'u1_wo_a6', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: '1A', type: 'passive',
      isReorder: true,
      original: 'are / what / studying / you / university / at ?',
      starter: '',
      answer: 'What are you studying at university?',
      accepted: ['what are you studying at university', 'what are you studying at university?'],
      wordBank: ['What', 'are', 'you', 'studying', 'at', 'university?'],
      explainEn: 'QUASI order: <strong>What</strong> + <strong>are</strong> + <strong>you</strong> + <strong>studying</strong> + at university?',
      explainPt: 'Ordem QUASI: What + are + you + studying + at university?'
    },

    // ---------- FILE TEST 1A: GRAMMAR EX 2 (Paloma's Email — 8 pts, 4-option MCQs) ----------
    {
      id: 'u1_em_a1', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1A', type: 'mcq',
      prompt: '[Paloma’s email] I go to the cinema sometimes, but I _____ (love) the theatre.',
      options: ['love', 'am loving', 'loves', 'loving'],
      answer: 'love',
      explainEn: '<em>Love</em> is a stative (non-action) verb — always use Present Simple: <strong>I love</strong>.',
      explainPt: '<em>Love</em> é verbo de sentimento (não usa -ing) → Present Simple: <strong>love</strong>.'
    },
    {
      id: 'u1_em_a2', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1A', type: 'mcq',
      prompt: '[Paloma’s email] What about you? _____ you _____ (prefer) the cinema or the theatre?',
      options: ['Do ... prefer', 'Are ... preferring', 'Does ... prefer', 'Are ... prefer'],
      answer: 'Do ... prefer',
      explainEn: '<em>Prefer</em> is a stative verb (no -ing), so use Present Simple: <strong>Do you prefer</strong>?',
      explainPt: '<em>Prefer</em> não usa -ing → pergunta no Present Simple: <strong>Do you prefer</strong>?'
    },
    {
      id: 'u1_em_a3', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1A', type: 'mcq',
      prompt: '[Paloma’s email] I’m a student, but it’s the winter holidays, so now I _____ (not study).',
      options: ["'m not studying", "don't study", "not studying", "isn't studying"],
      answer: "'m not studying",
      explainEn: '"Now" + temporary holiday situation → Present Continuous negative: <strong>’m not studying</strong>.',
      explainPt: 'Situação temporária acontecendo agora ("now", férias de inverno) → <strong>’m not studying</strong>.'
    },
    {
      id: 'u1_em_a4', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1A', type: 'mcq',
      prompt: '[Paloma’s email] It’s the winter holidays, so now I’m not studying – I _____ (work) in a shop.',
      options: ["'m working", 'work', 'works', 'working'],
      answer: "'m working",
      explainEn: 'Temporary action happening during the holidays right now → Present Continuous: <strong>’m working</strong>.',
      explainPt: 'Trabalho temporário acontecendo agora nas férias → <strong>’m working</strong>.'
    },
    {
      id: 'u1_em_a5', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1A', type: 'mcq',
      prompt: '[Paloma’s email] I _____ (want) some extra money because I’m going to visit Russia next year!',
      options: ['want', "'m wanting", 'wants', 'wanting'],
      answer: 'want',
      explainEn: '<em>Want</em> is a stative verb — never use -ing! Always <strong>I want</strong>.',
      explainPt: '<em>Want</em> nunca usa -ing → <strong>want</strong>.'
    },
    {
      id: 'u1_em_a6', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1A', type: 'mcq',
      prompt: '[Paloma’s email] I _____ (not speak) Russian very well, so I’m having some lessons.',
      options: ["don't speak", "'m not speaking", "doesn't speak", 'not speak'],
      answer: "don't speak",
      explainEn: 'Speaking a language is a general ability/fact → Present Simple: <strong>don’t speak</strong>.',
      explainPt: 'Falar um idioma é um fato geral → Present Simple: <strong>don’t speak</strong>.'
    },
    {
      id: 'u1_em_a7', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1A', type: 'mcq',
      prompt: '[Paloma’s email] I don’t speak Russian very well, so I _____ (have) some lessons.',
      options: ["'m having", 'have', 'has', 'having'],
      answer: "'m having",
      explainEn: 'Here <em>have lessons</em> is a temporary action happening around now → Present Continuous: <strong>’m having</strong>.',
      explainPt: 'Fazer aulas nesse período (temporário) → Present Continuous: <strong>’m having</strong>.'
    },
    {
      id: 'u1_em_a8', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1A', type: 'mcq',
      prompt: '[Paloma’s email] _____ you _____ (learn) any languages at the moment?',
      options: ['Are ... learning', 'Do ... learn', 'Are ... learn', 'Is ... learning'],
      answer: 'Are ... learning',
      explainEn: '"At the moment" is a classic clue for Present Continuous → <strong>Are you learning</strong>?',
      explainPt: '"At the moment" (no momento) sempre pede Present Continuous → <strong>Are you learning</strong>?'
    },

    // ---------- FILE TEST 1A: GRAMMAR EX 3 (6 pts) ----------
    {
      id: 'u1_g3_a1', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1A', type: 'mcq',
      prompt: 'All of my friends _____ good jobs.',
      options: ['have', 'has', 'are have', 'are having'],
      answer: 'have',
      explainEn: '<em>All of my friends</em> = plural (<em>they</em>) + possession → <strong>have</strong>.',
      explainPt: '<em>All of my friends</em> é plural (they) → <strong>have</strong>.'
    },
    {
      id: 'u1_g3_a2', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1A', type: 'mcq',
      prompt: 'We _____ Julieta very well.',
      options: ["don't know", "doesn't know", 'not know', "aren't knowing"],
      answer: "don't know",
      explainEn: 'Negative Present Simple with <em>we</em> uses <strong>don’t</strong> + base verb (and <em>know</em> never uses -ing).',
      explainPt: 'Negativa com "we" usa <strong>don’t know</strong> (e know nunca usa -ing).'
    },
    {
      id: 'u1_g3_a3', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1A', type: 'mcq',
      prompt: 'What time _____ work?',
      options: ['does Tarik finish', 'finishes Tarik', 'Tarik finishes', 'do Tarik finish'],
      answer: 'does Tarik finish',
      explainEn: 'QUASI rule with 3rd person singular (<em>Tarik = he</em>): <strong>does Tarik finish</strong> (no -es on finish!).',
      explainPt: 'Pergunta com ele (Tarik): <strong>does Tarik finish</strong> (o verbo volta ao normal sem -es!).'
    },
    {
      id: 'u1_g3_a4', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1A', type: 'mcq',
      prompt: 'Listen! Someone _____ the violin.',
      options: ['is playing', 'playing', "he's playing", 'plays'],
      answer: 'is playing',
      explainEn: '"Listen!" means it is happening right now → Present Continuous with singular <em>someone</em>: <strong>is playing</strong>.',
      explainPt: '"Listen!" indica algo acontecendo agora → <strong>is playing</strong> (nunca repita o sujeito com "he’s").'
    },
    {
      id: 'u1_g3_a5', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1A', type: 'mcq',
      prompt: 'Tom and Kate _____ today.',
      options: ["aren't working", 'not working', "doesn't work", "isn't working"],
      answer: "aren't working",
      explainEn: '"Today" = temporary action + plural subject (<em>Tom and Kate = they</em>) → <strong>aren’t working</strong>.',
      explainPt: '"Today" + plural (Tom and Kate) → <strong>aren’t working</strong>.'
    },
    {
      id: 'u1_g3_a6', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1A', type: 'mcq',
      prompt: 'Why _____ my laptop?',
      options: ['are you using', "you're using", 'you using', 'do you using'],
      answer: 'are you using',
      explainEn: 'In a question, invert <em>be</em> and the subject: <strong>Why are you using</strong>...?',
      explainPt: 'Na pergunta, o verbo "are" vem ANTES de "you": <strong>are you using</strong>?'
    },

    // ---------- FILE TEST 1A: VOCABULARY EX 4 (Clothes — 6 pts) ----------
    {
      id: 'u1_cl_a1', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: '1A', type: 'mcq',
      prompt: 'Match the word to the definition: “Jewellery you wear on your finger.”',
      options: ['a ring', 'a bracelet', 'gloves', 'a cap'],
      answer: 'a ring',
      explainEn: 'A <strong>ring</strong> goes on your finger (a bracelet goes on your wrist).',
      explainPt: '<strong>A ring</strong> = anel (usado no dedo).'
    },
    {
      id: 'u1_cl_a2', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: '1A', type: 'mcq',
      prompt: 'Match the word to the definition: “A jacket and a pair of trousers or a skirt.”',
      options: ['a suit', 'a tracksuit', 'a coat', 'tights'],
      answer: 'a suit',
      explainEn: '<strong>A suit</strong> is formal matching wear: a jacket + trousers or skirt.',
      explainPt: '<strong>A suit</strong> = terno / tailleur.'
    },
    {
      id: 'u1_cl_a3', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: '1A', type: 'mcq',
      prompt: 'Match the word to the definition: “A top you wear in summer.”',
      options: ['a T-shirt', 'a coat', 'a scarf', 'a suit'],
      answer: 'a T-shirt',
      explainEn: '<strong>A T-shirt</strong> is a light top worn in warm/summer weather.',
      explainPt: '<strong>A T-shirt</strong> = camiseta.'
    },
    {
      id: 'u1_cl_a4', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: '1A', type: 'mcq',
      prompt: 'Match the word to the definition: “You wear them on your hands when it’s cold.”',
      options: ['gloves', 'boots', 'tights', 'sandals'],
      answer: 'gloves',
      explainEn: '<strong>Gloves</strong> keep your hands warm in winter.',
      explainPt: '<strong>Gloves</strong> = luvas.'
    },
    {
      id: 'u1_cl_a5', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: '1A', type: 'mcq',
      prompt: 'Match the word to the definition: “Winter footwear.”',
      options: ['boots', 'sandals', 'tights', 'gloves'],
      answer: 'boots',
      explainEn: '<strong>Boots</strong> are warm footwear for winter (sandals are for summer).',
      explainPt: '<strong>Boots</strong> = botas (calçado de inverno).'
    },
    {
      id: 'u1_cl_a6', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: '1A', type: 'mcq',
      prompt: 'Match the word to the definition: “You wear it over your clothes when you go out.”',
      options: ['a coat', 'a T-shirt', 'a tracksuit', 'a cap'],
      answer: 'a coat',
      explainEn: '<strong>A coat</strong> is worn over your clothes when going outside.',
      explainPt: '<strong>A coat</strong> = casaco / sobretudo.'
    },

    // ---------- FILE TEST 1A: VOCABULARY EX 5 (Prepositions of Place — 6 pts) ----------
    {
      id: 'u1_pr_a1', category: 'prepositions', categoryLabel: 'Prepositions of Place', exam: '1A', type: 'mcq',
      prompt: 'There’s a big tree _____ of our house.',
      options: ['in front', 'behind', 'in the middle', 'near'],
      answer: 'in front',
      explainEn: 'Look at the word <strong>of</strong> after the blank! Only <strong>in front of</strong> makes sense here (<em>behind</em> never takes "of", and a tree isn’t inside the middle of a house!).',
      explainPt: 'Olhe o "of" depois da lacuna! <strong>in front of</strong> = na frente da nossa casa ("behind" nunca leva "of").'
    },
    {
      id: 'u1_pr_a2', category: 'prepositions', categoryLabel: 'Prepositions of Place', exam: '1A', type: 'mcq',
      prompt: 'My son has posters _____ the walls of his bedroom.',
      options: ['on', 'in', 'between', 'under'],
      answer: 'on',
      explainEn: 'For flat surfaces like walls, tables, or floors, always use <strong>on</strong>.',
      explainPt: 'Para superfícies (paredes, mesa, chão), usamos sempre <strong>on</strong>.'
    },
    {
      id: 'u1_pr_a3', category: 'prepositions', categoryLabel: 'Prepositions of Place', exam: '1A', type: 'mcq',
      prompt: 'My desk is the one _____ the window.',
      options: ['near', 'between', 'on the left', 'in front'],
      answer: 'near',
      explainEn: '<strong>Near</strong> takes one noun directly (<em>between</em> needs TWO things; <em>on the left</em> and <em>in front</em> need "of").',
      explainPt: '<strong>Near</strong> (perto de) vai direto antes de um lugar ("between" precisa de 2 coisas, "on the left" precisa de "of").'
    },
    {
      id: 'u1_pr_a4', category: 'prepositions', categoryLabel: 'Prepositions of Place', exam: '1A', type: 'mcq',
      prompt: 'This is a photo of my family. That’s me _____ the middle.',
      options: ['in', 'on', 'to', 'at'],
      answer: 'in',
      explainEn: 'Fixed expression for photos: <strong>in the middle</strong>!',
      explainPt: 'Expressão fixa: <strong>in the middle</strong> (no meio).'
    },
    {
      id: 'u1_pr_a5', category: 'prepositions', categoryLabel: 'Prepositions of Place', exam: '1A', type: 'mcq',
      prompt: 'Who’s the man standing _____ you in this photo?',
      options: ['behind', 'on the right', 'under', 'in front'],
      answer: 'behind',
      explainEn: '<strong>Behind</strong> goes directly before <em>you</em> (<em>on the right</em> and <em>in front</em> need "of"!).',
      explainPt: '<strong>Behind you</strong> (atrás de você) vai direto sem "of"!'
    },
    {
      id: 'u1_pr_a6', category: 'prepositions', categoryLabel: 'Prepositions of Place', exam: '1A', type: 'mcq',
      prompt: 'There’s a table _____ my desk and the window.',
      options: ['between', 'on', 'in front', 'behind'],
      answer: 'between',
      explainEn: 'Two objects joined by <em>and</em> (<em>my desk and the window</em>) → always <strong>between</strong>!',
      explainPt: 'Duas coisas ligadas por "and" → sempre <strong>between</strong> (entre)!'
    },

    // ---------- FILE TEST 1A: VOCABULARY EX 6 (Personality & Appearance — 8 pts) ----------
    {
      id: 'u1_pa_a1', category: 'personality', categoryLabel: 'Personality & Appearance', exam: '1A', type: 'mcq',
      prompt: 'He’s _____ height and a little bit overweight.',
      options: ['medium', 'short', 'tall', 'slim'],
      answer: 'medium',
      explainEn: 'Fixed collocation: <strong>medium height</strong> (not tall and not short).',
      explainPt: 'Expressão fixa: <strong>medium height</strong> (altura média).'
    },
    {
      id: 'u1_pa_a2', category: 'personality', categoryLabel: 'Personality & Appearance', exam: '1A', type: 'mcq',
      prompt: 'Lydia never does any work! She’s very _____.',
      options: ['lazy', 'generous', 'hard-working', 'clever'],
      answer: 'lazy',
      explainEn: 'Someone who hates working is <strong>lazy</strong> (opposite of <em>hard-working</em>).',
      explainPt: 'Quem nunca trabalha é <strong>lazy</strong> (preguiçoso).'
    },
    {
      id: 'u1_pa_a3', category: 'personality', categoryLabel: 'Personality & Appearance', exam: '1A', type: 'mcq',
      prompt: 'Tamsin’s very _____. She loves meeting new people.',
      options: ['extrovert', 'hard-working', 'clever', 'shy'],
      answer: 'extrovert',
      explainEn: '<strong>Extrovert</strong> = outgoing and loves meeting new people.',
      explainPt: '<strong>Extrovert</strong> = extrovertido(a), adora conhecer gente nova.'
    },
    {
      id: 'u1_pa_a4', category: 'personality', categoryLabel: 'Personality & Appearance', exam: '1A', type: 'mcq',
      prompt: 'Antonio is _____ because he doesn’t do any exercise.',
      options: ['overweight', 'thin', 'slim', 'bald'],
      answer: 'overweight',
      explainEn: 'Not exercising can make someone <strong>overweight</strong>.',
      explainPt: '<strong>Overweight</strong> = acima do peso.'
    },
    {
      id: 'u1_pa_a5', category: 'personality', categoryLabel: 'Personality & Appearance', exam: '1A', type: 'mcq',
      prompt: 'My teacher’s really _____. She’s nice to everybody.',
      options: ['friendly', 'funny', 'mean', 'quiet'],
      answer: 'friendly',
      explainEn: 'Being nice and kind to everybody = <strong>friendly</strong>.',
      explainPt: 'Legal com todo mundo = <strong>friendly</strong> (simpático/amigável).'
    },
    {
      id: 'u1_pa_a6', category: 'personality', categoryLabel: 'Personality & Appearance', exam: '1A', type: 'mcq',
      prompt: 'Jamie doesn’t have any hair. He’s _____.',
      options: ['bald', 'fair', 'blond', 'curly'],
      answer: 'bald',
      explainEn: 'No hair on your head = <strong>bald</strong>.',
      explainPt: 'Sem cabelo = <strong>bald</strong> (careca).'
    },
    {
      id: 'u1_pa_a7', category: 'personality', categoryLabel: 'Personality & Appearance', exam: '1A', type: 'mcq',
      prompt: 'Olga has _____ curly hair.',
      options: ['long', 'big', 'straight', 'tall'],
      answer: 'long',
      explainEn: 'Hair can be <strong>long</strong> or <em>short</em> (it cannot be both <em>straight</em> and <em>curly</em>!).',
      explainPt: 'Cabelo comprido cacheado = <strong>long</strong> curly hair.'
    },
    {
      id: 'u1_pa_a8', category: 'personality', categoryLabel: 'Personality & Appearance', exam: '1A', type: 'mcq',
      prompt: 'David makes me laugh. He’s really _____.',
      options: ['funny', 'quiet', 'serious', 'mean'],
      answer: 'funny',
      explainEn: 'Someone who makes you laugh is <strong>funny</strong>.',
      explainPt: 'Quem te faz rir é <strong>funny</strong> (engraçado).'
    },

    // ---------- FILE TEST 1A: PRONUNCIATION EX 7 (Sounds — 5 pts) ----------
    {
      id: 'u1_sn_a1', category: 'pron_sound', categoryLabel: 'Pronunciation: Sounds', exam: '1A', type: 'sound',
      prompt: 'Choose the word with the SAME vowel sound as <strong>fr<u>ie</u>nd</strong>:',
      referenceWord: 'friend',
      phoneme: '/e/ (egg)',
      options: ['belt', 'mean', 'occasion', 'hard-working'],
      answer: 'belt',
      explainEn: 'Both <strong>fr<u>ie</u>nd</strong> and <strong>b<u>e</u>lt</strong> share the short <strong>/e/</strong> sound (like <em>egg</em>).',
      explainPt: 'Tanto <strong>friend</strong> quanto <strong>belt</strong> têm o som curto /e/.'
    },
    {
      id: 'u1_sn_a2', category: 'pron_sound', categoryLabel: 'Pronunciation: Sounds', exam: '1A', type: 'sound',
      prompt: 'Choose the word with the SAME vowel sound as <strong>uni<u>ver</u>sity</strong>:',
      referenceWord: 'university',
      phoneme: '/ɜː/ (bird)',
      options: ['hard-working', 'belt', 'laughs', 'wears'],
      answer: 'hard-working',
      explainEn: 'Both <strong>uni<u>ver</u>sity</strong> and <strong>hard-<u>wor</u>king</strong> share the <strong>/ɜː/</strong> sound (like <em>bird</em>).',
      explainPt: 'O "ver" de university e o "wor" de hard-working têm o mesmo som /ɜː/ (bird).'
    },
    {
      id: 'u1_sn_a3', category: 'pron_sound', categoryLabel: 'Pronunciation: Sounds', exam: '1A', type: 'sound',
      prompt: 'Choose the word with the SAME unstressed /ə/ sound as <strong>neckl<u>a</u>ce</strong>:',
      referenceWord: 'necklace',
      phoneme: '/ə/ (computer)',
      options: ['occasion', 'belt', 'laughs', 'mean'],
      answer: 'occasion',
      explainEn: 'Both <strong>neckl<u>a</u>ce</strong> and <strong><u>o</u>ccasion</strong> contain the weak schwa <strong>/ə/</strong> sound (like <em>computer</em>).',
      explainPt: 'Ambas têm a vogal fraca /ə/ (schwa).'
    },
    {
      id: 'u1_sn_a4', category: 'pron_sound', categoryLabel: 'Pronunciation: Sounds', exam: '1A', type: 'sound',
      prompt: 'Choose the word with the SAME final -s sound as <strong>trouser<u>s</u></strong>:',
      referenceWord: 'trousers',
      phoneme: '/z/ (zebra)',
      options: ['wears', 'laughs', 'belt', 'occasion'],
      answer: 'wears',
      explainEn: 'Both <strong>trouser<u>s</u></strong> and <strong>wear<u>s</u></strong> end in the voiced <strong>/z/</strong> sound!',
      explainPt: 'Ambas terminam com som vibrante de Z (/z/).'
    },
    {
      id: 'u1_sn_a5', category: 'pron_sound', categoryLabel: 'Pronunciation: Sounds', exam: '1A', type: 'sound',
      prompt: 'Choose the word with the SAME final -s sound as <strong>boot<u>s</u></strong>:',
      referenceWord: 'boots',
      phoneme: '/s/ (snake)',
      options: ['laughs', 'wears', 'occasion', 'hard-working'],
      answer: 'laughs',
      explainEn: 'Both <strong>boot<u>s</u></strong> and <strong>laugh<u>s</u></strong> end in the sharp <strong>/s/</strong> sound (like <em>snake</em>).',
      explainPt: 'Ambas terminam com som seco de S (/s/).'
    },

    // ---------- FILE TEST 1A: PRONUNCIATION EX 8 (Word Stress — 5 pts) ----------
    { id: 'u1_st_a1', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: '1A', type: 'stress', word: 'generous', syllables: ['ge', 'ne', 'rous'], stressIndex: 0, explainEn: '1st syllable stressed: <strong>GE</strong>-ne-rous.', explainPt: '1ª sílaba forte: <strong>GE</strong>-ne-rous.' },
    { id: 'u1_st_a2', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: '1A', type: 'stress', word: 'unkind', syllables: ['un', 'kind'], stressIndex: 1, explainEn: 'Stress the root word after the prefix <em>un-</em>: un-<strong>KIND</strong>.', explainPt: 'Força na 2ª sílaba (depois do prefixo un-): un-<strong>KIND</strong>.' },
    { id: 'u1_st_a3', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: '1A', type: 'stress', word: 'overweight', syllables: ['o', 'ver', 'weight'], stressIndex: 2, explainEn: 'Stress on the last syllable: o-ver-<strong>WEIGHT</strong>!', explainPt: 'Atenção! A força cai no final: o-ver-<strong>WEIGHT</strong>!' },
    { id: 'u1_st_a4', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: '1A', type: 'stress', word: 'accessory', syllables: ['a', 'cce', 'sso', 'ry'], stressIndex: 1, explainEn: '2nd syllable stressed: a-<strong>CCE</strong>-sso-ry.', explainPt: '2ª sílaba forte: a-<strong>CCE</strong>-sso-ry.' },
    { id: 'u1_st_a5', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: '1A', type: 'stress', word: 'cardigan', syllables: ['car', 'di', 'gan'], stressIndex: 0, explainEn: '1st syllable stressed: <strong>CAR</strong>-di-gan.', explainPt: '1ª sílaba forte: <strong>CAR</strong>-di-gan.' },

    // ---------- FILE TEST 1B (document.pdf — 50 pts!) ----------
    // Ex 1: Stefan's email (8 pts)
    { id: 'u1_em_b1', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1B', type: 'mcq', prompt: '[Stefan’s email] I go to the cinema sometimes, but I _____ (love) the theatre.', options: ['love', 'am loving', 'loves', 'loving'], answer: 'love', explainEn: '<em>Love</em> is a stative verb → Present Simple: <strong>love</strong>.', explainPt: 'Verbo de sentimento não usa -ing → <strong>love</strong>.' },
    { id: 'u1_em_b2', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1B', type: 'mcq', prompt: '[Stefan’s email] What about you? _____ you _____ (prefer) the theatre or the cinema?', options: ['Do ... prefer', 'Are ... preferring', 'Does ... prefer', 'Are ... prefer'], answer: 'Do ... prefer', explainEn: '<em>Prefer</em> is a stative verb → <strong>Do you prefer</strong>?', explainPt: '<em>Prefer</em> não usa -ing → <strong>Do you prefer</strong>?' },
    { id: 'u1_em_b3', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1B', type: 'mcq', prompt: '[Stefan’s email] It’s the summer holidays, so now I _____ (not study).', options: ["'m not studying", "don't study", 'not studying', "isn't studying"], answer: "'m not studying", explainEn: 'Temporary holiday situation right now → <strong>’m not studying</strong>.', explainPt: 'Acontecendo agora nas férias → <strong>’m not studying</strong>.' },
    { id: 'u1_em_b4', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1B', type: 'mcq', prompt: '[Stefan’s email] Now I’m not studying – I _____ (work) in a café.', options: ["'m working", 'work', 'works', 'working'], answer: "'m working", explainEn: 'Temporary summer job right now → <strong>’m working</strong>.', explainPt: 'Trabalho temporário agora → <strong>’m working</strong>.' },
    { id: 'u1_em_b5', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1B', type: 'mcq', prompt: '[Stefan’s email] I _____ (want) some extra money because I’m going to visit Argentina next summer!', options: ['want', "'m wanting", 'wants', 'wanting'], answer: 'want', explainEn: '<em>Want</em> is a stative verb (never -ing) → <strong>want</strong>.', explainPt: '<em>Want</em> nunca usa -ing → <strong>want</strong>.' },
    { id: 'u1_em_b6', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1B', type: 'mcq', prompt: '[Stefan’s email] I _____ (not speak) Spanish very well, so I’m having some lessons.', options: ["don't speak", "'m not speaking", "doesn't speak", 'not speak'], answer: "don't speak", explainEn: 'General ability/fact → Present Simple: <strong>don’t speak</strong>.', explainPt: 'Fato geral → <strong>don’t speak</strong>.' },
    { id: 'u1_em_b7', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1B', type: 'mcq', prompt: '[Stefan’s email] I don’t speak Spanish very well, so I _____ (have) some lessons.', options: ["'m having", 'have', 'has', 'having'], answer: "'m having", explainEn: 'Temporary action around now → Present Continuous: <strong>’m having</strong>.', explainPt: 'Fazendo aulas no momento → <strong>’m having</strong>.' },
    { id: 'u1_em_b8', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1B', type: 'mcq', prompt: '[Stefan’s email] _____ you _____ (learn) any languages at the moment?', options: ['Are ... learning', 'Do ... learn', 'Are ... learn', 'Is ... learning'], answer: 'Are ... learning', explainEn: '"At the moment" → Present Continuous: <strong>Are you learning</strong>?', explainPt: '"At the moment" → <strong>Are you learning</strong>?' },

    // Ex 2: Underline correct word (6 pts)
    { id: 'u1_g2_b1', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1B', type: 'mcq', prompt: 'Why _____ my phone?', options: ['are you using', "you're using", 'you using', 'do you using'], answer: 'are you using', explainEn: 'Question order: <strong>Why are you using</strong>...?', explainPt: 'Ordem da pergunta: <strong>are you using</strong>?' },
    { id: 'u1_g2_b2', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1B', type: 'mcq', prompt: 'Mike and Leila _____ today.', options: ["aren't working", 'no are working', 'not working', "isn't working"], answer: "aren't working", explainEn: 'Plural Present Continuous negative → <strong>aren’t working</strong>.', explainPt: 'Negativa plural no contínuo → <strong>aren’t working</strong>.' },
    { id: 'u1_g2_b3', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1B', type: 'mcq', prompt: 'Listen! Someone _____ the piano.', options: ['is playing', "she's playing", 'playing', 'plays'], answer: 'is playing', explainEn: '"Listen!" = right now + singular <em>someone</em> → <strong>is playing</strong>.', explainPt: '"Listen!" = agora mesmo → <strong>is playing</strong>.' },
    { id: 'u1_g2_b4', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1B', type: 'mcq', prompt: 'I _____ Eryk very well.', options: ["don't know", "doesn't know", 'not know', "am not knowing"], answer: "don't know", explainEn: 'Present Simple negative with <em>I</em> → <strong>don’t know</strong>.', explainPt: 'Negativa com "I" → <strong>don’t know</strong>.' },
    { id: 'u1_g2_b5', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1B', type: 'mcq', prompt: 'Where _____?', options: ['does Blanca work', 'works Blanca', 'Blanca works', 'do Blanca work'], answer: 'does Blanca work', explainEn: 'QUASI rule with 3rd person singular → <strong>does Blanca work</strong>?', explainPt: 'Pergunta com ela (Blanca) → <strong>does Blanca work</strong>?' },
    { id: 'u1_g2_b6', category: 'present_tenses', categoryLabel: 'Present Simple / Continuous', exam: '1B', type: 'mcq', prompt: 'Colette _____ the news headlines every day.', options: ['reads', 'read', 'does read', 'is reading'], answer: 'reads', explainEn: '"Every day" = Present Simple routine + <em>she</em> (Colette) → add -s: <strong>reads</strong>.', explainPt: '"Every day" + ela (Colette) → <strong>reads</strong>.' },

    // Ex 3: Word order 1B (6 pts)
    { id: 'u1_wo_b1', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: '1B', type: 'passive', isReorder: true, original: 'wearing / why / you / are / trainers ?', starter: '', answer: 'Why are you wearing trainers?', accepted: ['why are you wearing trainers', 'why are you wearing trainers?'], wordBank: ['Why', 'are', 'you', 'wearing', 'trainers?'], explainEn: 'QUASI: <strong>Why</strong> + <strong>are</strong> + <strong>you</strong> + <strong>wearing</strong> trainers?', explainPt: 'QUASI: Why + are + you + wearing trainers?' },
    { id: 'u1_wo_b2', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: '1B', type: 'passive', isReorder: true, original: 'school / which / to / Sophia / go / does ?', starter: '', answer: 'Which school does Sophia go to?', accepted: ['which school does sophia go to', 'which school does sophia go to?'], wordBank: ['Which', 'school', 'does', 'Sophia', 'go', 'to?'], explainEn: '<strong>Which school</strong> + <strong>does Sophia go to?</strong>', explainPt: 'Deixe "to" no final: Which school does Sophia go to?' },
    { id: 'u1_wo_b3', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: '1B', type: 'passive', isReorder: true, original: 'exercise / you / any / do / kind / do / of ?', starter: '', answer: 'Do you do any kind of exercise?', accepted: ['do you do any kind of exercise', 'do you do any kind of exercise?'], wordBank: ['Do', 'you', 'do', 'any', 'kind', 'of', 'exercise?'], explainEn: 'First <strong>Do</strong> is the auxiliary, second <strong>do</strong> is the main verb ("do exercise")!', explainPt: 'O primeiro "Do" é o auxiliar da pergunta, o segundo "do" é o verbo fazer ("do exercise")!' },
    { id: 'u1_wo_b4', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: '1B', type: 'passive', isReorder: true, original: 'university / what / studying / are / you / at ?', starter: '', answer: 'What are you studying at university?', accepted: ['what are you studying at university', 'what are you studying at university?'], wordBank: ['What', 'are', 'you', 'studying', 'at', 'university?'], explainEn: 'QUASI: <strong>What</strong> + <strong>are</strong> + <strong>you</strong> + <strong>studying</strong> at university?', explainPt: 'What + are + you + studying at university?' },
    { id: 'u1_wo_b5', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: '1B', type: 'passive', isReorder: true, original: 'coffee / many / drink / how / of / did / cups / you ?', starter: '', answer: 'How many cups of coffee did you drink?', accepted: ['how many cups of coffee did you drink', 'how many cups of coffee did you drink?'], wordBank: ['How', 'many', 'cups', 'of', 'coffee', 'did', 'you', 'drink?'], explainEn: 'Keep <strong>How many cups of coffee</strong> together, then <strong>did you drink?</strong>', explainPt: '"How many cups of coffee" junto no começo + did you drink?' },
    { id: 'u1_wo_b6', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: '1B', type: 'passive', isReorder: true, original: 'instruments / can / any / you / musical / play ?', starter: '', answer: 'Can you play any musical instruments?', accepted: ['can you play any musical instruments', 'can you play any musical instruments?'], wordBank: ['Can', 'you', 'play', 'any', 'musical', 'instruments?'], explainEn: '<strong>Can</strong> + <strong>you</strong> + <strong>play</strong> + any musical instruments?', explainPt: 'Can + you + play + any musical instruments?' },

    // Ex 4: Personality & Appearance 1B (8 pts)
    { id: 'u1_pa_b1', category: 'personality', categoryLabel: 'Personality & Appearance', exam: '1B', type: 'mcq', prompt: 'Janette loves meeting new people. She’s very _____.', options: ['extrovert', 'hard-working', 'clever', 'shy'], answer: 'extrovert', explainEn: 'Loves meeting new people = <strong>extrovert</strong>.', explainPt: 'Adora conhecer pessoas novas = <strong>extrovert</strong>.' },
    { id: 'u1_pa_b2', category: 'personality', categoryLabel: 'Personality & Appearance', exam: '1B', type: 'mcq', prompt: 'I’m _____ height and quite slim.', options: ['medium', 'tall', 'short', 'long'], answer: 'medium', explainEn: 'Fixed phrase: <strong>medium height</strong>.', explainPt: 'Altura média = <strong>medium height</strong>.' },
    { id: 'u1_pa_b3', category: 'personality', categoryLabel: 'Personality & Appearance', exam: '1B', type: 'mcq', prompt: 'Neil is _____. He doesn’t have any hair.', options: ['bald', 'fair', 'blond', 'curly'], answer: 'bald', explainEn: 'No hair = <strong>bald</strong>.', explainPt: 'Careca = <strong>bald</strong>.' },
    { id: 'u1_pa_b4', category: 'personality', categoryLabel: 'Personality & Appearance', exam: '1B', type: 'mcq', prompt: 'Tarik is _____ because he doesn’t do any exercise.', options: ['overweight', 'slim', 'thin', 'fit'], answer: 'overweight', explainEn: 'No exercise → <strong>overweight</strong>.', explainPt: 'Acima do peso = <strong>overweight</strong>.' },
    { id: 'u1_pa_b5', category: 'personality', categoryLabel: 'Personality & Appearance', exam: '1B', type: 'mcq', prompt: 'My sister’s really _____. She’s nice to everybody.', options: ['friendly', 'mean', 'funny', 'lazy'], answer: 'friendly', explainEn: 'Nice to everybody = <strong>friendly</strong>.', explainPt: 'Legal com todo mundo = <strong>friendly</strong>.' },
    { id: 'u1_pa_b6', category: 'personality', categoryLabel: 'Personality & Appearance', exam: '1B', type: 'mcq', prompt: 'Flavio’s really _____. He always makes me laugh.', options: ['funny', 'hard-working', 'serious', 'quiet'], answer: 'funny', explainEn: 'Makes people laugh = <strong>funny</strong>.', explainPt: 'Faz rir = <strong>funny</strong>.' },
    { id: 'u1_pa_b7', category: 'personality', categoryLabel: 'Personality & Appearance', exam: '1B', type: 'mcq', prompt: 'You were very _____. Why didn’t you say anything?', options: ['quiet', 'talkative', 'friendly', 'funny'], answer: 'quiet', explainEn: 'Didn’t say anything = <strong>quiet</strong>.', explainPt: 'Não falou nada = <strong>quiet</strong>.' },
    { id: 'u1_pa_b8', category: 'personality', categoryLabel: 'Personality & Appearance', exam: '1B', type: 'mcq', prompt: 'Paloma’s very _____. She never does any work!', options: ['lazy', 'generous', 'hard-working', 'clever'], answer: 'lazy', explainEn: 'Never does any work = <strong>lazy</strong>.', explainPt: 'Preguiçosa = <strong>lazy</strong>.' },

    // Ex 5: Clothes 1B (6 pts)
    { id: 'u1_cl_b1', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: '1B', type: 'mcq', prompt: 'Match the word: “A top you wear in summer.”', options: ['a T-shirt', 'a coat', 'a scarf', 'a tracksuit'], answer: 'a T-shirt', explainEn: '<strong>A T-shirt</strong> = summer top.', explainPt: '<strong>A T-shirt</strong> = camiseta.' },
    { id: 'u1_cl_b2', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: '1B', type: 'mcq', prompt: 'Match the word: “You wear them on your hands when it’s cold.”', options: ['gloves', 'boots', 'tights', 'sandals'], answer: 'gloves', explainEn: '<strong>Gloves</strong> go on your hands.', explainPt: '<strong>Gloves</strong> = luvas.' },
    { id: 'u1_cl_b3', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: '1B', type: 'mcq', prompt: 'Match the word: “You wear it over your clothes when you go out.”', options: ['a coat', 'a T-shirt', 'a cap', 'a bracelet'], answer: 'a coat', explainEn: '<strong>A coat</strong> goes over your clothes outside.', explainPt: '<strong>A coat</strong> = casaco.' },
    { id: 'u1_cl_b4', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: '1B', type: 'mcq', prompt: 'Match the word: “Jewellery for your finger.”', options: ['a ring', 'a bracelet', 'a scarf', 'a cap'], answer: 'a ring', explainEn: '<strong>A ring</strong> = finger jewellery.', explainPt: '<strong>A ring</strong> = anel.' },
    { id: 'u1_cl_b5', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: '1B', type: 'mcq', prompt: 'Match the word: “Footwear for summer.”', options: ['sandals', 'boots', 'tights', 'gloves'], answer: 'sandals', explainEn: '<strong>Sandals</strong> = open summer shoes.', explainPt: '<strong>Sandals</strong> = sandálias.' },
    { id: 'u1_cl_b6', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: '1B', type: 'mcq', prompt: 'Match the word: “A jacket and a pair of trousers or a skirt.”', options: ['a suit', 'a tracksuit', 'a coat', 'tights'], answer: 'a suit', explainEn: '<strong>A suit</strong> = matching formal jacket + trousers/skirt.', explainPt: '<strong>A suit</strong> = terno.' },

    // Ex 6: Prepositions 1B (6 pts)
    { id: 'u1_pr_b1', category: 'prepositions', categoryLabel: 'Prepositions of Place', exam: '1B', type: 'mcq', prompt: 'Who’s standing _____ Jennie in the photo?', options: ['behind', 'on the right', 'under', 'in front'], answer: 'behind', explainEn: '<strong>Behind</strong> goes directly before <em>Jennie</em> (no "of").', explainPt: '<strong>Behind Jennie</strong> = atrás da Jennie.' },
    { id: 'u1_pr_b2', category: 'prepositions', categoryLabel: 'Prepositions of Place', exam: '1B', type: 'mcq', prompt: 'Who do you sit _____ in your English class?', options: ['next to', 'under', 'on', 'between'], answer: 'next to', explainEn: 'Sit beside someone = <strong>sit next to</strong>.', explainPt: 'Sentar ao lado de alguém = <strong>next to</strong>.' },
    { id: 'u1_pr_b3', category: 'prepositions', categoryLabel: 'Prepositions of Place', exam: '1B', type: 'mcq', prompt: 'There’s a TV _____ the chair and the window.', options: ['between', 'on', 'in front', 'behind'], answer: 'between', explainEn: 'Between TWO things (chair and window) → <strong>between</strong>.', explainPt: 'Entre duas coisas → <strong>between</strong>.' },
    { id: 'u1_pr_b4', category: 'prepositions', categoryLabel: 'Prepositions of Place', exam: '1B', type: 'mcq', prompt: 'This is a photo of my family. That’s my sister _____ the middle.', options: ['in', 'to', 'on', 'at'], answer: 'in', explainEn: 'Fixed phrase: <strong>in the middle</strong>.', explainPt: 'No meio = <strong>in the middle</strong>.' },
    { id: 'u1_pr_b5', category: 'prepositions', categoryLabel: 'Prepositions of Place', exam: '1B', type: 'mcq', prompt: 'My daughter has posters _____ the walls of her bedroom.', options: ['on', 'between', 'in', 'under'], answer: 'on', explainEn: 'Flat vertical surface (walls) → <strong>on</strong>.', explainPt: 'Na parede = <strong>on the walls</strong>.' },
    { id: 'u1_pr_b6', category: 'prepositions', categoryLabel: 'Prepositions of Place', exam: '1B', type: 'mcq', prompt: 'There’s a big garden _____ of our house.', options: ['in front', 'in the middle', 'behind', 'near'], answer: 'in front', explainEn: 'Followed by <em>of our house</em> → <strong>in front of</strong>!', explainPt: 'Seguido de "of our house" → <strong>in front of</strong>!' },

    // Ex 7: Stress 1B (5 pts)
    { id: 'u1_st_b1', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: '1B', type: 'stress', word: 'overweight', syllables: ['o', 'ver', 'weight'], stressIndex: 2, explainEn: 'o-ver-<strong>WEIGHT</strong> (3rd syllable).', explainPt: 'o-ver-<strong>WEIGHT</strong> (3ª sílaba).' },
    { id: 'u1_st_b2', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: '1B', type: 'stress', word: 'cardigan', syllables: ['car', 'di', 'gan'], stressIndex: 0, explainEn: '<strong>CAR</strong>-di-gan (1st syllable).', explainPt: '<strong>CAR</strong>-di-gan (1ª sílaba).' },
    { id: 'u1_st_b3', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: '1B', type: 'stress', word: 'unkind', syllables: ['un', 'kind'], stressIndex: 1, explainEn: 'un-<strong>KIND</strong> (2nd syllable).', explainPt: 'un-<strong>KIND</strong> (2ª sílaba).' },
    { id: 'u1_st_b4', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: '1B', type: 'stress', word: 'generous', syllables: ['ge', 'ne', 'rous'], stressIndex: 0, explainEn: '<strong>GE</strong>-ne-rous (1st syllable).', explainPt: '<strong>GE</strong>-ne-rous (1ª sílaba).' },
    { id: 'u1_st_b5', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: '1B', type: 'stress', word: 'accessory', syllables: ['a', 'cce', 'sso', 'ry'], stressIndex: 1, explainEn: 'a-<strong>CCE</strong>-sso-ry (2nd syllable).', explainPt: 'a-<strong>CCE</strong>-sso-ry (2ª sílaba).' },

    // Ex 8: Sounds 1B (5 pts)
    { id: 'u1_sn_b1', category: 'pron_sound', categoryLabel: 'Pronunciation: Sounds', exam: '1B', type: 'sound', prompt: 'Choose the word with the SAME final -s sound as <strong>laugh<u>s</u></strong>:', referenceWord: 'laughs', phoneme: '/s/ (snake)', options: ['boots', 'trousers', 'necklace', 'friend'], answer: 'boots', explainEn: 'Both <strong>laugh<u>s</u></strong> and <strong>boot<u>s</u></strong> end in /s/.', explainPt: 'Ambas terminam em /s/ seco.' },
    { id: 'u1_sn_b2', category: 'pron_sound', categoryLabel: 'Pronunciation: Sounds', exam: '1B', type: 'sound', prompt: 'Choose the word with the SAME vowel sound as <strong>b<u>e</u>lt</strong>:', referenceWord: 'belt', phoneme: '/e/ (egg)', options: ['friend', 'people', 'university', 'boots'], answer: 'friend', explainEn: 'Both <strong>b<u>e</u>lt</strong> and <strong>fr<u>ie</u>nd</strong> have short /e/.', explainPt: 'Ambas têm som curto /e/.' },
    { id: 'u1_sn_b3', category: 'pron_sound', categoryLabel: 'Pronunciation: Sounds', exam: '1B', type: 'sound', prompt: 'Choose the word with the SAME final -s sound as <strong>wear<u>s</u></strong>:', referenceWord: 'wears', phoneme: '/z/ (zebra)', options: ['trousers', 'boots', 'friend', 'necklace'], answer: 'trousers', explainEn: 'Both <strong>wear<u>s</u></strong> and <strong>trouser<u>s</u></strong> end in /z/.', explainPt: 'Ambas terminam com som vibrante /z/.' },
    { id: 'u1_sn_b4', category: 'pron_sound', categoryLabel: 'Pronunciation: Sounds', exam: '1B', type: 'sound', prompt: 'Choose the word with the SAME unstressed /ə/ sound as <strong><u>o</u>ccasion</strong>:', referenceWord: 'occasion', phoneme: '/ə/ (computer)', options: ['necklace', 'boots', 'friend', 'people'], answer: 'necklace', explainEn: 'Both <strong><u>o</u>ccasion</strong> and <strong>neckl<u>a</u>ce</strong> have /ə/.', explainPt: 'Ambas têm a vogal fraca /ə/.' },
    { id: 'u1_sn_b5', category: 'pron_sound', categoryLabel: 'Pronunciation: Sounds', exam: '1B', type: 'sound', prompt: 'Choose the word with the SAME vowel sound as <strong>hard-<u>wor</u>king</strong>:', referenceWord: 'hard-working', phoneme: '/ɜː/ (bird)', options: ['university', 'friend', 'people', 'trousers'], answer: 'university', explainEn: 'Both <strong>hard-<u>wor</u>king</strong> and <strong>uni<u>ver</u>sity</strong> have /ɜː/ (bird).', explainPt: 'Ambas têm o som /ɜː/ (bird).' },

    // ---------- NEF TEST BOOKLET EXTRA (Relative Clauses, Word Order, Body Odd-One-Out, Classroom, Stress) ----------
    { id: 'u1_bk_wo1', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: 'BOOKLET', type: 'passive', isReorder: true, original: 'did / Ben / yesterday / where / go ?', starter: '', answer: 'Where did Ben go yesterday?', accepted: ['where did ben go yesterday', 'where did ben go yesterday?'], wordBank: ['Where', 'did', 'Ben', 'go', 'yesterday?'], explainEn: 'QUASI: <strong>Where</strong> + <strong>did</strong> + <strong>Ben</strong> + <strong>go</strong> + yesterday?', explainPt: 'Where + did + Ben + go + yesterday?' },
    { id: 'u1_bk_wo2', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: 'BOOKLET', type: 'passive', isReorder: true, original: 'are / listening / you / to / what ?', starter: '', answer: 'What are you listening to?', accepted: ['what are you listening to', 'what are you listening to?'], wordBank: ['What', 'are', 'you', 'listening', 'to?'], explainEn: 'Put the preposition <strong>to</strong> at the end: <strong>What are you listening to?</strong>', explainPt: 'A preposição "to" vai no final: What are you listening to?' },
    { id: 'u1_bk_wo3', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: 'BOOKLET', type: 'passive', isReorder: true, original: 'many / people / at / party / the / how / were ?', starter: '', answer: 'How many people were at the party?', accepted: ['how many people were at the party', 'how many people were at the party?'], wordBank: ['How', 'many', 'people', 'were', 'at', 'the', 'party?'], explainEn: 'Keep <strong>How many people</strong> together, then <strong>were at the party?</strong>', explainPt: 'How many people + were at the party?' },
    { id: 'u1_bk_wo4', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: 'BOOKLET', type: 'passive', isReorder: true, original: 'Millie / her / with / does / parents / live ?', starter: '', answer: 'Does Millie live with her parents?', accepted: ['does millie live with her parents', 'does millie live with her parents?'], wordBank: ['Does', 'Millie', 'live', 'with', 'her', 'parents?'], explainEn: 'ASI: <strong>Does</strong> + <strong>Millie</strong> + <strong>live</strong> + with her parents?', explainPt: 'Does + Millie + live + with her parents?' },

    // Relative clauses (who / which / where) — 4 options!
    { id: 'u1_rel_1', category: 'relative_clauses', categoryLabel: 'Relative Clauses (Booklet)', exam: 'BOOKLET', type: 'mcq', prompt: 'That’s the woman _____ works in the pub.', options: ['who', 'which', 'where', 'what'], answer: 'who', explainEn: 'Use <strong>who</strong> for people (<em>the woman</em>).', explainPt: 'Para pessoas usamos <strong>who</strong>.' },
    { id: 'u1_rel_2', category: 'relative_clauses', categoryLabel: 'Relative Clauses (Booklet)', exam: 'BOOKLET', type: 'mcq', prompt: 'A pharmacy is a shop _____ you can buy medicines.', options: ['where', 'who', 'which', 'what'], answer: 'where', explainEn: 'Use <strong>where</strong> for places where an action happens.', explainPt: 'Para lugares onde algo acontece usamos <strong>where</strong>.' },
    { id: 'u1_rel_3', category: 'relative_clauses', categoryLabel: 'Relative Clauses (Booklet)', exam: 'BOOKLET', type: 'mcq', prompt: 'Kangaroos are animals _____ live in Australia.', options: ['which', 'who', 'where', 'what'], answer: 'which', explainEn: 'Use <strong>which</strong> for things and animals.', explainPt: 'Para coisas e animais usamos <strong>which</strong>.' },
    { id: 'u1_rel_4', category: 'relative_clauses', categoryLabel: 'Relative Clauses (Booklet)', exam: 'BOOKLET', type: 'mcq', prompt: 'A pilot is a person _____ flies a plane.', options: ['who', 'which', 'where', 'whose'], answer: 'who', explainEn: '<em>A person</em> → use <strong>who</strong>.', explainPt: 'Para pessoas → <strong>who</strong>.' },
    { id: 'u1_rel_5', category: 'relative_clauses', categoryLabel: 'Relative Clauses (Booklet)', exam: 'BOOKLET', type: 'mcq', prompt: 'A dictionary is a book _____ gives definitions of words.', options: ['which', 'who', 'where', 'what'], answer: 'which', explainEn: '<em>A book</em> is a thing → use <strong>which</strong>.', explainPt: 'Para objetos/coisas → <strong>which</strong>.' },
    { id: 'u1_rel_6', category: 'relative_clauses', categoryLabel: 'Relative Clauses (Booklet)', exam: 'BOOKLET', type: 'mcq', prompt: 'A hotel is a place _____ people stay when they’re on holiday.', options: ['where', 'which', 'who', 'what'], answer: 'where', explainEn: '<em>A place</em> where people stay → use <strong>where</strong>.', explainPt: 'Lugar onde as pessoas ficam → <strong>where</strong>.' },

    // Booklet Personality + Body Odd-One-Out + Classroom
    { id: 'u1_bk_pa1', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'BOOKLET', type: 'mcq', prompt: 'She’s very _____. She pays for everything!', options: ['generous', 'extrovert', 'serious', 'mean'], answer: 'generous', explainEn: 'Happy to pay for others = <strong>generous</strong>.', explainPt: 'Paga tudo com prazer = <strong>generous</strong>.' },
    { id: 'u1_bk_pa2', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'BOOKLET', type: 'mcq', prompt: 'Don’t be _____! Buy her a present!', options: ['mean', 'generous', 'quiet', 'funny'], answer: 'mean', explainEn: 'Hating to spend money = <strong>mean</strong> (opposite of <em>generous</em>).', explainPt: 'Pão-duro / mesquinho = <strong>mean</strong>.' },
    { id: 'u1_bk_body1', category: 'body_class', categoryLabel: 'Body & Classroom (Booklet)', exam: 'BOOKLET', type: 'mcq', prompt: 'Choose the odd one out (the body part that is different):', options: ['shoulders', 'eyes', 'nose', 'mouth'], answer: 'shoulders', explainEn: 'Eyes, nose, and mouth are on your face. <strong>Shoulders</strong> are not!', explainPt: 'Olhos, nariz e boca ficam no rosto; <strong>shoulders</strong> (ombros) não!' },
    { id: 'u1_bk_body2', category: 'body_class', categoryLabel: 'Body & Classroom (Booklet)', exam: 'BOOKLET', type: 'mcq', prompt: 'Choose the odd one out:', options: ['stomach', 'teeth', 'tongue', 'lips'], answer: 'stomach', explainEn: 'Teeth, tongue, and lips are part of your mouth. <strong>Stomach</strong> is not!', explainPt: 'Dentes, língua e lábios ficam na boca; <strong>stomach</strong> (estômago) não!' },
    { id: 'u1_bk_body3', category: 'body_class', categoryLabel: 'Body & Classroom (Booklet)', exam: 'BOOKLET', type: 'mcq', prompt: 'Choose the odd one out:', options: ['foot', 'heart', 'brain', 'stomach'], answer: 'foot', explainEn: 'Heart, brain, and stomach are internal organs. <strong>Foot</strong> is on the outside!', explainPt: 'Coração, cérebro e estômago são órgãos internos; <strong>foot</strong> (pé) é externo!' },
    { id: 'u1_bk_body4', category: 'body_class', categoryLabel: 'Body & Classroom (Booklet)', exam: 'BOOKLET', type: 'mcq', prompt: 'Choose the odd one out:', options: ['ears', 'feet', 'toes', 'legs'], answer: 'ears', explainEn: 'Feet, toes, and legs are at the bottom of your body. <strong>Ears</strong> are on your head!', explainPt: 'Pés, dedos do pé e pernas ficam embaixo; <strong>ears</strong> (orelhas) ficam na cabeça!' },
    { id: 'u1_bk_cls1', category: 'body_class', categoryLabel: 'Body & Classroom (Booklet)', exam: 'BOOKLET', type: 'mcq', prompt: 'Classroom instruction: “_____ to page 33.”', options: ['Turn', 'Work', 'Copy', 'Ask'], answer: 'Turn', explainEn: '<strong>Turn to page 33</strong> = open your book at page 33.', explainPt: '<strong>Turn to page 33</strong> = abra/vire para a página 33.' },
    { id: 'u1_bk_cls2', category: 'body_class', categoryLabel: 'Body & Classroom (Booklet)', exam: 'BOOKLET', type: 'mcq', prompt: 'Classroom instruction: “_____ in pairs to practise the dialogue.”', options: ['Work', 'Read', 'Write', 'Turn'], answer: 'Work', explainEn: '<strong>Work in pairs</strong> = do the activity with one partner.', explainPt: '<strong>Work in pairs</strong> = trabalhem em duplas.' },
    { id: 'u1_bk_cls3', category: 'body_class', categoryLabel: 'Body & Classroom (Booklet)', exam: 'BOOKLET', type: 'mcq', prompt: 'Classroom instruction: “Listen and _____ the rhythm.”', options: ['copy', 'work', 'turn', 'stand'], answer: 'copy', explainEn: '<strong>Copy the rhythm</strong> = repeat the exact intonation and stress.', explainPt: '<strong>Copy the rhythm</strong> = imite/copie o ritmo da frase.' },
    { id: 'u1_bk_cls4', category: 'body_class', categoryLabel: 'Body & Classroom (Booklet)', exam: 'BOOKLET', type: 'mcq', prompt: 'Classroom instruction: “_____ down the new words in your notebook.”', options: ['Write', 'Read', 'Speak', 'Copy'], answer: 'Write', explainEn: '<strong>Write down</strong> = note words on paper.', explainPt: '<strong>Write down</strong> = anote.' },

    // Booklet Extra Stress
    { id: 'u1_st_bk1', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: 'BOOKLET', type: 'stress', word: 'opposite', syllables: ['op', 'po', 'site'], stressIndex: 0, explainEn: '1st syllable stressed: <strong>OP</strong>-po-site.', explainPt: '1ª sílaba forte: <strong>OP</strong>-po-site.' },
    { id: 'u1_st_bk2', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: 'BOOKLET', type: 'stress', word: 'unfriendly', syllables: ['un', 'friend', 'ly'], stressIndex: 1, explainEn: 'Stress after the prefix <em>un-</em>: un-<strong>FRIEND</strong>-ly.', explainPt: '2ª sílaba forte: un-<strong>FRIEND</strong>-ly.' },
    { id: 'u1_st_bk3', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: 'BOOKLET', type: 'stress', word: 'grandfather', syllables: ['grand', 'fa', 'ther'], stressIndex: 0, explainEn: '1st syllable stressed: <strong>GRAND</strong>-fa-ther.', explainPt: '1ª sílaba forte: <strong>GRAND</strong>-fa-ther.' },
    { id: 'u1_st_bk4', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: 'BOOKLET', type: 'stress', word: 'intelligent', syllables: ['in', 'tel', 'li', 'gent'], stressIndex: 1, explainEn: '2nd syllable stressed: in-<strong>TEL</strong>-li-gent.', explainPt: '2ª sílaba forte: in-<strong>TEL</strong>-li-gent.' },
    { id: 'u1_st_bk5', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: 'BOOKLET', type: 'stress', word: 'abroad', syllables: ['a', 'broad'], stressIndex: 1, explainEn: '2nd syllable stressed: a-<strong>BROAD</strong>.', explainPt: '2ª sílaba forte: a-<strong>BROAD</strong>.' }
  ],

  // ==================== READING LAB (File Test 1A/1B + NEF Booklet!) ====================
  readings: [
    {
      id: 'student_status',
      title: 'Student Status (Victor’s Profile)',
      badge: 'Official File Test 1A & 1B Reading',
      subtitle: 'Student Status is a dating website for college and university students. Read Victor’s profile.',
      glossary: {
        'single': { en: 'not married or in a relationship', pt: 'solteiro(a)' },
        'perhaps': { en: 'maybe / possibly', pt: 'talvez' },
        'talkative': { en: 'liking to talk a lot', pt: 'falante / conversador(a)' },
        'healthy': { en: 'good for your body and health', pt: 'saudável' },
        'housemates': { en: 'people you share a house with', pt: 'colegas de casa' },
        'slim': { en: 'thin in an attractive, healthy way', pt: 'magro(a) / esbelto(a)' },
        'beard': { en: 'hair growing on a man’s chin and cheeks', pt: 'barba' },
        'kind': { en: 'generous, helpful, and caring', pt: 'gentil / bondoso(a)' },
        'reply': { en: 'an answer to a message', pt: 'resposta' }
      },
      paragraphs: [
        {
          speaker: 'About Victor',
          text: 'My name’s Victor and I’m 25 years old. I’m from Brasilia and I’m [[single]]. I’m studying Business Studies at London University. It’s really interesting and I love London. My mum and dad are English teachers for an online language school in Brazil – so my English is good. I want to work in Europe when I leave university – [[perhaps]] at a travel company because travelling is my favourite thing to do.'
        },
        {
          speaker: 'Personality & Sport',
          text: 'People think that I’m a quiet person when I first meet them, but my best friends in Brasilia say that I’m very [[talkative]]! I don’t like team sports very much, but I love running. I run with a running group from my university. The people in the group are very friendly and we see new areas of London every week – London is a very beautiful city, but cold! I run most days, sometimes with the group and sometimes alone, and I try to eat lots of [[healthy]] food.'
        },
        {
          speaker: 'Home & Social Life',
          text: 'I live in a house with three other students. We go out to a restaurant together every Friday night. I enjoy trying new food and talking together. At the weekend, my three [[housemates]] like loud bars and clubs, but I prefer museums and cafés.'
        },
        {
          speaker: 'Appearance & Ideal Partner',
          text: 'I’ve got short black hair and brown eyes, and I’m [[slim]] because of all the running I do. Sometimes I have a [[beard]] but I don’t at the moment. I’m looking for a partner who is [[kind]] and funny. I’d like to meet someone who has the same interests as me. Would you like to go on a date with me? If so, I’m waiting for your [[reply]]!'
        }
      ],
      sets: {
        '1A': {
          label: 'File Test 1A (15 pts)',
          mcq: [
            { id: 'u1ra1', prompt: '1. At university, Victor is studying _____.', options: ['A: Business Studies', 'B: English', 'C: European languages', 'D: Tourism'], answer: 'A: Business Studies', quote: 'I’m studying Business Studies at London University', explainEn: 'He is studying <strong>Business Studies</strong>.', explainPt: 'Ele estuda Business Studies (Administração/Negócios).' },
            { id: 'u1ra2', prompt: '2. Victor’s best friends think he is _____.', options: ['A: quiet', 'B: talkative', 'C: shy', 'D: serious'], answer: 'B: talkative', quote: 'my best friends in Brasilia say that I’m very talkative!', explainEn: 'Strangers think he’s quiet, but his best friends say he’s <strong>talkative</strong>.', explainPt: 'Os melhores amigos dizem que ele é muito falante (talkative).' },
            { id: 'u1ra3', prompt: '3. Victor doesn’t like _____.', options: ['A: watching sports on TV', 'B: motor sport', 'C: team sports', 'D: running alone'], answer: 'C: team sports', quote: 'I don’t like team sports very much, but I love running', explainEn: 'He says he doesn’t like <strong>team sports</strong> very much.', explainPt: 'Ele não gosta muito de esportes coletivos (team sports).' },
            { id: 'u1ra4', prompt: '4. The people in Victor’s running group are _____.', options: ['A: fast', 'B: friendly', 'C: clever', 'D: Brazilian'], answer: 'B: friendly', quote: 'The people in the group are very friendly', explainEn: 'The text directly says they are <strong>very friendly</strong>.', explainPt: 'O texto diz que o grupo é muito amigável (friendly).' },
            { id: 'u1ra5', prompt: '5. Victor and his housemates _____ every Friday night.', options: ['A: go to a restaurant', 'B: go to a bar', 'C: stay at home', 'D: visit a museum'], answer: 'A: go to a restaurant', quote: 'We go out to a restaurant together every Friday night', explainEn: 'Every Friday night they <strong>go to a restaurant</strong> together.', explainPt: 'Toda sexta à noite eles vão a um restaurante.' },
            { id: 'u1ra6', prompt: '6. Victor is _____.', options: ['A: overweight', 'B: thin', 'C: short', 'D: bald'], answer: 'B: thin', quote: 'I’m slim because of all the running I do', explainEn: '<em>Slim</em> means <strong>thin</strong> in a healthy way!', explainPt: '<em>Slim</em> = magro (thin).' },
            { id: 'u1ra7', prompt: '7. Victor wants to meet someone who has _____.', options: ['A: dark hair', 'B: different hobbies', 'C: the same hobbies', 'D: a beard'], answer: 'C: the same hobbies', quote: 'I’d like to meet someone who has the same interests as me', explainEn: '"The same interests" = <strong>the same hobbies</strong>.', explainPt: 'Os mesmos interesses = os mesmos hobbies.' }
          ],
          tf: [
            { id: 'u1rat1', prompt: '1. Victor thinks his university course is boring.', answer: 'False', explainEn: '<strong>False!</strong> He says "It’s really interesting."', explainPt: 'Falso! Ele acha o curso muito interessante.' },
            { id: 'u1rat2', prompt: '2. Victor’s dad is a teacher.', answer: 'True', explainEn: '<strong>True!</strong> "My mum and dad are English teachers."', explainPt: 'Verdadeiro! O pai e a mãe dele são professores de inglês.' },
            { id: 'u1rat3', prompt: '3. Victor wants to work in Brazil.', answer: 'False', explainEn: '<strong>False!</strong> He wants to work in <em>Europe</em>.', explainPt: 'Falso! Ele quer trabalhar na Europa.' },
            { id: 'u1rat4', prompt: '4. Victor always runs in the same place.', answer: 'False', explainEn: '<strong>False!</strong> "We see new areas of London every week."', explainPt: 'Falso! Eles correm em regiões novas toda semana.' },
            { id: 'u1rat5', prompt: '5. Victor runs once a week.', answer: 'False', explainEn: '<strong>False!</strong> "I run most days."', explainPt: 'Falso! Ele corre na maioria dos dias.' },
            { id: 'u1rat6', prompt: '6. Victor doesn’t enjoy going to bars.', answer: 'True', explainEn: '<strong>True!</strong> His housemates like loud bars, but he prefers museums and cafés.', explainPt: 'Verdadeiro! Ele prefere museus e cafés.' },
            { id: 'u1rat7', prompt: '7. Victor has a beard.', answer: 'False', explainEn: '<strong>False!</strong> "Sometimes I have a beard but I don’t at the moment."', explainPt: 'Falso! Ele está sem barba no momento.' },
            { id: 'u1rat8', prompt: '8. Victor is looking for a partner who is kind.', answer: 'True', explainEn: '<strong>True!</strong> "I’m looking for a partner who is kind and funny."', explainPt: 'Verdadeiro! Ele procura alguém gentil e engraçado(a).' }
          ]
        },
        '1B': {
          label: 'File Test 1B (15 pts)',
          mcq: [
            { id: 'u1rb1', prompt: '1. Victor is studying Business Studies _____.', options: ['A: at college', 'B: at home', 'C: at university', 'D: online'], answer: 'C: at university', quote: 'I’m studying Business Studies at London University', explainEn: 'He studies at London <strong>University</strong>.', explainPt: 'Ele estuda na Universidade de Londres.' },
            { id: 'u1rb2', prompt: '2. Victor _____ travelling.', options: ['A: loves', 'B: hates', 'C: doesn’t mind', 'D: avoids'], answer: 'A: loves', quote: 'travelling is my favourite thing to do', explainEn: 'Travelling is his favourite thing → he <strong>loves</strong> it.', explainPt: 'Viajar é a coisa favorita dele → ele ama (loves).' },
            { id: 'u1rb3', prompt: '3. Victor thinks London is _____.', options: ['A: unfriendly', 'B: very wet', 'C: beautiful', 'D: too warm'], answer: 'C: beautiful', quote: 'London is a very beautiful city, but cold!', explainEn: 'He says London is <strong>very beautiful</strong> (but cold).', explainPt: 'Ele acha Londres muito bonita (beautiful).' },
            { id: 'u1rb4', prompt: '4. Victor tries to _____.', options: ['A: speak English every day', 'B: run quickly', 'C: eat lots of healthy food', 'D: go to loud clubs'], answer: 'C: eat lots of healthy food', quote: 'I try to eat lots of healthy food', explainEn: 'He directly says "I try to <strong>eat lots of healthy food</strong>."', explainPt: 'Ele tenta comer bastante comida saudável.' },
            { id: 'u1rb5', prompt: '5. Victor and his housemates all go to a restaurant _____.', options: ['A: every night', 'B: every Friday night', 'C: every Saturday night', 'D: once a month'], answer: 'B: every Friday night', quote: 'We go out to a restaurant together every Friday night', explainEn: 'They go out together <strong>every Friday night</strong>.', explainPt: 'Toda sexta-feira à noite.' },
            { id: 'u1rb6', prompt: '6. Victor has _____.', options: ['A: dark hair', 'B: long hair', 'C: red hair', 'D: fair hair'], answer: 'A: dark hair', quote: 'I’ve got short black hair', explainEn: '<em>Black hair</em> = <strong>dark hair</strong>.', explainPt: 'Cabelo preto = cabelo escuro (dark hair).' },
            { id: 'u1rb7', prompt: '7. Victor wants to meet someone who is _____.', options: ['A: serious', 'B: tall', 'C: funny', 'D: quiet'], answer: 'C: funny', quote: 'I’m looking for a partner who is kind and funny', explainEn: 'He wants someone kind and <strong>funny</strong>.', explainPt: 'Ele procura alguém gentil e engraçado(a) (funny).' }
          ],
          tf: [
            { id: 'u1rbt1', prompt: '1. Victor thinks his university course is interesting.', answer: 'True', explainEn: '<strong>True!</strong> "It’s really interesting."', explainPt: 'Verdadeiro!' },
            { id: 'u1rbt2', prompt: '2. Victor’s mum works for an online travel company.', answer: 'False', explainEn: '<strong>False!</strong> She works for an online <em>language school</em>.', explainPt: 'Falso! Ela trabalha numa escola de idiomas online.' },
            { id: 'u1rbt3', prompt: '3. Victor’s best friends say he is shy.', answer: 'False', explainEn: '<strong>False!</strong> They say he is very <em>talkative</em>.', explainPt: 'Falso! Eles dizem que ele é muito falante.' },
            { id: 'u1rbt4', prompt: '4. Victor’s running group meet every week.', answer: 'True', explainEn: '<strong>True!</strong> "We see new areas of London every week."', explainPt: 'Verdadeiro!' },
            { id: 'u1rbt5', prompt: '5. Victor and his friends hate going to restaurants.', answer: 'False', explainEn: '<strong>False!</strong> He enjoys trying new food with them every Friday.', explainPt: 'Falso! Ele adora ir a restaurantes com eles.' },
            { id: 'u1rbt6', prompt: '6. Victor enjoys visiting museums.', answer: 'True', explainEn: '<strong>True!</strong> "I prefer museums and cafés."', explainPt: 'Verdadeiro!' },
            { id: 'u1rbt7', prompt: '7. Victor doesn’t have a beard.', answer: 'True', explainEn: '<strong>True!</strong> "I don’t at the moment."', explainPt: 'Verdadeiro! Ele não tem barba no momento.' },
            { id: 'u1rbt8', prompt: '8. Victor wants to meet someone who has different hobbies.', answer: 'False', explainEn: '<strong>False!</strong> He wants someone with the <em>same</em> interests.', explainPt: 'Falso! Ele quer alguém com os mesmos interesses.' }
          ]
        }
      }
    },
    {
      id: 'looking_for_love',
      title: 'Looking for Love (Lisa’s Profile)',
      badge: 'NEF Test Booklet Reading (p. 10–11)',
      subtitle: 'Looking for Love is an agency that finds partners for single people of any age. Read about Lisa.',
      glossary: {
        'journalist': { en: 'a person who writes news stories for newspapers or websites', pt: 'jornalista' },
        'issues': { en: 'important topics or problems people discuss', pt: 'assuntos / questões' },
        'politicians': { en: 'people whose job is in politics/government', pt: 'políticos' },
        'abroad': { en: 'in or to a foreign country', pt: 'no exterior / fora do país' },
        'thrillers': { en: 'exciting films or books full of suspense', pt: 'filmes de suspense' },
        'keep fit': { en: 'stay healthy and in good physical shape', pt: 'manter a forma' },
        'sense of humour': { en: 'the ability to laugh and make others laugh', pt: 'senso de humor' }
      },
      paragraphs: [
        {
          speaker: 'Job & Ambitions',
          text: 'My name’s Lisa. I’m 25 years old and I’m from Manchester. I’m single and I’m looking for love. I’m a [[journalist]] on a local newspaper, which means I write stories about local [[issues]] and sometimes I interview [[politicians]]. I like my job, but I’d like to work on a national newspaper one day. That’s because I want to have the opportunity to work [[abroad]].'
        },
        {
          speaker: 'Friends & Free Time',
          text: 'I have a small group of friends who I’ve known for years. I even went to school with some of them! I’m not really extrovert but I do like going out and having fun. We usually go out to parties, nightclubs, and restaurants. I also like cooking and I make great pasta! My ideal night in is a good meal, a glass of wine, and a DVD. I like [[thrillers]] much more than I like romantic comedies!'
        },
        {
          speaker: 'Health & Ideal Partner',
          text: 'I’m not very sporty, but I like to [[keep fit]]. I stopped smoking last year and now I go running twice a week and I sometimes go to the gym at weekends. I eat lots of fruit and vegetables and I try not to have red meat or too much coffee. At work, I drink water or tea. I prefer men who are interested in serious issues because I like talking about politics and what’s happening in the world. However, I also like men with a good [[sense of humour]]. These characteristics are more important to me than physical appearance.'
        }
      ],
      sets: {
        'BK': {
          label: 'Booklet Questions (15 pts)',
          mcq: [
            { id: 'u1bk1', prompt: '1. In her job, Lisa has to _____.', options: ['A: travel to other countries', 'B: write about local issues and interview politicians', 'C: work for a national TV channel', 'D: teach journalism'], answer: 'B: write about local issues and interview politicians', quote: 'I write stories about local issues and sometimes I interview politicians', explainEn: 'She writes about local issues and sometimes interviews politicians (she doesn’t work abroad yet).', explainPt: 'Ela escreve sobre questões locais e às vezes entrevista políticos.' },
            { id: 'u1bk2', prompt: '2. Lisa met all her friends _____.', options: ['A: at school', 'B: at work', 'C: a long time ago', 'D: in Manchester last year'], answer: 'C: a long time ago', quote: 'I have a small group of friends who I’ve known for years', explainEn: 'She went to school with <em>some</em> of them, and has known <em>all</em> of them for years = <strong>a long time ago</strong>.', explainPt: 'Ela conhece todos há anos (a long time ago); só alguns eram da escola.' },
            { id: 'u1bk3', prompt: '3. Lisa doesn’t like _____.', options: ['A: politics', 'B: love stories', 'C: Italian food', 'D: thrillers'], answer: 'B: love stories', quote: 'I like thrillers much more than I like romantic comedies!', explainEn: 'She prefers thrillers over romantic comedies (<strong>love stories</strong>).', explainPt: 'Ela prefere suspense a comédias românticas (love stories).' },
            { id: 'u1bk4', prompt: '4. Lisa does exercise _____.', options: ['A: every weekend only', 'B: more than once a week', 'C: rarely', 'D: in a football team'], answer: 'B: more than once a week', quote: 'I go running twice a week and I sometimes go to the gym at weekends', explainEn: 'Running twice a week + gym sometimes = <strong>more than once a week</strong>.', explainPt: 'Corre 2 vezes por semana + academia às vezes = mais de uma vez por semana.' },
            { id: 'u1bk5', prompt: '5. Lisa doesn’t often have _____.', options: ['A: vegetables', 'B: red meat', 'C: tea', 'D: fruit'], answer: 'B: red meat', quote: 'I try not to have red meat or too much coffee', explainEn: 'She tries not to eat <strong>red meat</strong>.', explainPt: 'Ela tenta evitar carne vermelha (red meat).' },
            { id: 'u1bk6', prompt: '6. Lisa prefers _____ men.', options: ['A: good-looking', 'B: hard-working', 'C: funny', 'D: sporty'], answer: 'C: funny', quote: 'I also like men with a good sense of humour. These characteristics are more important to me than physical appearance', explainEn: '"A good sense of humour" = <strong>funny</strong> (more important than appearance).', explainPt: 'Bom senso de humor = engraçado (funny).' }
          ],
          tf: [
            { id: 'u1bkt1', prompt: '1. Lisa wants to work for a different newspaper one day.', answer: 'True', explainEn: '<strong>True!</strong> She wants to work on a national newspaper.', explainPt: 'Verdadeiro! Ela quer trabalhar em um jornal nacional.' },
            { id: 'u1bkt2', prompt: '2. Lisa thinks she is very extrovert.', answer: 'False', explainEn: '<strong>False!</strong> "I’m not really extrovert."', explainPt: 'Falso! Ela diz que não é realmente extrovertida.' },
            { id: 'u1bkt3', prompt: '3. Lisa used to smoke.', answer: 'True', explainEn: '<strong>True!</strong> "I stopped smoking last year."', explainPt: 'Verdadeiro! Ela parou de fumar no ano passado.' },
            { id: 'u1bkt4', prompt: '4. Lisa drinks a lot of coffee.', answer: 'False', explainEn: '<strong>False!</strong> She tries NOT to have too much coffee.', explainPt: 'Falso! Ela evita tomar muito café.' },
            { id: 'u1bkt5', prompt: '5. Lisa likes talking about serious things.', answer: 'True', explainEn: '<strong>True!</strong> She likes talking about politics and world issues.', explainPt: 'Verdadeiro!' }
          ]
        }
      }
    }
  ],

  // ==================== WRITING TASK (File Test 1A / 1B) ====================
  writing: {
    badge: 'FILE TEST 1 WRITING · 100–150 WORDS',
    title: 'Write your profile for the Student Status website',
    checklist: [
      '1. <strong>Your personal details</strong> (name, age, where you are from, appearance, personality)',
      '2. <strong>Your job / studies</strong> (what you are studying in Ireland or working on right now)',
      '3. <strong>Your interests & hobbies</strong> (what you like doing in your free time and who you’d like to meet)'
    ],
    starters: [
      'My name is ',
      'At the moment, I am studying English in Ireland because ',
      'People think I am quiet at first, but my friends say I am ',
      'In my free time, I love ',
      'I have short/long hair and ',
      'I’m looking for someone who is '
    ],
    modelTitle: 'Student Status — My Profile (124 words)',
    modelParagraphs: [
      'My name is Lucas and I am 24 years old. I am from Brazil, and I am single. At the moment, I am living in Ireland and studying English at a language school. I also work part-time in a café, which helps me practise speaking with friendly local people every day.',
      'People sometimes think I am a bit shy when they first meet me, but my close friends say I am talkative and funny! I am medium height with short brown hair and dark eyes, and I usually wear casual clothes like jeans, a jumper, and trainers.',
      'In my free time, I love travelling, trying new food, and walking in the park. I am looking for someone kind and easy-going who shares my interests!'
    ]
  },

  // ==================== FLASHCARDS ====================
  flashcards: [
    { id: 'u1fc1', deck: 'personality', front: 'extrovert', backEn: 'Outgoing; loves meeting new people', backPt: 'Extrovertido(a)', example: 'Tamsin is very extrovert.', tag: 'Personality 1B' },
    { id: 'u1fc2', deck: 'personality', front: 'generous ≠ mean', backEn: 'Happy to give/pay ≠ hates spending money', backPt: 'Generoso(a) ≠ pão-duro', example: 'She’s very generous. Don’t be mean!', tag: 'Personality 1B' },
    { id: 'u1fc3', deck: 'personality', front: 'hard-working ≠ lazy', backEn: 'Works a lot ≠ avoids working', backPt: 'Esforçado(a) ≠ preguiçoso(a)', example: 'Lydia never does any work — she’s lazy.', tag: 'Personality 1B' },
    { id: 'u1fc4', deck: 'personality', front: 'talkative ≠ quiet', backEn: 'Likes talking a lot ≠ says very little', backPt: 'Falante ≠ quieto(a)', example: 'My best friends say I’m very talkative!', tag: 'Personality 1B' },
    { id: 'u1fc5', deck: 'personality', front: 'funny ≠ serious', backEn: 'Makes people laugh ≠ doesn’t joke much', backPt: 'Engraçado(a) ≠ sério(a)', example: 'David makes me laugh — he’s really funny.', tag: 'Personality 1B' },
    { id: 'u1fc6', deck: 'personality', front: 'friendly ≠ unkind', backEn: 'Nice to everybody ≠ not nice to others', backPt: 'Simpático(a) ≠ grosseiro(a)/indelicado(a)', example: 'My teacher is really friendly.', tag: 'Personality 1B' },
    { id: 'u1fc7', deck: 'appearance', front: 'bald', backEn: 'Having no hair on your head', backPt: 'Careca', example: 'Jamie doesn’t have any hair. He’s bald.', tag: 'Appearance 1B' },
    { id: 'u1fc8', deck: 'appearance', front: 'medium height', backEn: 'Neither tall nor short', backPt: 'Altura média', example: 'I’m medium height and quite slim.', tag: 'Appearance 1B' },
    { id: 'u1fc9', deck: 'appearance', front: 'slim ≠ overweight', backEn: 'Thin in a healthy way ≠ heavier than healthy', backPt: 'Magro(a) ≠ acima do peso', example: 'I’m slim because of all the running I do.', tag: 'Appearance 1B' },
    { id: 'u1fc10', deck: 'appearance', front: 'curly ≠ straight', backEn: 'Hair with curls/waves ≠ flat hair', backPt: 'Cacheado ≠ liso', example: 'Olga has long curly hair.', tag: 'Appearance 1B' },
    { id: 'u1fc11', deck: 'appearance', front: 'beard / moustache', backEn: 'Hair on chin & cheeks / hair above upper lip', backPt: 'Barba / bigode', example: 'Sometimes I have a beard.', tag: 'Appearance 1B' },
    { id: 'u1fc12', deck: 'clothes', front: 'a suit', backEn: 'A formal jacket with matching trousers or skirt', backPt: 'Terno / tailleur', example: 'He wears a suit to the office.', tag: 'Clothes 1C' },
    { id: 'u1fc13', deck: 'clothes', front: 'a tracksuit', backEn: 'Matching sports jacket and trousers', backPt: 'Agasalho esportivo', example: 'Why are they wearing tracksuits?', tag: 'Clothes 1C' },
    { id: 'u1fc14', deck: 'clothes', front: 'a cardigan', backEn: 'A knitted jumper that opens at the front with buttons', backPt: 'Cardigã / casaquinho aberto de tricô', example: 'She wore a warm cardigan.', tag: 'Clothes 1C' },
    { id: 'u1fc15', deck: 'clothes', front: 'gloves', backEn: 'Covering for your hands in cold weather', backPt: 'Luvas', example: 'Wear gloves when it’s freezing.', tag: 'Clothes 1C' },
    { id: 'u1fc16', deck: 'clothes', front: 'a ring / a bracelet / a necklace', backEn: 'Jewellery for finger / wrist / neck', backPt: 'Anel / pulseira / colar', example: 'A ring is jewellery for your finger.', tag: 'Clothes 1C' },
    { id: 'u1fc17', deck: 'clothes', front: 'tights', backEn: 'Thin stretchy clothing covering legs and feet', backPt: 'Meia-calça', example: 'She’s wearing black tights under her skirt.', tag: 'Clothes 1C' },
    { id: 'u1fc18', deck: 'clothes', front: 'boots / sandals', backEn: 'Winter footwear / Summer footwear', backPt: 'Botas / sandálias', example: 'You wear sandals on your feet in summer.', tag: 'Clothes 1C' },
    { id: 'u1fc19', deck: 'prepositions', front: 'in front of ≠ behind', backEn: 'Ahead of (+ of!) ≠ at the back (no "of")', backPt: 'Na frente de ≠ atrás de', example: 'A tree in front of our house. Standing behind you.', tag: 'Prepositions 1C' },
    { id: 'u1fc20', deck: 'prepositions', front: 'in the middle / on the walls', backEn: 'In the centre of a photo / flat on a wall', backPt: 'No meio / nas paredes', example: 'That’s me in the middle. Posters on the walls.', tag: 'Prepositions 1C' },
    { id: 'u1fc21', deck: 'prepositions', front: 'between / next to / near', backEn: 'Between 2 things / right beside / close to', backPt: 'Entre / ao lado de / perto de', example: 'A table between my desk and the window.', tag: 'Prepositions 1C' },
    { id: 'u1fc22', deck: 'grammar', front: 'who / which / where', backEn: 'People (who) / Things & animals (which) / Places (where)', backPt: 'Quem (pessoas) / que (coisas) / onde (lugares)', example: 'A pharmacy is a shop where you buy medicines.', tag: 'Booklet Grammar' },
    { id: 'u1fc23', deck: 'grammar', front: 'Stative verbs (NO -ing!)', backEn: 'love, like, prefer, want, need, know', backPt: 'Verbos que não usam -ing', example: 'Do you prefer the cinema or the theatre?', tag: 'Grammar 1B' },
    { id: 'u1fc24', deck: 'grammar', front: 'QUASI Question Order', backEn: 'Question word + Auxiliary + Subject + Infinitive', backPt: 'Palavra de pergunta + Auxiliar + Sujeito + Verbo', example: 'What are you studying at university?', tag: 'Grammar 1A' }
  ],

  // ==================== EXTRA DICTIONARY WORDS (auto-merged into dotted dictionary!) ====================
  dictionary: {
    'news headlines': { en: 'the main titles of news stories in a newspaper or website', pt: 'manchetes de jornal/notícias' },
    'musical instruments': { en: 'objects used to make music, like a guitar or violin', pt: 'instrumentos musicais' },
    'tracksuit': { en: 'a loose sports jacket and trousers worn for exercise', pt: 'agasalho esportivo' },
    'tracksuits': { en: 'loose sports jackets and trousers worn for exercise', pt: 'agasalhos esportivos' },
    'jewellery': { en: 'decorative objects you wear, like rings, bracelets, and necklaces', pt: 'joias / bijuterias' },
    'footwear': { en: 'things you wear on your feet, like shoes, boots, and sandals', pt: 'calçados' },
    'cardigan': { en: 'a knitted sweater that fastens down the front', pt: 'cardigã / casaco de tricô aberto' },
    'tights': { en: 'thin stretchy clothing covering the legs and feet', pt: 'meia-calça' },
    'bracelet': { en: 'a piece of jewellery worn around your wrist', pt: 'pulseira' },
    'necklace': { en: 'a piece of jewellery worn around your neck', pt: 'colar' },
    'gloves': { en: 'clothing worn on your hands to keep them warm', pt: 'luvas' },
    'sandals': { en: 'light open shoes worn in warm weather', pt: 'sandálias' },
    'suit': { en: 'a formal jacket with matching trousers or a skirt', pt: 'terno / tailleur' },
    'posters': { en: 'large printed pictures put on a wall', pt: 'pôsteres / cartazes' },
    'overweight': { en: 'heavier than what is healthy', pt: 'acima do peso' },
    'slim': { en: 'thin in an attractive and healthy way', pt: 'magro(a) / esbelto(a)' },
    'curly': { en: 'shaped like curls or tight waves (hair)', pt: 'cacheado / encaracolado' },
    'straight': { en: 'not curly or wavy (hair)', pt: 'liso (cabelo)' },
    'fair': { en: 'light-coloured (hair or skin)', pt: 'claro / loiro claro' },
    'blond': { en: 'pale yellow or light brown hair', pt: 'loiro' },
    'beard': { en: 'hair growing on a man’s chin and cheeks', pt: 'barba' },
    'moustache': { en: 'hair growing above a man’s upper lip', pt: 'bigode' },
    'extrovert': { en: 'confident, sociable, and enjoying meeting new people', pt: 'extrovertido(a)' },
    'shy': { en: 'nervous or uncomfortable meeting new people', pt: 'tímido(a)' },
    'talkative': { en: 'liking to talk a lot', pt: 'falante / conversador(a)' },
    'generous': { en: 'willing to give money, help, or gifts to others', pt: 'generoso(a)' },
    'mean': { en: 'not willing to spend money or share; unkind', pt: 'pão-duro / mesquinho(a)' },
    'hard-working': { en: 'putting a lot of effort into work or studies', pt: 'trabalhador(a) / esforçado(a)' },
    'lazy': { en: 'unwilling to work or use energy', pt: 'preguiçoso(a)' },
    'clever': { en: 'quick to learn and understand things; smart', pt: 'esperto(a) / inteligente' },
    'unkind': { en: 'not friendly or caring towards others', pt: 'indelicado(a) / maldoso(a)' },
    'unfriendly': { en: 'not kind or pleasant to people', pt: 'antipático(a) / pouco amigável' },
    'occasion': { en: 'a particular time or special event', pt: 'ocasião / evento' },
    'accessory': { en: 'an extra item worn with clothes, like a belt, bag, or ring', pt: 'acessório' },
    'belt': { en: 'a strip of leather or cloth worn around your waist', pt: 'cinto' },
    'laughs': { en: 'makes sounds with your voice when something is funny', pt: 'ri (3ª pessoa de laugh)' },
    'violin': { en: 'a wooden musical instrument played with a bow', pt: 'violino' },
    'pharmacy': { en: 'a shop where you buy medicines (chemist)', pt: 'farmácia' },
    'medicines': { en: 'substances you take when you are ill to get better', pt: 'remédios / medicamentos' },
    'definitions': { en: 'explanations of what words mean', pt: 'definições / significados' },
    'shoulders': { en: 'the parts of your body between your neck and arms', pt: 'ombros' },
    'stomach': { en: 'the organ inside your belly where food goes', pt: 'estômago / barriga' },
    'tongue': { en: 'the soft part inside your mouth used for tasting and speaking', pt: 'língua' },
    'lips': { en: 'the two soft edges around your mouth', pt: 'lábios' },
    'knees': { en: 'the middle joints of your legs', pt: 'joelhos' },
    'toes': { en: 'the five small parts at the end of each foot', pt: 'dedos do pé' },
    'brain': { en: 'the organ inside your head that controls thinking', pt: 'cérebro' },
    'abroad': { en: 'in or to another country', pt: 'no exterior / fora do país' },
    'rhythm': { en: 'a regular repeated pattern of sounds or beats', pt: 'ritmo' },
    'pairs': { en: 'groups of two people working together', pt: 'duplas / pares' }
  }
};
