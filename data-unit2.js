// Complete Unit 2 Study Package (English File 4e Pre-Intermediate File Test 2A + Student's Book 2A–2C + NEF Booklet)
// Special ultra-clear visual guides for: -ed sounds (/t/ /d/ /ɪd/), IN/ON/AT Pyramid, and Connectors (because/so/but/although)!
// 100% English-First with optional PT-BR translations, ALL MCQs have 4 unique options (A–D)!
window.UNIT2_DATA = {
  id: 'unit2',
  builtin: true,
  badge: 'Unit 2',
  title: 'Unit 2 — Past Tenses, in/on/at, Connectors & -ed Sounds',
  subtitle: 'CEFR A2 · File Test 2A, Student’s Book & Booklet · Visual Guides for -ed, in/on/at & Connectors',

  // ==================== COMPLETE STUDY GUIDE (6 Super-Clear Visual Modules) ====================
  guide: {
    modules: [
      // ==================== MODULE 1: THE 3 -ED SOUNDS (/ɪd/, /t/, /d/) ====================
      {
        id: 'u2_ed_pron',
        badge: '2A · -ed Sounds',
        title: 'The 3 Sounds of -ED: /ɪd/, /t/ or /d/? (Never Guess Again!)',
        titlePt: 'Os 3 Sons do -ED (/ɪd/, /t/ ou /d/): Explicação Super Fácil!',
        subtitle: 'A simple 2-step rule + the Throat Test so you ALWAYS know how to say regular past verbs',
        subtitlePt: 'Regra de 2 passos + o Teste da Garganta para nunca mais errar o som do -ed!',
        introEn: 'Biggest mistake in English: saying "-ed" like a separate syllable ("work-ed" ❌). In reality, you ONLY pronounce the "e" in -ed after T or D! For ALL other verbs, the -ed is just a tiny /t/ or /d/ sound at the end.',
        introPt: 'O maior erro de quem estuda inglês é falar o "e" de -ed em tudo (tipo "uôr-ked" ❌). Na verdade, você SÓ pronuncia o "e" depois das letras T ou D! Em todos os outros verbos, o -ed vira só um som curtinho de /t/ ou /d/ colado no final.',
        sections: [
          {
            heading: '1. The 2-Step Decision Rule: Which Sound Is It? (Click any word to listen!)',
            type: 'decisionTree',
            branches: [
              {
                tag: 'STEP 1 · CHECK FIRST! (Easiest Rule)',
                result: '/ɪd/ (+1 extra syllable!)',
                tone: 'green',
                ruleEn: 'Does the base verb end in the sound **T** or **D**? If **YES**, pronounce **-ed** as an extra syllable **/ɪd/**! (Because it is impossible to say "want-t" or "need-d" without a vowel in between!)',
                examples: [
                  { text: 'want → **wan-ted**', audio: 'wanted' },
                  { text: 'need → **nee-ded**', audio: 'needed' },
                  { text: 'start → **star-ted**', audio: 'started' },
                  { text: 'rent → **ren-ted**', audio: 'rented' },
                  { text: 'decide → **de-ci-ded**', audio: 'decided' },
                  { text: 'invite → **in-vi-ted**', audio: 'invited' },
                  { text: 'wait → **wai-ted**', audio: 'waited' },
                  { text: 'visit → **vi-si-ted**', audio: 'visited' }
                ],
                pt: '<strong>Passo 1 (regra nº 1!):</strong> Olhe o som final do verbo ANTES do -ed. Termina em som de <strong>T</strong> ou <strong>D</strong>? Então SIM, ganha uma sílaba extra <strong>/ɪd/</strong> (wan-ted, nee-ded, star-ted, ren-ted, de-ci-ded)! Se NÃO termina em T ou D, vá para o Passo 2.'
              },
              {
                tag: 'STEP 2A · THROAT TEST: NO VIBRATION (Air / Whisper)',
                result: '/t/ (tie — NO extra syllable!)',
                tone: 'amber',
                ruleEn: 'Touch your throat and say the last sound of the base verb (**p, k, f, s, sh, ch, x**). Does your throat stay **STILL** (just air, like a whisper)? Then **-ed = /t/**! Say it fast in ONE flow — NEVER say the "e"!',
                examples: [
                  { text: 'work → **worked** (/wɜːkt/)', audio: 'worked' },
                  { text: 'ask → **asked** (/ɑːskt/)', audio: 'asked' },
                  { text: 'book → **booked** (/bʊkt/)', audio: 'booked' },
                  { text: 'stop → **stopped** (/stɒpt/)', audio: 'stopped' },
                  { text: 'miss → **missed** (/mɪst/)', audio: 'missed' },
                  { text: 'watch → **watched** (/wɒtʃt/)', audio: 'watched' },
                  { text: 'wash → **washed** (/wɒʃt/)', audio: 'washed' },
                  { text: 'laugh → **laughed** (/lɑːft/)', audio: 'laughed' }
                ],
                pt: '<strong>Passo 2A (Teste da Garganta — NÃO vibra!):</strong> Coloque dois dedos na garganta e fale o último som antes do -ed: <strong>p, k, f, s, sh, ch</strong> (só sai sopro de ar, a garganta não treme!). Então o -ed vira um <strong>/t/</strong> seco sem sílaba extra: <em>worked</em> = "uôrkt", <em>asked</em> = "áskt", <em>booked</em> = "búkt"!'
              },
              {
                tag: 'STEP 2B · THROAT TEST: VIBRATES! (Voice / Buzz)',
                result: '/d/ (dog — NO extra syllable!)',
                tone: 'blue',
                ruleEn: 'Touch your throat on **ALL vowels** and voiced consonants (**b, g, l, m, n, r, v, z**). Feel the **VIBRATION**? Then **-ed = /d/**! Again, NEVER pronounce the "e"!',
                examples: [
                  { text: 'call → **called** (/kɔːld/)', audio: 'called' },
                  { text: 'arrive → **arrived** (/əˈraɪvd/)', audio: 'arrived' },
                  { text: 'live → **lived** (/lɪvd/)', audio: 'lived' },
                  { text: 'stay → **stayed** (/steɪd/)', audio: 'stayed' },
                  { text: 'play → **played** (/pleɪd/)', audio: 'played' },
                  { text: 'phone → **phoned** (/fəʊnd/)', audio: 'phoned' },
                  { text: 'happen → **happened** (/ˈhæpənd/)', audio: 'happened' },
                  { text: 'rain → **rained** (/reɪnd/)', audio: 'rained' }
                ],
                pt: '<strong>Passo 2B (Teste da Garganta — VIBRA!):</strong> Se o verbo termina em vogal (play, stay) ou consoante que faz a garganta tremer (<strong>l, m, n, r, v, g, b, z</strong>), o -ed vira um <strong>/d/</strong> suave sem sílaba extra: <em>called</em> = "cóld", <em>lived</em> = "lívd", <em>arrived</em> = "arráivd"!'
              }
            ]
          },
          {
            heading: '2. Quick Memory Trick + Exam Irregular Sound Pairs (File Test 2A Ex. 7)',
            type: 'table',
            headers: ['Sound', 'Exam Reference Word', 'Matching Past Form (File Test 2A)'],
            rows: [
              ['/ɪd/ (extra syllable)', 'rented', '**started** (both end in -ted!)'],
              ['/t/ (tie)', 'tie', '**asked** (k = no vibration → /t/)'],
              ['/d/ (dog)', 'dog', '**called** (l = vibration → /d/)'],
              ['/ɔː/ (horse)', 'saw', '**bought** (same /ɔː/ vowel!)'],
              ['/e/ (egg)', 'said', '**read** (past of read sounds like "RED"!)'],
              ['/ʊ/ (bull)', 'could', '**understood** (same short /ʊ/ sound!)']
            ],
            notePt: 'Dica para a Prova 2A (Ex. 7): o passado de <strong>read</strong> escreve igual mas se pronuncia <strong>"RED"</strong> (igual a <em>said</em>)! E <strong>could</strong> combina com <strong>understood</strong>!'
          },
          {
            heading: '3. Unit 2 Word Stress (Click to listen!)',
            type: 'stressList',
            words: [
              { syllables: ['com', 'for', 'ta', 'ble'], stress: 0 },
              { syllables: ['in', 'vite'], stress: 1 },
              { syllables: ['a', 'part', 'ment'], stress: 1 },
              { syllables: ['birth', 'day'], stress: 0 },
              { syllables: ['a', 'broad'], stress: 1 },
              { syllables: ['i', 'ma', 'gine'], stress: 1 },
              { syllables: ['mu', 'si', 'cian'], stress: 1 },
              { syllables: ['in', 'ter', 'view'], stress: 0 }
            ]
          }
        ]
      },

      // ==================== MODULE 2: IN / ON / AT VISUAL PYRAMID ====================
      {
        id: 'u2_in_on_at',
        badge: '2B · in / on / at',
        title: 'IN, ON, AT Made Easy — The Zoom Pyramid (Time & Place)',
        titlePt: 'IN, ON e AT Sem Confusão: A Pirâmide do Zoom (Tempo e Lugar)',
        subtitle: 'Think of zooming in on a map or calendar: BIG (IN) → MEDIUM (ON) → EXACT POINT (AT)',
        subtitlePt: 'Pense em dar zoom no mapa ou no calendário: GRANDE (IN) → MÉDIO (ON) → PONTO EXATO (AT)',
        introEn: 'Stop memorising random lists! IN, ON, and AT follow ONE simple visual idea: IN is big/inside, ON is medium/surface, and AT is one exact point in time or space.',
        introPt: 'Pare de tentar decorar listas soltas! IN, ON e AT seguem UMA ideia visual bem fácil: <strong>IN</strong> = grande / dentro de uma caixa; <strong>ON</strong> = médio / em cima de uma superfície / dias; <strong>AT</strong> = um pontinho exato no mapa ou no relógio!',
        sections: [
          {
            heading: '1. The Zoom Pyramid (Big → Medium → Exact Point)',
            type: 'pyramid',
            levels: [
              {
                word: 'IN',
                scope: 'BIG / INSIDE (Zoomed Out — Wide Box)',
                cols: [
                  {
                    label: 'TIME (Long periods)',
                    text: '• **Years:** in 2026, in 1972<br>• **Seasons:** in winter, in autumn<br>• **Months:** in May, in February<br>• **Parts of the day:** in the morning, in the afternoon, in the evening'
                  },
                  {
                    label: 'PLACE (Inside a space / big area)',
                    text: '• **Countries & Cities:** in Ireland, in Rome, in Paris<br>• **Rooms & Buildings:** in the kitchen, in a shop, in a museum<br>• **Closed spaces & Car:** in a park, in a garden, **in a car / taxi**'
                  }
                ]
              },
              {
                word: 'ON',
                scope: 'MEDIUM / SURFACE (1 Day or Touching Top)',
                cols: [
                  {
                    label: 'TIME (Specific Days & Dates)',
                    text: '• **Days of the week:** on Monday, on Sundays<br>• **Exact dates:** on 7th May, on 1st March<br>• **Special days:** on my birthday, on New Year’s Day<br>• **Day + part of day:** on Friday night, on Monday morning'
                  },
                  {
                    label: 'PLACE (Flat surface + Public Transport)',
                    text: '• **Surfaces:** on the floor, on the table, on a shelf, **on the balcony**, on the wall, on the roof<br>• **Transport (you can stand/walk or sit on top):** **on the bus, on the train, on the plane, on a ship, on a bike**'
                  }
                ]
              },
              {
                word: 'AT',
                scope: 'EXACT POINT (Zoomed In — 1 Pin on Map/Clock)',
                cols: [
                  {
                    label: 'TIME (Exact clock time + 3 Exceptions)',
                    text: '• **Clock times:** at 6 o’clock, at 7.30, at midnight<br>• **3 Must-Know Exceptions:** **at night**, **at the weekend**, **at Christmas / Easter** (festival periods)'
                  },
                  {
                    label: 'PLACE (Exact point / address / activity)',
                    text: '• **Transport points:** **at the bus stop**, **at the airport**, **at the station**<br>• **Daily places (NO "the"):** **at home, at work, at school, at university**'
                  }
                ]
              }
            ],
            notePt: 'Resumo de ouro para guardar na mente: <strong>IN</strong> = dentro / mês / ano / cidade; <strong>ON</strong> = em cima / dia da semana / data / ônibus-trem-avião; <strong>AT</strong> = hora exata / ponto exato (ponto de ônibus, aeroporto) / <em>at night</em> / <em>at the weekend</em>!'
          },
          {
            heading: '2. The 5 Exam Traps (Teachers LOVE Testing These!)',
            type: 'callout',
            tone: 'coral',
            titleEn: 'Watch out for these 5 tricky pairs on Unit 2 tests:',
            bodyEn: '1. <strong>IN a car / taxi</strong> (small, you sit inside) vs <strong>ON a bus / train / plane / bike</strong> (you can walk inside or sit on top!).<br>2. <strong>IN the morning / afternoon / evening</strong> vs <strong>AT night</strong>! (Exception: if you add a day, the day wins → <strong>ON Friday night</strong> / <strong>ON Monday morning</strong>!).<br>3. <strong>ON the balcony</strong> (a balcony is an open surface, just like the floor or roof!).<br>4. <strong>ARRIVE IN</strong> a city/country (<em>arrive in Paris / Ireland</em>) vs <strong>ARRIVE AT</strong> a specific place (<em>arrive at the airport / the bus stop / the hotel</em>). NEVER "arrive to"!<br>5. <strong>AT the weekend</strong> (British/Irish English — exact File Test 2A answer!).',
            titlePt: 'As 5 pegadinhas nº 1 da prova da Unidade 2:',
            bodyPt: '1. <strong>in a car</strong> (carro pequeno) vs <strong>on the train / bus / plane</strong>.<br>2. <strong>in the morning</strong> vs <strong>at night</strong> (mas com dia da semana vira <strong>on Friday night</strong>!).<br>3. <strong>on the balcony</strong> (sacada é superfície!).<br>4. <strong>arrive in</strong> cidade/país vs <strong>arrive at</strong> aeroporto/ponto de ônibus (NUNCA "arrive to"!).<br>5. <strong>at the weekend</strong> (padrão britânico/irlandês do livro!).'
          }
        ]
      },

      // ==================== MODULE 3: CONNECTORS & TIME SEQUENCERS ====================
      {
        id: 'u2_connectors',
        badge: '2C · Connectors',
        title: 'Connectors & Time Sequencers: Because, So, But, Although',
        titlePt: 'Frases de Conexão: Quando Usar Because, So, But, Although e Sequência',
        subtitle: 'Crystal-clear guide to Cause vs Result, Contrast (But vs Although), and telling stories in order',
        subtitlePt: 'Explicação bem clara de Motivo vs Resultado, Contraste e como ligar uma história em ordem!',
        introEn: 'Connectors are bridges between two ideas! To choose the right bridge every time, just ask ONE question: "Is this a REASON/RESULT, or a SURPRISE/CONTRAST?"',
        introPt: 'Conectores são pontes que ligam duas frases! Para nunca errar qual ponte usar, faça só 1 pergunta: "A segunda frase explica um <strong>MOTIVO/RESULTADO</strong>, ou mostra uma <strong>SURPRESA/OPOSIÇÃO</strong>?"',
        sections: [
          {
            heading: '1. Decision Guide: Which Connector Do I Choose?',
            type: 'decisionTree',
            branches: [
              {
                tag: 'REASON (WHY?) → EXPLAINS THE CAUSE',
                result: 'because (porque)',
                tone: 'blue',
                ruleEn: 'Use **because** right BEFORE the **reason** (the "why"). Ask yourself: *Why?* → The answer starts with **because**!',
                examples: [
                  { text: 'Amal doesn’t eat meat **because** he’s a vegetarian.' },
                  { text: 'They’re learning Spanish **because** they want to visit Argentina.' },
                  { text: 'I woke up in the night **because** there was a noise.' }
                ],
                pt: '<strong>BECAUSE</strong> = "porque" (vem logo ANTES do motivo!). Teste mental: "Por que Amal não come carne? <em>Because</em> ele é vegetariano."'
              },
              {
                tag: 'RESULT (WHAT HAPPENED NEXT?) → CONSEQUENCE',
                result: 'so (então / por isso)',
                tone: 'green',
                ruleEn: 'Use **so** right BEFORE the **result / action** that happened because of the first part! (Usually with a comma before *so*.)',
                examples: [
                  { text: 'It was a nice day, **so** we went to the beach.' },
                  { text: 'Tomas doesn’t like his job, **so** he’s looking for another one.' },
                  { text: 'There was nothing on TV, **so** I went to bed.' }
                ],
                pt: '<strong>SO</strong> = "então / por isso" (vem logo ANTES do resultado/consequência!). Olha a diferença: "Estava um dia bonito, <em>so</em> (então) fomos à praia."'
              },
              {
                tag: 'CONTRAST / SURPRISE (IN THE MIDDLE)',
                result: 'but (mas)',
                tone: 'amber',
                ruleEn: 'Use **but** in the **middle** of the sentence to join two opposite or surprising ideas. **Never** put *but* at the start of a two-part sentence like *although*.',
                examples: [
                  { text: 'I invited Ian to the party, **but** he didn’t want to come.' },
                  { text: 'I called him, **but** his mobile was turned off.' },
                  { text: 'She wanted to be a doctor, **but** she failed her exams.' }
                ],
                pt: '<strong>BUT</strong> = "mas" (sempre fica no MEIO entre as duas ideias opostas!).'
              },
              {
                tag: 'CONTRAST / SURPRISE (START OR MIDDLE)',
                result: 'although (embora / apesar de)',
                tone: 'red',
                ruleEn: 'Use **although** at the **BEGINNING** (with a comma in the middle) OR in the middle to show a surprising contrast. **GOLDEN RULE:** NEVER use *although* AND *but* in the same sentence!',
                examples: [
                  { text: '**Although** the restaurant was expensive, the food was awful.' },
                  { text: '**Although** it was very cold, she wasn’t wearing a coat.' },
                  { text: 'She couldn’t sleep, **although** she was very tired.' }
                ],
                pt: '<strong>ALTHOUGH</strong> = "embora / apesar de". Quando o espaço da prova está no <strong>COMEÇO</strong> da frase ("_____ it was late, we weren’t tired"), a resposta é SEMPRE <strong>Although</strong>! E nunca coloque <em>although</em> e <em>but</em> juntos na mesma frase!'
              }
            ]
          },
          {
            heading: '2. Same Idea, Two Ways! (See How Easy It Is)',
            type: 'table',
            headers: ['Idea Pair', 'Version A', 'Version B (Flipped!)'],
            rows: [
              ['Rain + Umbrella', 'I took my umbrella **because** it was raining.', 'It was raining, **so** I took my umbrella.'],
              ['Hurry + Fast', 'She was driving fast **because** she was in a hurry.', 'She was in a hurry, **so** she was driving fast.'],
              ['Expensive + Awful', 'The restaurant was expensive, **but** the food was awful.', '**Although** the restaurant was expensive, the food was awful.'],
              ['Tired + Couldn’t sleep', 'She was very tired, **but** she couldn’t sleep.', '**Although** she was very tired, she couldn’t sleep.']
            ],
            notePt: 'Olha que claro fica quando você compara lado a lado! <strong>because ↔ so</strong> são opostos de direção (Motivo vs Resultado); <strong>but ↔ although</strong> mostram o mesmo contraste, só mudam de lugar!'
          },
          {
            heading: '3. Time Sequencers — Telling a Story in Order (Grammar Bank 2C)',
            type: 'vocabGrid',
            items: [
              { word: 'One evening...', en: 'Starts a story in the past.', exEn: '**One evening** in October, Hannah was at work.', pt: 'Certa noite...' },
              { word: 'Then / After that', en: 'Shows the next action. NEVER say just "After," alone!', exEn: 'I got dressed. **After that**, I made coffee.', pt: 'Então / Depois disso (NUNCA só "After,"!)' },
              { word: 'The next day', en: 'Jumps forward to the following day.', exEn: '**The next day**, Jamie phoned Hannah.', pt: 'No dia seguinte' },
              { word: 'Two minutes later', en: 'Shows how much time passed.', exEn: '**Two minutes later**, my phone rang.', pt: 'Dois minutos depois' },
              { word: 'When', en: 'Links two actions happening at the same moment.', exEn: '**When** I left the club, he was waiting.', pt: 'Quando' },
              { word: 'Suddenly', en: 'Something unexpected happens fast!', exEn: '**Suddenly**, a man ran across the road!', pt: 'De repente' }
            ]
          }
        ]
      },

      // ==================== MODULE 4: 2A PAST SIMPLE ====================
      {
        id: 'u2_past_simple',
        badge: 'Lesson 2A',
        title: 'Past Simple: Regular, Irregular & Questions (With & Without DID!)',
        titlePt: 'Passado Simples: Regulares, Irregulares e Perguntas (Com e Sem DID!)',
        subtitle: 'Finished past actions + spelling rules + the "What happened? / Who found them?" exam secret!',
        subtitlePt: 'Ações terminadas no passado + ortografia + o segredo de "What happened?" e "Who found them?"',
        introEn: 'Use the Past Simple for finished actions in the past (yesterday, last night, last year, in 2019). The verb form is the SAME for every person (I/you/he/she/we/they)!',
        introPt: 'Use o Past Simple para ações que aconteceram e terminaram no passado (yesterday, last night, last year). A melhor parte: o verbo no passado é IGUAL para todas as pessoas!',
        sections: [
          {
            heading: '1. Positive, Negative & Questions (Remember the Backpack Rule!)',
            type: 'table',
            headers: ['Form', 'Regular (stay)', 'Irregular (go / buy)'],
            rows: [
              ['Positive (+)', 'We **stayed** at a hotel.', 'They **bought** a new house. / We **went** to Italy.'],
              ['Negative (−)', 'He **didn’t stay** with friends.', 'Silvana **didn’t come** to the theatre. (Base verb!)'],
              ['Question (?)', 'Where **did** you **stay**?', 'When **did** she **pass** her driving test? (Base verb!)'],
              ['With BE (no did!)', 'It **was** sunny. / They **were** nice.', 'It **wasn’t** cold. / **Were** they at home?'],
              ['With COULD (no did!)', 'We **could** see the sea.', 'I **couldn’t** find my phone. (NEVER "didn’t can"!)']
            ],
            notePt: 'Lembre da Regra da Mochila: quando você usa <strong>did</strong> ou <strong>didn’t</strong>, ele já carrega o passado! Então o verbo principal fica normal (<em>didn’t come</em>, <em>did she pass</em>). E com <em>was/were</em> e <em>could</em> nunca usamos did!'
          },
          {
            heading: '2. EXAM SECRET (File Test 2A Ex. 2): Why NO "did" in "What happened?" & "Who found them?"',
            type: 'callout',
            tone: 'amber',
            titleEn: 'When WHO or WHAT is the SUBJECT (no other person in the question), use the PAST verb directly!',
            bodyEn: 'Look at Lucy & Jean’s dialogue on File Test 2A:<br>• <strong>Who did you go with?</strong> (There is a person "you" → use <em>did + go</em>!)<br>• <strong>What happened?</strong> (No person after What → use past verb <strong>happened</strong> directly — ❌ NOT <em>What did happen?</em>)<br>• <strong>Who found them?</strong> (No person after Who → use past verb <strong>found</strong> directly — ❌ NOT <em>Who did find them?</em>)',
            titlePt: 'Segredo de ouro da Prova 2A (Diálogo da Lucy e Jean!):',
            bodyPt: 'Olhe se existe uma PESSOA (you, she, they) depois de Who/What:<br>• Tem pessoa? Usa <strong>did</strong>: <em>Where <strong>did you</strong> stay? / What <strong>did she</strong> do?</em><br>• NÃO tem pessoa depois de Who/What? Usa o verbo direto no passado: <strong>What happened?</strong> e <strong>Who found them?</strong>'
          },
          {
            heading: '3. Essential Unit 2 Irregular Verbs (Study & Memorize!)',
            type: 'table',
            headers: ['Base', 'Past Simple', 'Base', 'Past Simple'],
            rows: [
              ['be', '**was / were**', 'have', '**had**'],
              ['break', '**broke**', 'know', '**knew**'],
              ['buy', '**bought**', 'leave', '**left**'],
              ['can', '**could**', 'lose', '**lost**'],
              ['come', '**came**', 'meet', '**met**'],
              ['cost', '**cost**', 'read', '**read** (/red/)'],
              ['do', '**did**', 'ring', '**rang**'],
              ['drive', '**drove**', 'run', '**ran**'],
              ['feel', '**felt**', 'say', '**said**'],
              ['find', '**found**', 'see', '**saw**'],
              ['get', '**got**', 'sit', '**sat**'],
              ['give', '**gave**', 'sleep', '**slept**'],
              ['go', '**went**', 'spend', '**spent**'],
              ['take', '**took**', 'think', '**thought**']
            ],
            notePt: 'Dica de ortografia dos regulares: normal = +ed (<em>worked</em>); termina em -e = +d (<em>liked</em>); consoante + y = -ied (<em>studied</em>); CVC curtinho dobra a consoante (<em>stopped, planned</em>)!'
          }
        ]
      },

      // ==================== MODULE 5: 2B PAST CONTINUOUS VS PAST SIMPLE ====================
      {
        id: 'u2_past_cont',
        badge: 'Lesson 2B',
        title: 'Past Continuous vs Past Simple (Background Movie vs Interruption)',
        titlePt: 'Passado Contínuo vs Passado Simples (Filme de Fundo vs Interrupção)',
        subtitle: 'Easy visual way to know when to use "was/were + -ing" vs Past Simple!',
        subtitlePt: 'O jeito visual mais fácil de saber quando usar "was/were + -ing" e quando usar Past Simple!',
        introEn: 'Imagine a movie scene! The Past Continuous (was/were + -ing) is the LONG background movie already playing. The Past Simple is the SHORT event that suddenly happens and interrupts it!',
        introPt: 'Imagine uma cena de filme! O <strong>Past Continuous (was/were + -ing)</strong> é o "filme de fundo" que JÁ ESTAVA rodando. O <strong>Past Simple</strong> é a ação CURTA que chega de repente e corta a cena!',
        sections: [
          {
            heading: '1. When Do I Use Which Tense? (Clear Visual Rule)',
            type: 'decisionTree',
            branches: [
              {
                tag: 'LONG BACKGROUND ACTION / SPECIFIC TIME IN THE PAST',
                result: 'Past Continuous (was / were + -ing)',
                tone: 'blue',
                ruleEn: 'Use **I / He / She / It + was + -ing** and **You / We / They + were + -ing** for:<br>1) What was happening at an **exact past clock time** (*at 6 o’clock last night*).<br>2) The **long action in progress** when something else happened.',
                examples: [
                  { text: 'What **were you doing** at six o’clock last night?' },
                  { text: 'It **wasn’t snowing** when I went to bed.' },
                  { text: 'I **wasn’t studying** when you rang.' },
                  { text: '**Was** Davide **wearing** his suit when you saw him?' }
                ],
                pt: 'Use <strong>was/were + -ing</strong> quando a frase dá uma <strong>hora exata do passado</strong> ("às 6h ontem à noite") ou mostra o que <strong>estava acontecendo</strong> no momento em que outra coisa aconteceu!'
              },
              {
                tag: 'SHORT FINISHED ACTION / INTERRUPTION',
                result: 'Past Simple (-ed / irregular)',
                tone: 'amber',
                ruleEn: 'Use **Past Simple** for completed single actions (*last week, yesterday, last year*) and for the **short action that interrupted** the background scene.',
                examples: [
                  { text: 'Last year they **bought** a new house.' },
                  { text: 'We **saw** Rachel at the restaurant yesterday.' },
                  { text: 'I **broke** my arm when I was playing football.' },
                  { text: 'When you **called** me, I was talking to my boss.' }
                ],
                pt: 'Use <strong>Past Simple</strong> para ações terminadas ("ontem", "ano passado") e para a ação CURTA que interrompeu (ex: "quebrei o braço", "você ligou", "o celular tocou")!'
              }
            ]
          },
          {
            heading: '2. Classic Exam Sentences Side-by-Side (Grammar Bank 2B & File Test 2A)',
            type: 'table',
            headers: ['Background (Past Continuous)', 'Connector', 'Short Action (Past Simple)'],
            rows: [
              ['We **were walking** in the gardens', 'when', 'he **took** a photo of us.'],
              ['I **was having** lunch', 'when', 'my sister **arrived**.'],
              ['It **was snowing**', 'when', 'we **left** the pub.'],
              ['I **wasn’t watching** TV', 'when', 'you **rang**.'],
              ['**Was** Davide **wearing** his suit', 'when', 'you **saw** him?']
            ],
            notePt: 'Truque de ouro: pergunte "Qual ação dura mais tempo?" (caminhar, almoçar, nevar, assistir TV, usar terno = <strong>was/were + -ing</strong>) e "Qual ação acontece num segundo?" (tirar foto, chegar, sair, tocar telefone, ver = <strong>Past Simple</strong>)!'
          }
        ]
      },

      // ==================== MODULE 6: HOLIDAYS & STORY VERB PHRASES ====================
      {
        id: 'u2_holidays',
        badge: '2A & 2C · Vocab',
        title: 'Holidays Vocabulary & Story Verb Phrases (With Audio!)',
        titlePt: 'Vocabulário de Férias (2A) e Frases Verbais de Histórias (2C)',
        subtitle: 'All Vocabulary Bank Holidays phrases (p. 152) + exact File Test 2A verb phrases',
        subtitlePt: 'Todas as expressões de férias do livro + verbos exatos que caem na Prova 2A!',
        introEn: 'Tap "Listen" on every card to master the exact verb collocations tested in Unit 2 (book flights, go abroad, spend time, buy souvenirs, run across the road, be in a hurry)!',
        introPt: 'Ouça e memorize as combinações exatas de palavras que caem na Prova 2A (como "book flights", "go abroad", "spend time", "be in a hurry" e "wait for a friend")!',
        sections: [
          {
            heading: '1. Holiday Verb Phrases (Student’s Book p. 152 & File Test 2A Ex. 5)',
            type: 'vocabGrid',
            items: [
              { word: 'go abroad', en: 'Travel to another country (you need a passport!).', exEn: 'You need a passport to **go abroad**.', pt: 'ir para o exterior' },
              { word: 'go away', en: 'Leave home for a short trip (e.g. a few days).', exEn: 'We **went away** for Christmas.', pt: 'viajar / passar uns dias fora' },
              { word: 'go sightseeing', en: 'Visit famous tourist places in a city.', exEn: 'We **went sightseeing** in Rome.', pt: 'fazer passeio turístico' },
              { word: 'book flights / a hotel', en: 'Reserve flights or hotel rooms online.', exEn: 'They **booked** their flights online.', pt: 'reservar voos / hotel' },
              { word: 'rent vs hire', en: 'Rent = flat/apartment (longer) · Hire = bike/skis (short) · Car = both!', exEn: 'We **rented** an apartment and **hired** bikes.', pt: 'alugar (rent = imóvel/longo · hire = bike/curto)' },
              { word: 'spend time / money', en: 'Pass time at a place, or use money.', exEn: 'I **spend** most of my time at the beach.', pt: 'passar tempo / gastar dinheiro' },
              { word: 'buy souvenirs', en: 'Buy small gifts to remember a trip.', exEn: 'Did you **buy** any **souvenirs**?', pt: 'comprar lembrancinhas' },
              { word: 'take photos / sunbathe', en: 'Use a camera / lie in the sun.', exEn: 'We **took photos** and **sunbathed**.', pt: 'tirar fotos / tomar sol' },
              { word: 'stay in a hotel', en: 'Sleep at a hotel / campsite / with friends.', exEn: 'Where did you **stay** in Italy?', pt: 'ficar hospedado em...' },
              { word: 'have a good time', en: 'Enjoy yourself very much.', exEn: 'We **had a great time**!', pt: 'se divertir / aproveitar muito' }
            ]
          },
          {
            heading: '2. Story Verb Phrases (Lesson 2C & File Test 2A Ex. 4)',
            type: 'vocabGrid',
            items: [
              { word: 'run across the road', en: 'Cross a street very quickly on foot.', exEn: 'Suddenly, a man **ran across the road**.', pt: 'atravessar a rua correndo' },
              { word: 'drive along the road', en: 'Go forward down a street by car.', exEn: 'She was **driving along the road**.', pt: 'dirigir pela rua/estrada' },
              { word: 'be in a hurry', en: 'Need to go fast because you are late.', exEn: 'She was driving fast because she was **in a hurry**.', pt: 'estar com pressa' },
              { word: 'wait for a friend', en: 'Stay until your friend arrives.', exEn: 'He was **waiting for** her at the door.', pt: 'esperar por um amigo' },
              { word: 'invite somebody to dinner', en: 'Ask someone to have dinner with you.', exEn: 'Jamie **invited** Hannah **to dinner**.', pt: 'convidar alguém para jantar' },
              { word: 'take somebody to a restaurant', en: 'Go with someone (and pay/guide them).', exEn: 'He **took** her **to** a French restaurant.', pt: 'levar alguém a um restaurante' },
              { word: 'play a song', en: 'Start music on speakers/instrument.', exEn: 'The DJ **played** a **song** for her.', pt: 'tocar uma música' },
              { word: 'give somebody your number', en: 'Share your phone number.', exEn: 'She **gave** him her phone number.', pt: 'dar seu número para alguém' }
            ]
          },
          {
            heading: '3. Holiday Adjectives (Positive vs Negative — SB p. 152)',
            type: 'table',
            headers: ['Topic', 'Positive (+)', 'Negative (−)'],
            rows: [
              ['Weather', '**warm, sunny, lovely**', '**windy, foggy, cloudy, freezing**'],
              ['Hotel', '**comfortable, luxurious, clean**', '**basic, dirty, uncomfortable**'],
              ['Town / Park', '**beautiful, lovely, peaceful**', '**noisy, crowded**'],
              ['People', '**friendly, helpful**', '**unfriendly, unhelpful**'],
              ['Food / General', '**delicious, great, wonderful, fantastic**', '**awful, horrible, terrible**']
            ],
            notePt: 'Na Prova 2A (Ex. 5): comida é <strong>delicious</strong> (não "comfortable" nem "crowded"!); tempo agradável todo dia é <strong>sunny</strong>!'
          }
        ]
      }
    ]
  },

  // ==================== 145 UNIT 2 QUESTIONS (FILE TEST 2A + FOCUS PACK + SB/BOOKLET) ====================
  questions: [
    // =========================================================================
    // OFFICIAL FILE TEST 2A (50 POINTS — EXACT FROM USER'S PDF!)
    // =========================================================================

    // ---------- FILE TEST 2A: GRAMMAR EX 1 (Past Simple vs Past Continuous — 8 pts) ----------
    {
      id: 'u2_2a_g1', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: '2A', type: 'mcq',
      prompt: 'It _____ when I went to bed. (not snow)',
      options: ['wasn’t snowing', 'didn’t snow', 'weren’t snowing', 'isn’t snowing'],
      answer: 'wasn’t snowing',
      explainEn: 'Background weather action in progress when I went to bed → Past Continuous: <strong>wasn’t snowing</strong>.',
      explainPt: 'Ação de fundo (clima) quando fui dormir → Past Continuous: <strong>wasn’t snowing</strong>.'
    },
    {
      id: 'u2_2a_g2', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: '2A', type: 'mcq',
      prompt: 'When _____ she _____ her driving test? (pass)',
      options: ['did ... pass', 'was ... passing', 'did ... passed', 'does ... pass'],
      answer: 'did ... pass',
      explainEn: 'Completed past event → Past Simple question: <strong>did</strong> + she + base verb <strong>pass</strong>!',
      explainPt: 'Evento terminado no passado → pergunta no Past Simple: <strong>did she pass</strong> (verbo normal após did!).'
    },
    {
      id: 'u2_2a_g3', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: '2A', type: 'mcq',
      prompt: 'Silvana _____ to the theatre with us last night. (not come)',
      options: ['didn’t come', 'wasn’t coming', 'didn’t came', 'doesn’t come'],
      answer: 'didn’t come',
      explainEn: 'Finished event "last night" → Past Simple negative: <strong>didn’t come</strong> (base verb after <em>didn’t</em>!).',
      explainPt: 'Ação terminada ("last night") → <strong>didn’t come</strong> (nunca "didn’t came"!).'
    },
    {
      id: 'u2_2a_g4', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: '2A', type: 'mcq',
      prompt: 'What _____ you _____ at six o’clock last night? (do)',
      options: ['were ... doing', 'did ... do', 'was ... doing', 'are ... doing'],
      answer: 'were ... doing',
      explainEn: 'Action in progress at an exact past clock time ("at six o’clock last night") → Past Continuous: <strong>were you doing</strong>!',
      explainPt: 'Hora exata no passado ("at six o’clock last night") → Past Continuous: <strong>were you doing</strong>!'
    },
    {
      id: 'u2_2a_g5', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: '2A', type: 'mcq',
      prompt: 'I _____ when you rang. (not study)',
      options: ['wasn’t studying', 'didn’t study', 'weren’t studying', 'am not studying'],
      answer: 'wasn’t studying',
      explainEn: 'Long background action interrupted by "when you rang" → Past Continuous: <strong>wasn’t studying</strong>.',
      explainPt: 'Ação longa interrompida por "when you rang" → Past Continuous: <strong>wasn’t studying</strong>.'
    },
    {
      id: 'u2_2a_g6', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: '2A', type: 'mcq',
      prompt: 'Last year they _____ a new house. (buy)',
      options: ['bought', 'were buying', 'buyed', 'buy'],
      answer: 'bought',
      explainEn: 'Finished past event ("Last year") + irregular past of <em>buy</em> → <strong>bought</strong>!',
      explainPt: 'Passado irregular de <em>buy</em> = <strong>bought</strong>!'
    },
    {
      id: 'u2_2a_g7', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: '2A', type: 'mcq',
      prompt: 'We _____ Rachel at the restaurant yesterday. (see)',
      options: ['saw', 'were seeing', 'seed', 'seen'],
      answer: 'saw',
      explainEn: 'Finished action "yesterday" + irregular past of <em>see</em> → <strong>saw</strong>.',
      explainPt: 'Passado irregular de <em>see</em> = <strong>saw</strong>.'
    },
    {
      id: 'u2_2a_g8', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: '2A', type: 'mcq',
      prompt: '_____ Davide _____ his suit when you saw him? (wear)',
      options: ['Was ... wearing', 'Did ... wear', 'Were ... wearing', 'Is ... wearing'],
      answer: 'Was ... wearing',
      explainEn: 'Clothes already on at the moment you saw him → Past Continuous: <strong>Was Davide wearing</strong>!',
      explainPt: 'Roupa que ele já estava vestindo no momento em que você o viu → <strong>Was Davide wearing</strong>!'
    },

    // ---------- FILE TEST 2A: GRAMMAR EX 2 (Lucy & Jean Dialogue — 6 pts) ----------
    {
      id: 'u2_2a_d1', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: '2A', type: 'mcq',
      prompt: 'Lucy: “Did you enjoy your trip to Italy? Where _____?” (you stay)',
      options: ['did you stay', 'did you stayed', 'were you stay', 'stayed you'],
      answer: 'did you stay',
      explainEn: 'Past Simple question (QUASI): <strong>Where did you stay?</strong>',
      explainPt: 'Pergunta no passado com pessoa (you): <strong>Where did you stay?</strong>'
    },
    {
      id: 'u2_2a_d2', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: '2A', type: 'mcq',
      prompt: 'Lucy: “Who _____ with?” (you go)',
      options: ['did you go', 'did you went', 'went you', 'were you go'],
      answer: 'did you go',
      explainEn: 'Subject is "you" → use <strong>did you go</strong> (base verb after <em>did</em>!).',
      explainPt: 'Como existe "you", use <strong>did you go</strong> (nunca "did you went"!).'
    },
    {
      id: 'u2_2a_d3', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: '2A', type: 'mcq',
      prompt: 'Jean: “We had a few problems.”  Lucy: “What _____?” (happen)',
      options: ['happened', 'did happen', 'was happen', 'did happened'],
      answer: 'happened',
      explainEn: 'Subject question! There is NO person after <em>What</em>, so use the Past Simple directly: <strong>What happened?</strong>',
      explainPt: 'Pegadinha da prova! Não tem pessoa depois de "What", então usa direto no passado SEM did: <strong>What happened?</strong>'
    },
    {
      id: 'u2_2a_d4', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: '2A', type: 'mcq',
      prompt: 'Jean: “Mel lost her passport and purse.”  Lucy: “Really? What _____?” (she do)',
      options: ['did she do', 'did she did', 'she did', 'was she do'],
      answer: 'did she do',
      explainEn: 'Subject is "she" → auxiliary <strong>did</strong> + she + base verb <strong>do</strong>!',
      explainPt: 'Tem pessoa ("she") → <strong>What did she do?</strong>'
    },
    {
      id: 'u2_2a_d5', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: '2A', type: 'mcq',
      prompt: 'Jean: “We went to the police station.”  Lucy: “What _____?” (they say)',
      options: ['did they say', 'did they said', 'they said', 'were they say'],
      answer: 'did they say',
      explainEn: 'Subject is "they" → <strong>What did they say?</strong> (base form <em>say</em> after <em>did</em>!).',
      explainPt: 'Tem pessoa ("they") → <strong>What did they say?</strong>'
    },
    {
      id: 'u2_2a_d6', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: '2A', type: 'mcq',
      prompt: 'Jean: “Mel’s things were there!”  Lucy: “That was lucky! Who _____ them?” (find)',
      options: ['found', 'did find', 'did found', 'was find'],
      answer: 'found',
      explainEn: 'Subject question! <em>Who</em> is the subject (no other person), so use irregular past directly: <strong>Who found them?</strong>',
      explainPt: 'Outra pegadinha da prova! Não tem outra pessoa depois de "Who", então vai direto no passado SEM did: <strong>Who found them?</strong>'
    },

    // ---------- FILE TEST 2A: GRAMMAR EX 3 (so, because, but, although — 6 pts) ----------
    {
      id: 'u2_2a_c1', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: '2A', type: 'mcq',
      prompt: 'Amal doesn’t eat meat _____ he’s a vegetarian.',
      options: ['because', 'so', 'but', 'although'],
      answer: 'because',
      explainEn: '“He’s a vegetarian” is the <strong>REASON</strong> why he doesn’t eat meat → <strong>because</strong>!',
      explainPt: 'Explica o <strong>MOTIVO</strong> (por que ele não come carne?) → <strong>because</strong>!'
    },
    {
      id: 'u2_2a_c2', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: '2A', type: 'mcq',
      prompt: '_____ the restaurant was expensive, the food was awful.',
      options: ['Although', 'But', 'So', 'Because'],
      answer: 'Although',
      explainEn: 'Contrast at the <strong>BEGINNING</strong> of the sentence → ALWAYS <strong>Although</strong>!',
      explainPt: 'Contraste/surpresa no <strong>COMEÇO</strong> da frase → SEMPRE <strong>Although</strong> (Embora)!'
    },
    {
      id: 'u2_2a_c3', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: '2A', type: 'mcq',
      prompt: 'Tomas doesn’t like his job, _____ he’s looking for another one.',
      options: ['so', 'because', 'but', 'although'],
      answer: 'so',
      explainEn: '“He’s looking for another one” is the <strong>RESULT</strong> → <strong>so</strong>!',
      explainPt: 'Mostra o <strong>RESULTADO</strong> (então ele está procurando outro) → <strong>so</strong>!'
    },
    {
      id: 'u2_2a_c4', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: '2A', type: 'mcq',
      prompt: 'It was a nice day, _____ we went to the beach.',
      options: ['so', 'because', 'but', 'although'],
      answer: 'so',
      explainEn: 'Nice day → <strong>RESULT</strong>: we went to the beach → <strong>so</strong>!',
      explainPt: 'Dia bonito → <strong>RESULTADO</strong> (então fomos à praia) → <strong>so</strong>!'
    },
    {
      id: 'u2_2a_c5', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: '2A', type: 'mcq',
      prompt: 'They’re learning Spanish _____ they want to visit Argentina.',
      options: ['because', 'so', 'but', 'although'],
      answer: 'because',
      explainEn: 'Why are they learning Spanish? <strong>REASON</strong> → <strong>because</strong>!',
      explainPt: '<strong>MOTIVO</strong> (por que estão aprendendo espanhol?) → <strong>because</strong>!'
    },
    {
      id: 'u2_2a_c6', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: '2A', type: 'mcq',
      prompt: 'I invited Ian to the party, _____ he didn’t want to come.',
      options: ['but', 'so', 'because', 'although'],
      answer: 'but',
      explainEn: 'Contrast in the <strong>MIDDLE</strong> of two ideas (“invited him” vs “didn’t want to come”) → <strong>but</strong>!',
      explainPt: 'Contraste no <strong>MEIO</strong> (convidei, MAS ele não quis vir) → <strong>but</strong>!'
    },

    // ---------- FILE TEST 2A: VOCABULARY EX 4 (Story Verb Phrases — 7 pts) ----------
    {
      id: 'u2_2a_v1', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: '2A', type: 'mcq',
      prompt: 'Choose the correct verb: “_____ across the road”',
      options: ['run', 'meet', 'have', 'give'],
      answer: 'run',
      explainEn: 'Collocation from 2C: <strong>run across the road</strong> (atravessar a rua correndo).',
      explainPt: 'Combinação da 2C: <strong>run across the road</strong>.'
    },
    {
      id: 'u2_2a_v2', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: '2A', type: 'mcq',
      prompt: 'Choose the correct verb: “_____ a good time”',
      options: ['have', 'leave', 'wait', 'play'],
      answer: 'have',
      explainEn: 'Fixed phrase: <strong>have a good time</strong> (se divertir).',
      explainPt: 'Expressão fixa: <strong>have a good time</strong>.'
    },
    {
      id: 'u2_2a_v3', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: '2A', type: 'mcq',
      prompt: 'Choose the correct verb: “_____ somebody to dinner”',
      options: ['invite', 'give', 'drive', 'wait'],
      answer: 'invite',
      explainEn: 'Collocation: <strong>invite somebody to dinner</strong>.',
      explainPt: 'Convidar alguém para jantar = <strong>invite somebody to dinner</strong>.'
    },
    {
      id: 'u2_2a_v4', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: '2A', type: 'mcq',
      prompt: 'Choose the correct verb: “_____ along the road”',
      options: ['drive', 'wait', 'meet', 'invite'],
      answer: 'drive',
      explainEn: 'Collocation from Hannah’s story (2C): <strong>drive along the road</strong>.',
      explainPt: 'Dirigir pela estrada/rua = <strong>drive along the road</strong>.'
    },
    {
      id: 'u2_2a_v5', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: '2A', type: 'mcq',
      prompt: 'Choose the correct verb: “_____ in a hurry”',
      options: ['be', 'run', 'play', 'have'],
      answer: 'be',
      explainEn: 'Fixed phrase: <strong>be in a hurry</strong> (estar com pressa — <em>She was in a hurry</em>).',
      explainPt: 'Estar com pressa = <strong>be in a hurry</strong>!'
    },
    {
      id: 'u2_2a_v6', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: '2A', type: 'mcq',
      prompt: 'Choose the correct verb: “_____ for a friend”',
      options: ['wait', 'run', 'invite', 'give'],
      answer: 'wait',
      explainEn: 'Collocation: <strong>wait for</strong> somebody (esperar por alguém).',
      explainPt: 'Esperar por um amigo = <strong>wait for a friend</strong>.'
    },
    {
      id: 'u2_2a_v7', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: '2A', type: 'mcq',
      prompt: 'Choose the correct verb: “_____ a song”',
      options: ['play', 'take', 'give', 'wait'],
      answer: 'play',
      explainEn: 'The DJ <strong>plays a song</strong>!',
      explainPt: 'Tocar uma música = <strong>play a song</strong>.'
    },

    // ---------- FILE TEST 2A: VOCABULARY EX 5 (Holidays — 7 pts) ----------
    {
      id: 'u2_2a_h1', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: '2A', type: 'mcq',
      prompt: 'You need a passport if you want to go _____.',
      options: ['abroad', 'by plane', 'on holiday', 'for a walk'],
      answer: 'abroad',
      explainEn: '<strong>Go abroad</strong> = travel to a foreign country (needs a passport!).',
      explainPt: '<strong>Go abroad</strong> = viajar para o exterior (precisa de passaporte!).'
    },
    {
      id: 'u2_2a_h2', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: '2A', type: 'mcq',
      prompt: 'The food at the restaurant was _____.',
      options: ['delicious', 'comfortable', 'crowded', 'foggy'],
      answer: 'delicious',
      explainEn: 'Food is <strong>delicious</strong> (beds are <em>comfortable</em>; places are <em>crowded</em>).',
      explainPt: 'Comida deliciosa = <strong>delicious</strong>.'
    },
    {
      id: 'u2_2a_h3', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: '2A', type: 'mcq',
      prompt: 'The weather was lovely. It was _____ every day.',
      options: ['sunny', 'foggy', 'cloudy', 'windy'],
      answer: 'sunny',
      explainEn: 'Lovely weather = <strong>sunny</strong> (foggy and cloudy are negative).',
      explainPt: 'Tempo lindo = <strong>sunny</strong> (ensolarado).'
    },
    {
      id: 'u2_2a_h4', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: '2A', type: 'mcq',
      prompt: 'Julie and Andy _____ their flights online.',
      options: ['booked', 'hired', 'rented', 'spent'],
      answer: 'booked',
      explainEn: 'We <strong>book</strong> flights or a hotel online (we <em>rent</em> a flat / <em>hire</em> a bike).',
      explainPt: 'Reservar voos online = <strong>booked</strong> their flights.'
    },
    {
      id: 'u2_2a_h5', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: '2A', type: 'mcq',
      prompt: 'I _____ most of my time at the beach when I’m on holiday.',
      options: ['spend', 'buy', 'go', 'take'],
      answer: 'spend',
      explainEn: 'Collocation: <strong>spend time</strong> (or <em>spend money</em>).',
      explainPt: 'Passar tempo = <strong>spend time</strong>.'
    },
    {
      id: 'u2_2a_h6', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: '2A', type: 'mcq',
      prompt: 'Did you _____ any souvenirs when you were in Brazil?',
      options: ['buy', 'take', 'have', 'go'],
      answer: 'buy',
      explainEn: 'Collocation: <strong>buy souvenirs</strong> (comprar lembrancinhas).',
      explainPt: 'Comprar lembrancinhas = <strong>buy souvenirs</strong>.'
    },
    {
      id: 'u2_2a_h7', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: '2A', type: 'mcq',
      prompt: 'We went _____ for a few days over Christmas.',
      options: ['away', 'by car', 'out', 'sightseeing'],
      answer: 'away',
      explainEn: '<strong>Go away</strong> = leave home for a short break/trip of a few days.',
      explainPt: '<strong>Go away</strong> = viajar / sair da cidade por uns dias.'
    },

    // ---------- FILE TEST 2A: VOCABULARY EX 6 (at, in, on — 6 pts) ----------
    {
      id: 'u2_2a_p1', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: '2A', type: 'mcq',
      prompt: 'What did you do _____ the weekend?',
      options: ['at', 'in', 'on', 'to'],
      answer: 'at',
      explainEn: 'British/Irish English rule from Unit 2B: always <strong>at the weekend</strong>!',
      explainPt: 'Regra do livro (inglês britânico/irlandês): <strong>at the weekend</strong>!'
    },
    {
      id: 'u2_2a_p2', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: '2A', type: 'mcq',
      prompt: 'There was nowhere to sit _____ the train.',
      options: ['on', 'in', 'at', 'to'],
      answer: 'on',
      explainEn: 'Public transport (bus, train, plane, ship) uses <strong>on</strong> → <strong>on the train</strong>!',
      explainPt: 'Transporte público (ônibus, trem, avião) usa sempre <strong>on</strong> → <strong>on the train</strong>!'
    },
    {
      id: 'u2_2a_p3', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: '2A', type: 'mcq',
      prompt: 'They played basketball _____ the morning.',
      options: ['in', 'on', 'at', 'to'],
      answer: 'in',
      explainEn: 'Parts of the day take <strong>in</strong>: <strong>in the morning / afternoon / evening</strong> (only <em>at night</em> is different!).',
      explainPt: 'Partes do dia usam <strong>in</strong>: <strong>in the morning</strong>!'
    },
    {
      id: 'u2_2a_p4', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: '2A', type: 'mcq',
      prompt: 'Stefano was born _____ Rome.',
      options: ['in', 'at', 'on', 'to'],
      answer: 'in',
      explainEn: 'Big areas (cities & countries) ALWAYS use <strong>in</strong> → <strong>in Rome</strong>.',
      explainPt: 'Cidades e países (base da pirâmide!) usam sempre <strong>in</strong> → <strong>in Rome</strong>.'
    },
    {
      id: 'u2_2a_p5', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: '2A', type: 'mcq',
      prompt: 'They sat _____ the balcony.',
      options: ['on', 'in', 'at', 'by'],
      answer: 'on',
      explainEn: 'A balcony is an open flat surface → always <strong>on the balcony</strong>!',
      explainPt: 'Sacada é uma superfície aberta → sempre <strong>on the balcony</strong>!'
    },
    {
      id: 'u2_2a_p6', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: '2A', type: 'mcq',
      prompt: 'We arrived _____ the bus stop just before the bus left.',
      options: ['at', 'in', 'on', 'to'],
      answer: 'at',
      explainEn: 'Exact point on the map (bus stop, airport, station) → <strong>arrive at the bus stop</strong>! (NEVER "arrive to"!)',
      explainPt: 'Ponto exato no mapa (ponto de ônibus, aeroporto, estação) → <strong>at the bus stop</strong>!'
    },

    // ---------- FILE TEST 2A: PRONUNCIATION EX 7 & 8 (10 pts) ----------
    {
      id: 'u2_2a_sn1', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: '2A', type: 'sound',
      prompt: 'File Test 2A: Choose the past verb with the SAME /ɪd/ ending sound as <strong>rent<u>ed</u></strong>:',
      referenceWord: 'rented',
      phoneme: '/ɪd/ (extra syllable)',
      options: ['started', 'asked', 'called', 'read'],
      answer: 'started',
      explainEn: 'Both <strong>rented</strong> and <strong>started</strong> end in T + ed, so both have the extra <strong>/ɪd/</strong> syllable!',
      explainPt: 'Ambas terminam em T antes do -ed → som de sílaba extra <strong>/ɪd/</strong> (ren-ted, star-ted)!'
    },
    {
      id: 'u2_2a_sn2', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: '2A', type: 'sound',
      prompt: 'File Test 2A: Choose the past verb with the SAME /e/ vowel sound as <strong>s<u>ai</u>d</strong>:',
      referenceWord: 'said',
      phoneme: '/e/ (egg)',
      options: ['read', 'bought', 'understood', 'called'],
      answer: 'read',
      explainEn: 'The past tense of <strong>read</strong> is pronounced /red/ (like the colour red) — same /e/ sound as <strong>said</strong>!',
      explainPt: 'O passado de <strong>read</strong> se pronuncia "RED" — mesmo som /e/ de <strong>said</strong>!'
    },
    {
      id: 'u2_2a_sn3', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: '2A', type: 'sound',
      prompt: 'File Test 2A: Choose the past verb with the SAME /d/ ending sound as <strong><u>d</u>og</strong>:',
      referenceWord: 'dog',
      phoneme: '/d/ (dog)',
      options: ['called', 'asked', 'started', 'bought'],
      answer: 'called',
      explainEn: 'In <em>call</em>, the /l/ vibrates your throat → <strong>called</strong> ends in <strong>/d/</strong> (NO extra syllable!).',
      explainPt: 'O L de "call" vibra a garganta → <strong>called</strong> termina em som de <strong>/d/</strong>!'
    },
    {
      id: 'u2_2a_sn4', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: '2A', type: 'sound',
      prompt: 'File Test 2A: Choose the past verb with the SAME /ʊ/ vowel sound as <strong>c<u>ou</u>ld</strong>:',
      referenceWord: 'could',
      phoneme: '/ʊ/ (bull)',
      options: ['understood', 'bought', 'read', 'asked'],
      answer: 'understood',
      explainEn: 'Both <strong>could</strong> and <strong>underst<u>oo</u>d</strong> share the short /ʊ/ vowel sound!',
      explainPt: 'Tanto <strong>could</strong> quanto <strong>understood</strong> têm o mesmo som curto /ʊ/!'
    },
    {
      id: 'u2_2a_sn5', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: '2A', type: 'sound',
      prompt: 'File Test 2A: Choose the past verb with the SAME /t/ ending sound as <strong><u>t</u>ie</strong>:',
      referenceWord: 'tie',
      phoneme: '/t/ (tie)',
      options: ['asked', 'called', 'started', 'read'],
      answer: 'asked',
      explainEn: 'In <em>ask</em>, /k/ has NO throat vibration → <strong>asked</strong> ends in dry <strong>/t/</strong> (/ɑːskt/)!',
      explainPt: 'O K de "ask" não vibra a garganta → <strong>asked</strong> termina em som seco de <strong>/t/</strong> ("áskt")!'
    },
    { id: 'u2_2a_st1', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: '2A', type: 'stress', word: 'comfortable', syllables: ['com', 'for', 'ta', 'ble'], stressIndex: 0, explainEn: '1st syllable stressed: <strong>COM</strong>-for-ta-ble (sounds like 3 syllables: CUMF-tə-bəl!).', explainPt: '1ª sílaba forte: <strong>COM</strong>-for-ta-ble.' },
    { id: 'u2_2a_st2', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: '2A', type: 'stress', word: 'invite', syllables: ['in', 'vite'], stressIndex: 1, explainEn: '2nd syllable stressed: in-<strong>VITE</strong>.', explainPt: '2ª sílaba forte: in-<strong>VITE</strong>.' },
    { id: 'u2_2a_st3', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: '2A', type: 'stress', word: 'apartment', syllables: ['a', 'part', 'ment'], stressIndex: 1, explainEn: '2nd syllable stressed: a-<strong>PART</strong>-ment.', explainPt: '2ª sílaba forte: a-<strong>PART</strong>-ment.' },
    { id: 'u2_2a_st4', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: '2A', type: 'stress', word: 'birthday', syllables: ['birth', 'day'], stressIndex: 0, explainEn: '1st syllable stressed: <strong>BIRTH</strong>-day.', explainPt: '1ª sílaba forte: <strong>BIRTH</strong>-day.' },
    { id: 'u2_2a_st5', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: '2A', type: 'stress', word: 'abroad', syllables: ['a', 'broad'], stressIndex: 1, explainEn: '2nd syllable stressed: a-<strong>BROAD</strong>.', explainPt: '2ª sílaba forte: a-<strong>BROAD</strong>.' },

    // =========================================================================
    // SPECIAL FOCUS TRAINER (45 Qs: 15 -ed Sounds + 15 in/on/at + 15 Connectors)
    // =========================================================================

    // ---------- 15 DEDICATED -ED PRONUNCIATION QUESTIONS (/t/, /d/, /ɪd/) ----------
    {
      id: 'u2_ed1', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: 'FOCUS', type: 'sound',
      prompt: 'How is the <strong>-ed</strong> pronounced in <strong>wanted</strong>?',
      referenceWord: 'wanted', phoneme: '-ed ending?',
      options: ['/ɪd/ (extra syllable: wan-ted)', '/t/ (tie — no extra syllable)', '/d/ (dog — no extra syllable)', '/s/ (snake)'],
      answer: '/ɪd/ (extra syllable: wan-ted)',
      explainEn: 'Base verb <em>want</em> ends in <strong>T</strong> → ALWAYS <strong>/ɪd/</strong> with an extra syllable!',
      explainPt: 'Termina em <strong>T</strong> antes do -ed → ganha sílaba extra <strong>/ɪd/</strong> (wan-ted)!'
    },
    {
      id: 'u2_ed2', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: 'FOCUS', type: 'sound',
      prompt: 'How is the <strong>-ed</strong> pronounced in <strong>booked</strong>?',
      referenceWord: 'booked', phoneme: '-ed ending?',
      options: ['/t/ (tie — no extra syllable)', '/d/ (dog — no extra syllable)', '/ɪd/ (extra syllable: book-ed)', '/z/ (zebra)'],
      answer: '/t/ (tie — no extra syllable)',
      explainEn: '<em>Book</em> ends in /k/ (no throat vibration) → <strong>/t/</strong> (/bʊkt/, 1 syllable!).',
      explainPt: 'O som /k/ não vibra a garganta → <strong>/t/</strong> ("búkt", sem sílaba extra!).'
    },
    {
      id: 'u2_ed3', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: 'FOCUS', type: 'sound',
      prompt: 'How is the <strong>-ed</strong> pronounced in <strong>arrived</strong>?',
      referenceWord: 'arrived', phoneme: '-ed ending?',
      options: ['/d/ (dog — no extra syllable)', '/t/ (tie — no extra syllable)', '/ɪd/ (extra syllable: ar-ri-ved)', '/s/ (snake)'],
      answer: '/d/ (dog — no extra syllable)',
      explainEn: '<em>Arrive</em> ends in /v/ (throat vibrates!) → <strong>/d/</strong> (/əˈraɪvd/, NO extra syllable!).',
      explainPt: 'O som /v/ vibra a garganta → <strong>/d/</strong> ("arráivd", sem sílaba extra!).'
    },
    {
      id: 'u2_ed4', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: 'FOCUS', type: 'sound',
      prompt: 'How is the <strong>-ed</strong> pronounced in <strong>decided</strong>?',
      referenceWord: 'decided', phoneme: '-ed ending?',
      options: ['/ɪd/ (extra syllable: de-ci-ded)', '/t/ (tie — no extra syllable)', '/d/ (dog — no extra syllable)', '/s/ (snake)'],
      answer: '/ɪd/ (extra syllable: de-ci-ded)',
      explainEn: 'Base verb <em>decide</em> ends in the sound <strong>D</strong> → ALWAYS <strong>/ɪd/</strong> (de-ci-ded)!',
      explainPt: 'O último som de <em>decide</em> é <strong>D</strong> → ganha sílaba extra <strong>/ɪd/</strong>!'
    },
    {
      id: 'u2_ed5', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: 'FOCUS', type: 'sound',
      prompt: 'How is the <strong>-ed</strong> pronounced in <strong>stopped</strong>?',
      referenceWord: 'stopped', phoneme: '-ed ending?',
      options: ['/t/ (tie — no extra syllable)', '/d/ (dog — no extra syllable)', '/ɪd/ (extra syllable: stop-ped)', '/z/ (zebra)'],
      answer: '/t/ (tie — no extra syllable)',
      explainEn: '<em>Stop</em> ends in /p/ (air puff, no vibration) → <strong>/t/</strong> (/stɒpt/)!',
      explainPt: 'O /p/ não vibra a garganta → <strong>/t/</strong> ("stópt", 1 sílaba só!).'
    },
    {
      id: 'u2_ed6', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: 'FOCUS', type: 'sound',
      prompt: 'How is the <strong>-ed</strong> pronounced in <strong>missed</strong>?',
      referenceWord: 'missed', phoneme: '-ed ending?',
      options: ['/t/ (tie — no extra syllable)', '/d/ (dog — no extra syllable)', '/ɪd/ (extra syllable: mis-sed)', '/z/ (zebra)'],
      answer: '/t/ (tie — no extra syllable)',
      explainEn: '<em>Miss</em> ends in /s/ (no vibration) → <strong>/t/</strong> (/mɪst/)!',
      explainPt: 'O /s/ não vibra a garganta → <strong>/t/</strong> ("míst").'
    },
    {
      id: 'u2_ed7', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: 'FOCUS', type: 'sound',
      prompt: 'How is the <strong>-ed</strong> pronounced in <strong>needed</strong>?',
      referenceWord: 'needed', phoneme: '-ed ending?',
      options: ['/ɪd/ (extra syllable: nee-ded)', '/t/ (tie — no extra syllable)', '/d/ (dog — no extra syllable)', '/s/ (snake)'],
      answer: '/ɪd/ (extra syllable: nee-ded)',
      explainEn: '<em>Need</em> ends in <strong>D</strong> → extra syllable <strong>/ɪd/</strong> (nee-ded)!',
      explainPt: 'Termina em <strong>D</strong> → <strong>/ɪd/</strong> (nee-ded)!'
    },
    {
      id: 'u2_ed8', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: 'FOCUS', type: 'sound',
      prompt: 'How is the <strong>-ed</strong> pronounced in <strong>phoned</strong>?',
      referenceWord: 'phoned', phoneme: '-ed ending?',
      options: ['/d/ (dog — no extra syllable)', '/t/ (tie — no extra syllable)', '/ɪd/ (extra syllable: pho-ned)', '/s/ (snake)'],
      answer: '/d/ (dog — no extra syllable)',
      explainEn: '<em>Phone</em> ends in /n/ (throat vibrates!) → <strong>/d/</strong> (/fəʊnd/)!',
      explainPt: 'O /n/ vibra a garganta → <strong>/d/</strong> ("fôund").'
    },
    {
      id: 'u2_ed9', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: 'FOCUS', type: 'sound',
      prompt: 'How is the <strong>-ed</strong> pronounced in <strong>watched</strong>?',
      referenceWord: 'watched', phoneme: '-ed ending?',
      options: ['/t/ (tie — no extra syllable)', '/d/ (dog — no extra syllable)', '/ɪd/ (extra syllable: wat-ched)', '/z/ (zebra)'],
      answer: '/t/ (tie — no extra syllable)',
      explainEn: '<em>Watch</em> ends in /tʃ/ ("ch" — no throat vibration) → <strong>/t/</strong> (/wɒtʃt/)!',
      explainPt: 'O som de "ch" não vibra a garganta → <strong>/t/</strong> ("uótcht").'
    },
    {
      id: 'u2_ed10', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: 'FOCUS', type: 'sound',
      prompt: 'How is the <strong>-ed</strong> pronounced in <strong>invited</strong>?',
      referenceWord: 'invited', phoneme: '-ed ending?',
      options: ['/ɪd/ (extra syllable: in-vi-ted)', '/t/ (tie — no extra syllable)', '/d/ (dog — no extra syllable)', '/s/ (snake)'],
      answer: '/ɪd/ (extra syllable: in-vi-ted)',
      explainEn: '<em>Invite</em> ends in the sound <strong>T</strong> → extra syllable <strong>/ɪd/</strong> (in-vi-ted)!',
      explainPt: 'O último som de <em>invite</em> é <strong>T</strong> → <strong>/ɪd/</strong> (in-vi-ted)!'
    },
    {
      id: 'u2_ed11', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: 'FOCUS', type: 'sound',
      prompt: 'How is the <strong>-ed</strong> pronounced in <strong>played</strong>?',
      referenceWord: 'played', phoneme: '-ed ending?',
      options: ['/d/ (dog — no extra syllable)', '/t/ (tie — no extra syllable)', '/ɪd/ (extra syllable: play-ed)', '/s/ (snake)'],
      answer: '/d/ (dog — no extra syllable)',
      explainEn: 'All vowel sounds vibrate your throat → <strong>played</strong> ends in <strong>/d/</strong> (/pleɪd/)!',
      explainPt: 'Todas as vogais vibram a garganta → <strong>played</strong> termina em <strong>/d/</strong>!'
    },
    {
      id: 'u2_ed12', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: 'FOCUS', type: 'sound',
      prompt: 'How is the <strong>-ed</strong> pronounced in <strong>worked</strong>?',
      referenceWord: 'worked', phoneme: '-ed ending?',
      options: ['/t/ (tie — no extra syllable)', '/d/ (dog — no extra syllable)', '/ɪd/ (extra syllable: wor-ked)', '/z/ (zebra)'],
      answer: '/t/ (tie — no extra syllable)',
      explainEn: '<em>Work</em> ends in /k/ (no vibration) → <strong>/t/</strong> (/wɜːkt/, 1 syllable!).',
      explainPt: 'O /k/ não vibra → <strong>worked</strong> termina em <strong>/t/</strong> ("uôrkt", 1 sílaba!).'
    },
    {
      id: 'u2_ed13', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: 'FOCUS', type: 'sound',
      prompt: 'Which verb has an EXTRA syllable <strong>/ɪd/</strong> in the past simple? (SB p. 16)',
      referenceWord: 'ended', phoneme: '/ɪd/ (extra syllable)',
      options: ['rented', 'lived', 'checked', 'thanked'],
      answer: 'rented',
      explainEn: 'Only <strong>rent</strong> ends in T → <strong>ren-ted</strong> (/ɪd/)! (<em>lived</em>=/d/; <em>checked, thanked</em>=/t/).',
      explainPt: 'Só <strong>rent</strong> termina em T → <strong>ren-ted</strong> ganha sílaba extra /ɪd/!'
    },
    {
      id: 'u2_ed14', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: 'FOCUS', type: 'sound',
      prompt: 'Which verb ends in the <strong>/d/</strong> sound (like <em>dog</em>)?',
      referenceWord: 'lived', phoneme: '/d/ (dog)',
      options: ['happened', 'stopped', 'wanted', 'washed'],
      answer: 'happened',
      explainEn: '<em>Happen</em> ends in voiced /n/ → <strong>happened</strong> (/d/)! (<em>stopped/washed</em>=/t/; <em>wanted</em>=/ɪd/).',
      explainPt: '<em>Happen</em> termina em N (vibra a garganta) → <strong>/d/</strong>!'
    },
    {
      id: 'u2_ed15', category: 'ed_sounds', categoryLabel: 'Pronunciation: -ed & Past Sounds', exam: 'FOCUS', type: 'sound',
      prompt: 'Which verb ends in the <strong>/t/</strong> sound (like <em>tie</em>)?',
      referenceWord: 'laughed', phoneme: '/t/ (tie)',
      options: ['laughed', 'stayed', 'waited', 'rained'],
      answer: 'laughed',
      explainEn: '<em>Laugh</em> ends in the /f/ sound (no vibration!) → <strong>laughed</strong> (/lɑːft/ = /t/)!',
      explainPt: '<em>Laugh</em> termina com som de /f/ (não vibra!) → <strong>/t/</strong> ("láft")!'
    },

    // ---------- 15 DEDICATED IN / ON / AT QUESTIONS (TIME & PLACE PYRAMID) ----------
    {
      id: 'u2_pr1', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'FOCUS', type: 'mcq',
      prompt: 'My birthday is _____ 31st August.',
      options: ['on', 'in', 'at', 'to'],
      answer: 'on',
      explainEn: 'Exact dates ALWAYS use <strong>on</strong> (<em>on 31st August, on 7th May</em>).',
      explainPt: 'Datas exatas usam SEMPRE <strong>on</strong>!'
    },
    {
      id: 'u2_pr2', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'FOCUS', type: 'mcq',
      prompt: 'We met _____ 2 o’clock outside the café.',
      options: ['at', 'on', 'in', 'to'],
      answer: 'at',
      explainEn: 'Exact clock times ALWAYS take <strong>at</strong> (<em>at 2 o’clock, at 7.30</em>).',
      explainPt: 'Horas exatas no relógio usam SEMPRE <strong>at</strong>!'
    },
    {
      id: 'u2_pr3', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'FOCUS', type: 'mcq',
      prompt: 'In 1972, Jane was living _____ London.',
      options: ['in', 'at', 'on', 'to'],
      answer: 'in',
      explainEn: 'Cities and countries (big areas!) ALWAYS use <strong>in</strong>.',
      explainPt: 'Cidades e países usam SEMPRE <strong>in</strong>.'
    },
    {
      id: 'u2_pr4', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'FOCUS', type: 'mcq',
      prompt: 'I met Harry _____ 1998.',
      options: ['in', 'on', 'at', 'by'],
      answer: 'in',
      explainEn: 'Years, months, and seasons take <strong>in</strong> (<em>in 1998, in May, in winter</em>).',
      explainPt: 'Anos, meses e estações do ano usam <strong>in</strong>!'
    },
    {
      id: 'u2_pr5', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'FOCUS', type: 'mcq',
      prompt: 'He got _____ the bus and I waved goodbye.',
      options: ['on', 'in', 'at', 'to'],
      answer: 'on',
      explainEn: 'Public transport (bus, train, plane, ship) uses <strong>on</strong>!',
      explainPt: 'Transporte público (ônibus, trem, avião) usa <strong>on</strong>!'
    },
    {
      id: 'u2_pr6', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'FOCUS', type: 'mcq',
      prompt: 'She left her umbrella _____ the car.',
      options: ['in', 'on', 'at', 'to'],
      answer: 'in',
      explainEn: 'Trap! Small closed vehicles (<strong>car, taxi</strong>) use <strong>in</strong> (unlike bus/train/plane = <em>on</em>)!',
      explainPt: 'Pegadinha! Carro e táxi (pequeno, fechado) usam <strong>in</strong>!'
    },
    {
      id: 'u2_pr7', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'FOCUS', type: 'mcq',
      prompt: 'I can’t sleep well _____ night when it’s noisy.',
      options: ['at', 'in', 'on', 'by'],
      answer: 'at',
      explainEn: 'Famous exception: <em>in the morning/afternoon/evening</em>, but ALWAYS <strong>at night</strong>!',
      explainPt: 'Exceção famosa: <em>in the morning</em>, mas SEMPRE <strong>at night</strong>!'
    },
    {
      id: 'u2_pr8', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'FOCUS', type: 'mcq',
      prompt: 'We arrived _____ Paris _____ Friday night. (SB p. 154)',
      options: ['in ... on', 'at ... at', 'to ... on', 'in ... at'],
      answer: 'in ... on',
      explainEn: '<strong>Arrive in</strong> a city (<em>Paris</em>) + when a day is added before <em>night</em>, the day wins → <strong>on Friday night</strong>!',
      explainPt: '<strong>Arrive in</strong> cidade (Paris) + com dia da semana antes de night, o dia manda → <strong>on Friday night</strong>!'
    },
    {
      id: 'u2_pr9', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'FOCUS', type: 'mcq',
      prompt: 'We arrived _____ the airport two hours before our flight.',
      options: ['at', 'in', 'on', 'to'],
      answer: 'at',
      explainEn: 'Exact transport point (airport, station, bus stop) → <strong>arrive at the airport</strong>!',
      explainPt: 'Ponto exato (aeroporto, estação, ponto de ônibus) → <strong>arrive at</strong>!'
    },
    {
      id: 'u2_pr10', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'FOCUS', type: 'mcq',
      prompt: 'He was _____ university in Paris — he was studying medicine.',
      options: ['at', 'on', 'to', 'by'],
      answer: 'at',
      explainEn: 'Daily places (<em>at home, at work, at school, at university</em>) take <strong>at</strong> (with no "the")!',
      explainPt: 'Lugares fixos do dia a dia (home, work, school, university) usam <strong>at</strong>!'
    },
    {
      id: 'u2_pr11', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'FOCUS', type: 'mcq',
      prompt: '_____ Sundays, we often went for a walk in the botanical gardens.',
      options: ['On', 'In', 'At', 'To'],
      answer: 'On',
      explainEn: 'Days of the week ALWAYS use <strong>on</strong> (<em>on Monday, on Sundays</em>).',
      explainPt: 'Dias da semana usam SEMPRE <strong>on</strong>!'
    },
    {
      id: 'u2_pr12', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'FOCUS', type: 'mcq',
      prompt: 'We usually visit our family _____ Christmas.',
      options: ['at', 'on', 'in', 'by'],
      answer: 'at',
      explainEn: 'Festival periods (<em>Christmas, Easter</em>) take <strong>at</strong>! (Only <em>Christmas Day</em> takes <em>on</em> because of "Day"!).',
      explainPt: 'Períodos festivos (<em>Christmas, Easter</em>) usam <strong>at</strong>!'
    },
    {
      id: 'u2_pr13', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'FOCUS', type: 'mcq',
      prompt: 'Put the clean plates _____ the shelf, please.',
      options: ['on', 'in', 'at', 'to'],
      answer: 'on',
      explainEn: 'Flat surfaces (table, floor, shelf, wall, balcony, roof) use <strong>on</strong>!',
      explainPt: 'Superfícies planas (prateleira, mesa, parede, sacada) usam <strong>on</strong>!'
    },
    {
      id: 'u2_pr14', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'FOCUS', type: 'mcq',
      prompt: 'We were walking in the gardens one Sunday _____ autumn.',
      options: ['in', 'on', 'at', 'by'],
      answer: 'in',
      explainEn: 'Seasons (spring, summer, autumn, winter) take <strong>in</strong>!',
      explainPt: 'Estações do ano usam sempre <strong>in</strong>!'
    },
    {
      id: 'u2_pr15', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'FOCUS', type: 'mcq',
      prompt: 'Is your sister _____ home right now, or is she _____ work?',
      options: ['at ... at', 'in ... in', 'on ... at', 'at ... in'],
      answer: 'at ... at',
      explainEn: 'Fixed expressions: <strong>at home</strong> and <strong>at work</strong>!',
      explainPt: 'Expressões fixas: <strong>at home</strong> e <strong>at work</strong>!'
    },

    // ---------- 15 DEDICATED CONNECTORS & SEQUENCERS QUESTIONS (2C) ----------
    {
      id: 'u2_cn1', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: 'FOCUS', type: 'mcq',
      prompt: '_____ it was very cold, she wasn’t wearing a coat. (SB Grammar Bank 2C)',
      options: ['Although', 'But', 'So', 'Because'],
      answer: 'Although',
      explainEn: 'Contrast starting at the <strong>beginning</strong> of the sentence → <strong>Although</strong>!',
      explainPt: 'Contraste no começo da frase → <strong>Although</strong> (Embora estivesse muito frio...).'
    },
    {
      id: 'u2_cn2', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: 'FOCUS', type: 'mcq',
      prompt: 'I woke up in the night _____ there was a loud noise. (SB Grammar Bank 2C)',
      options: ['because', 'so', 'but', 'although'],
      answer: 'because',
      explainEn: 'Why did you wake up? <strong>REASON</strong> → <strong>because</strong>!',
      explainPt: 'Explica o <strong>MOTIVO</strong> (por que acordei?) → <strong>because</strong>!'
    },
    {
      id: 'u2_cn3', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: 'FOCUS', type: 'mcq',
      prompt: 'I called him, _____ his mobile was turned off. (SB Grammar Bank 2C)',
      options: ['but', 'so', 'because', 'then'],
      answer: 'but',
      explainEn: 'Contrast in the middle (I called, opposite result!) → <strong>but</strong>.',
      explainPt: 'Contraste no meio (liguei, MAS estava desligado) → <strong>but</strong>.'
    },
    {
      id: 'u2_cn4', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: 'FOCUS', type: 'mcq',
      prompt: 'There was nothing on TV, _____ I went to bed early. (SB Grammar Bank 2C)',
      options: ['so', 'because', 'but', 'although'],
      answer: 'so',
      explainEn: 'Nothing on TV → <strong>RESULT</strong>: I went to bed → <strong>so</strong>!',
      explainPt: '<strong>RESULTADO</strong> (então fui dormir cedo) → <strong>so</strong>!'
    },
    {
      id: 'u2_cn5', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: 'FOCUS', type: 'mcq',
      prompt: 'All the cafés were full _____ it was a public holiday. (SB Grammar Bank 2C)',
      options: ['because', 'so', 'but', 'although'],
      answer: 'because',
      explainEn: 'Why were the cafés full? <strong>REASON</strong> → <strong>because</strong>!',
      explainPt: '<strong>MOTIVO</strong> (porque era feriado) → <strong>because</strong>!'
    },
    {
      id: 'u2_cn6', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: 'FOCUS', type: 'mcq',
      prompt: 'She wanted to be a doctor, _____ she failed her exams. (SB Grammar Bank 2C)',
      options: ['but', 'so', 'because', 'although'],
      answer: 'but',
      explainEn: 'Contrast in the middle → <strong>but</strong>.',
      explainPt: 'Contraste no meio (queria ser médica, MAS reprovou) → <strong>but</strong>.'
    },
    {
      id: 'u2_cn7', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: 'FOCUS', type: 'mcq',
      prompt: 'The garden looked very beautiful, _____ I took a photograph. (SB Grammar Bank 2C)',
      options: ['so', 'because', 'but', 'although'],
      answer: 'so',
      explainEn: 'Beautiful garden → <strong>RESULT</strong>: I took a photo → <strong>so</strong>!',
      explainPt: '<strong>RESULTADO</strong> (então tirei uma foto) → <strong>so</strong>!'
    },
    {
      id: 'u2_cn8', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: 'FOCUS', type: 'mcq',
      prompt: '_____ the team played well, they didn’t win. (SB Grammar Bank 2C)',
      options: ['Although', 'But', 'So', 'Because'],
      answer: 'Although',
      explainEn: 'Surprising contrast at the start → <strong>Although</strong>!',
      explainPt: 'Surpresa/contraste no começo (Embora tenham jogado bem...) → <strong>Although</strong>!'
    },
    {
      id: 'u2_cn9', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: 'FOCUS', type: 'mcq',
      prompt: 'Tom couldn’t do the exam, _____ it wasn’t difficult. (Booklet 2A)',
      options: ['although', 'so', 'because', 'then'],
      answer: 'although',
      explainEn: '<strong>Although</strong> can also go in the middle before a surprising contrast (“even though it wasn’t difficult”)!',
      explainPt: '<strong>Although</strong> também funciona no meio: "não conseguiu fazer a prova, <em>embora</em> não estivesse difícil".'
    },
    {
      id: 'u2_cn10', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: 'FOCUS', type: 'mcq',
      prompt: 'They won the lottery, _____ they’re going to buy a new house. (Booklet 2A)',
      options: ['so', 'because', 'but', 'although'],
      answer: 'so',
      explainEn: 'Won the lottery → <strong>RESULT</strong>: buying a house → <strong>so</strong>!',
      explainPt: 'Ganharam na loteria → <strong>RESULTADO</strong> (então vão comprar uma casa) → <strong>so</strong>!'
    },
    {
      id: 'u2_cn11', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: 'FOCUS', type: 'mcq',
      prompt: 'Choose the CORRECT sentence (Grammar Bank 2C trap!):',
      options: [
        'I got up and got dressed. After that, I made coffee.',
        'I got up and got dressed. After, I made coffee.',
        'Although it was late, but we weren’t tired.',
        'It was raining, because I took my umbrella.'
      ],
      answer: 'I got up and got dressed. After that, I made coffee.',
      explainEn: 'Use <strong>Then</strong> or <strong>After that</strong> (NEVER just "After," alone!), and NEVER put <em>although</em> + <em>but</em> together!',
      explainPt: 'Dica do Grammar Bank 2C: diga sempre <strong>After that,</strong> ou <strong>Then,</strong> (nunca "After," sozinho!).'
    },
    {
      id: 'u2_cn12', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: 'FOCUS', type: 'mcq',
      prompt: 'She was driving fast down the street. _____, a man ran across the road! (SB 2C)',
      options: ['Suddenly', 'Because', 'Although', 'But'],
      answer: 'Suddenly',
      explainEn: '<strong>Suddenly</strong> introduces something quick and unexpected in a story!',
      explainPt: '<strong>Suddenly</strong> = De repente! (algo inesperado acontecendo rápido).'
    },
    {
      id: 'u2_cn13', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: 'FOCUS', type: 'mcq',
      prompt: '_____ Hannah left the club, the DJ was waiting for her at the door. (SB 2C)',
      options: ['When', 'So', 'But', 'After that'],
      answer: 'When',
      explainEn: '<strong>When</strong> links two actions happening at the same moment!',
      explainPt: '<strong>When</strong> = Quando (liga duas ações no mesmo momento).'
    },
    {
      id: 'u2_cn14', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: 'FOCUS', type: 'mcq',
      prompt: 'On Thursday I had an argument with my boss. _____, I decided to look for a new job.',
      options: ['The next day', 'Because', 'Suddenly', 'Although'],
      answer: 'The next day',
      explainEn: '<strong>The next day</strong> moves the story forward to Friday (the following day).',
      explainPt: '<strong>The next day</strong> = No dia seguinte.'
    },
    {
      id: 'u2_cn15', category: 'connectors', categoryLabel: 'Connectors & Sequencers (2C)', exam: 'FOCUS', type: 'mcq',
      prompt: '_____ she’s very nice, she doesn’t have many friends. (SB Grammar Bank 2C)',
      options: ['Although', 'So', 'Because', 'But'],
      answer: 'Although',
      explainEn: 'Contrast at the beginning of the sentence → <strong>Although</strong>!',
      explainPt: 'Contraste no início da frase → <strong>Although</strong> (Embora ela seja muito legal...).'
    },

    // =========================================================================
    // STUDENT'S BOOK & NEF BOOKLET PACK (50 EXTRA EXAM QUESTIONS)
    // =========================================================================
    {
      id: 'u2_bk_g1', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'It _____ when we got to the beach. (rain — Booklet 2A)',
      options: ['was raining', 'rained', 'were raining', 'rains'],
      answer: 'was raining',
      explainEn: 'Weather already happening when we arrived → Past Continuous: <strong>was raining</strong>.',
      explainPt: 'Já estava chovendo quando chegamos → <strong>was raining</strong>.'
    },
    {
      id: 'u2_bk_g2', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'I met Paul when I _____ the dog. (walk — Booklet 2A)',
      options: ['was walking', 'walked', 'were walking', 'am walking'],
      answer: 'was walking',
      explainEn: 'Long background action ("walking the dog") interrupted by "met Paul" → <strong>was walking</strong>.',
      explainPt: 'Ação longa de fundo interrompida por "met Paul" → <strong>was walking</strong>.'
    },
    {
      id: 'u2_bk_g3', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'She _____ to the cinema with us last week. (not go — Booklet 2A)',
      options: ['didn’t go', 'wasn’t going', 'didn’t went', 'doesn’t go'],
      answer: 'didn’t go',
      explainEn: 'Finished event "last week" → <strong>didn’t go</strong> (base verb after <em>didn’t</em>!).',
      explainPt: 'Ação terminada ("last week") → <strong>didn’t go</strong>.'
    },
    {
      id: 'u2_bk_g4', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'Last year I _____ in the London marathon. (run — Booklet 2A)',
      options: ['ran', 'was running', 'runned', 'run'],
      answer: 'ran',
      explainEn: 'Irregular past simple of <em>run</em> = <strong>ran</strong>!',
      explainPt: 'Passado irregular de <em>run</em> = <strong>ran</strong>!'
    },
    {
      id: 'u2_bk_g5', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'I _____ TV when you rang; I was in the shower. (not watch — Booklet 2A)',
      options: ['wasn’t watching', 'didn’t watch', 'weren’t watching', 'not watched'],
      answer: 'wasn’t watching',
      explainEn: 'Background action at the moment you rang → <strong>wasn’t watching</strong>.',
      explainPt: 'Não estava assistindo TV no momento em que tocou → <strong>wasn’t watching</strong>.'
    },
    {
      id: 'u2_bk_g6', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: '_____ you _____ to France last summer? (drive — Booklet 2A)',
      options: ['Did ... drive', 'Were ... driving', 'Did ... drove', 'Do ... drive'],
      answer: 'Did ... drive',
      explainEn: 'Finished past holiday → <strong>Did you drive</strong> (base form after <em>Did</em>!).',
      explainPt: 'Pergunta de viagem terminada → <strong>Did you drive</strong>!'
    },
    {
      id: 'u2_bk_g7', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'I _____ my arm when I _____ football. (break, play — SB Grammar Bank 2B)',
      options: ['broke ... was playing', 'was breaking ... played', 'broke ... played', 'breaked ... was playing'],
      answer: 'broke ... was playing',
      explainEn: 'Short interruption = <strong>broke</strong> (Past Simple); long background = <strong>was playing</strong> (Past Continuous)!',
      explainPt: 'Quebrar o braço (1 segundo = <strong>broke</strong>) durante o jogo (fundo = <strong>was playing</strong>)!'
    },
    {
      id: 'u2_bk_g8', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: '_____ you _____ fast when the police _____ you? (drive, stop — SB Grammar Bank 2B)',
      options: ['Were ... driving / stopped', 'Did ... drive / were stopping', 'Was ... driving / stopped', 'Were ... driving / stop'],
      answer: 'Were ... driving / stopped',
      explainEn: 'Background action = <strong>Were you driving</strong>; short interruption = <strong>stopped</strong>!',
      explainPt: 'Fundo = <strong>Were you driving</strong>; interrupção = <strong>stopped</strong>!'
    },
    {
      id: 'u2_bk_g9', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'When you _____ me, I _____ to my boss. (call, talk — SB Grammar Bank 2B)',
      options: ['called ... was talking', 'were calling ... talked', 'called ... talked', 'call ... was talking'],
      answer: 'called ... was talking',
      explainEn: 'Short action = <strong>called</strong>; action already in progress = <strong>was talking</strong>!',
      explainPt: 'Ação curta = <strong>called</strong>; ação em andamento = <strong>was talking</strong>!'
    },
    {
      id: 'u2_bk_g10', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'We _____ in Cambridge when we first _____. (study, meet — SB Grammar Bank 2B)',
      options: ['were studying ... met', 'studied ... were meeting', 'was studying ... met', 'were studying ... meeted'],
      answer: 'were studying ... met',
      explainEn: 'Background life phase = <strong>were studying</strong>; moment of meeting = <strong>met</strong>!',
      explainPt: 'Fase de fundo = <strong>were studying</strong>; momento do encontro = <strong>met</strong>!'
    },
    {
      id: 'u2_bk_g11', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'Our car _____ down on the motorway, so we _____ the night in Birmingham. (break, spend — SB GB 2A)',
      options: ['broke ... spent', 'breaked ... spended', 'broke ... spend', 'was breaking ... spent'],
      answer: 'broke ... spent',
      explainEn: 'Two consecutive finished past actions: <em>break → <strong>broke</strong></em>, <em>spend → <strong>spent</strong></em>!',
      explainPt: 'Dois verbos irregulares no passado: <strong>broke</strong> e <strong>spent</strong>!'
    },
    {
      id: 'u2_bk_g12', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'The hotel staff _____ find our reservation, and they _____ full. (not can, be — SB GB 2A)',
      options: ['couldn’t ... were', 'didn’t can ... was', 'couldn’t ... was', 'can’t ... were'],
      answer: 'couldn’t ... were',
      explainEn: 'Past negative of <em>can</em> is ALWAYS <strong>couldn’t</strong> (NEVER "didn’t can"!), and plural <em>they</em> takes <strong>were</strong>!',
      explainPt: 'Passado negativo de <em>can</em> é sempre <strong>couldn’t</strong> (nunca "didn’t can"!) + <em>they</em> <strong>were</strong>!'
    },
    {
      id: 'u2_bk_g13', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'We _____ what to do, so we found a Bed and Breakfast. (not know — SB GB 2A)',
      options: ['didn’t know', 'didn’t knew', 'wasn’t knowing', 'not knew'],
      answer: 'didn’t know',
      explainEn: '<em>Know</em> is a non-action verb → Past Simple negative: <strong>didn’t know</strong>!',
      explainPt: 'Negativa no passado: <strong>didn’t know</strong> (verbo normal após didn’t!).'
    },
    {
      id: 'u2_bk_g14', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'It started raining on the day we _____ London. (leave — SB GB 2A)',
      options: ['left', 'leaved', 'were leaving', 'leave'],
      answer: 'left',
      explainEn: 'Irregular past simple of <em>leave</em> = <strong>left</strong>!',
      explainPt: 'Passado irregular de <em>leave</em> = <strong>left</strong>!'
    },
    {
      id: 'u2_bk_g15', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'I _____ terrible when I realized my phone was in my pocket! (feel — SB 2A)',
      options: ['felt', 'feeled', 'was feeling', 'fell'],
      answer: 'felt',
      explainEn: 'Irregular past of <em>feel</em> = <strong>felt</strong> (careful: <em>fell</em> is the past of <em>fall</em>!).',
      explainPt: 'Passado de <em>feel</em> (sentir) = <strong>felt</strong> (<em>fell</em> é passado de cair!).'
    },
    {
      id: 'u2_bk_g16', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'How much _____ the plane tickets _____? (cost — SB GB 2A)',
      options: ['did ... cost', 'were ... costing', 'did ... costed', 'do ... cost'],
      answer: 'did ... cost',
      explainEn: 'Past Simple question: <strong>How much did the plane tickets cost?</strong>',
      explainPt: 'Pergunta no passado: <strong>did ... cost</strong>.'
    },
    {
      id: 'u2_bk_g17', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'I _____ the football match because I _____ at work. (not see, work — SB GB 2B)',
      options: ['didn’t see ... was working', 'wasn’t seeing ... worked', 'didn’t saw ... was working', 'didn’t see ... worked'],
      answer: 'didn’t see ... was working',
      explainEn: 'Finished fact = <strong>didn’t see</strong>; reason in progress during the match = <strong>was working</strong>!',
      explainPt: 'Não vi o jogo (<strong>didn’t see</strong>) porque estava trabalhando na hora (<strong>was working</strong>)!'
    },
    {
      id: 'u2_bk_g18', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'The sun _____ when I went to work this morning. (shine — SB GB 2B)',
      options: ['was shining', 'shined', 'were shining', 'shining'],
      answer: 'was shining',
      explainEn: 'Background weather when I left for work → <strong>was shining</strong>.',
      explainPt: 'Clima de fundo quando saí → <strong>was shining</strong>.'
    },
    {
      id: 'u2_bk_g19', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'I _____ when you gave the instructions! Can you repeat them? (not listen — SB GB 2B)',
      options: ['wasn’t listening', 'didn’t listened', 'weren’t listening', 'am not listening'],
      answer: 'wasn’t listening',
      explainEn: 'Action in progress (or not in progress) at that past moment → <strong>wasn’t listening</strong>.',
      explainPt: 'Não estava prestando atenção naquela hora → <strong>wasn’t listening</strong>.'
    },
    {
      id: 'u2_bk_g20', category: 'past_tenses', categoryLabel: 'Past Simple & Continuous', exam: 'SB_BK', type: 'mcq',
      prompt: 'I took this photo when we _____ in Greece. (travel — SB GB 2B)',
      options: ['were travelling', 'was travelling', 'travelled', 'are travelling'],
      answer: 'were travelling',
      explainEn: 'Plural <em>we</em> + background trip → <strong>were travelling</strong>!',
      explainPt: 'Plural <em>we</em> + viagem de fundo → <strong>were travelling</strong>!'
    },

    // ---------- HOLIDAYS & PREPOSITIONS + BOOKLET EXTRAS (25 Qs) ----------
    {
      id: 'u2_bk_h1', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: 'SB_BK', type: 'mcq',
      prompt: 'We decided to _____ an apartment in Lisbon for two weeks. (SB p. 152)',
      options: ['rent', 'stay', 'meet', 'buy'],
      answer: 'rent',
      explainEn: 'For a flat/apartment (longer stay), use <strong>rent an apartment</strong>.',
      explainPt: 'Alugar apartamento = <strong>rent an apartment</strong>.'
    },
    {
      id: 'u2_bk_h2', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: 'SB_BK', type: 'mcq',
      prompt: 'On holiday in the Alps, you can _____ skis or a bicycle for the day. (SB p. 152)',
      options: ['hire', 'book', 'stay', 'spend'],
      answer: 'hire',
      explainEn: 'For short-term items like bikes, skis, or a boat, use <strong>hire</strong>!',
      explainPt: 'Alugar por curto tempo (bike, esquis, barco) = <strong>hire</strong>!'
    },
    {
      id: 'u2_bk_h3', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: 'SB_BK', type: 'mcq',
      prompt: 'Did you _____ lots of photos on your holiday? (Booklet 2A)',
      options: ['take', 'do', 'make', 'spend'],
      answer: 'take',
      explainEn: 'Always <strong>take photos</strong> (NEVER "do photos" or "make photos"!).',
      explainPt: 'Tirar fotos = sempre <strong>take photos</strong>!'
    },
    {
      id: 'u2_bk_h4', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: 'SB_BK', type: 'mcq',
      prompt: 'Let’s _____ for a walk in the park after lunch. (Booklet 2A)',
      options: ['go', 'be', 'have', 'do'],
      answer: 'go',
      explainEn: 'Fixed phrase: <strong>go for a walk</strong>.',
      explainPt: 'Dar uma caminhada = <strong>go for a walk</strong>.'
    },
    {
      id: 'u2_bk_h5', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: 'SB_BK', type: 'mcq',
      prompt: 'We usually _____ in a small hotel near the beach. (Booklet 2A)',
      options: ['stay', 'spend', 'have', 'hire'],
      answer: 'stay',
      explainEn: '<strong>Stay in a hotel</strong> / <em>at a campsite</em> / <em>with friends</em>.',
      explainPt: 'Ficar hospedado em um hotel = <strong>stay in a hotel</strong>.'
    },
    {
      id: 'u2_bk_h6', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: 'SB_BK', type: 'mcq',
      prompt: 'We spent the afternoon _____ on the beach because it was 30°C!',
      options: ['sunbathing', 'skiing', 'sightseeing', 'booking'],
      answer: 'sunbathing',
      explainEn: 'Lying in the sun on the beach = <strong>sunbathing</strong>!',
      explainPt: 'Tomar sol na praia = <strong>sunbathing</strong>.'
    },
    {
      id: 'u2_bk_h7', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: 'SB_BK', type: 'mcq',
      prompt: 'We visited museums, castles, and famous squares — we went _____ all day!',
      options: ['sightseeing', 'camping', 'sailing', 'sunbathing'],
      answer: 'sightseeing',
      explainEn: 'Visiting famous tourist sights in a city = <strong>go sightseeing</strong>.',
      explainPt: 'Fazer passeio turístico = <strong>go sightseeing</strong>.'
    },
    {
      id: 'u2_bk_h8', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: 'SB_BK', type: 'mcq',
      prompt: 'The hotel room was very _____ — it had a tiny bed, no TV, and a cold shower.',
      options: ['basic', 'luxurious', 'comfortable', 'wonderful'],
      answer: 'basic',
      explainEn: '<strong>Basic</strong> = very simple with only the bare minimum.',
      explainPt: '<strong>Basic</strong> = muito simples / básico.'
    },
    {
      id: 'u2_bk_h9', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: 'SB_BK', type: 'mcq',
      prompt: 'The beach was so _____ in August that we couldn’t find space for our towels!',
      options: ['crowded', 'foggy', 'basic', 'helpful'],
      answer: 'crowded',
      explainEn: '<strong>Crowded</strong> = full of too many people!',
      explainPt: '<strong>Crowded</strong> = lotado (cheio de gente).'
    },
    {
      id: 'u2_bk_h10', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: 'SB_BK', type: 'mcq',
      prompt: 'Choose the odd one out (Revise & Check 1&2, SB p. 21):',
      options: ['noisy', 'windy', 'foggy', 'sunny'],
      answer: 'noisy',
      explainEn: 'Windy, foggy, and sunny describe <strong>weather</strong>; <strong>noisy</strong> describes sound/places!',
      explainPt: 'Windy, foggy e sunny são sobre o tempo/clima; <strong>noisy</strong> (barulhento) não!'
    },
    {
      id: 'u2_bk_h11', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: 'SB_BK', type: 'mcq',
      prompt: 'Choose the odd one out (Revise & Check 1&2, SB p. 21):',
      options: ['luxurious', 'basic', 'dirty', 'uncomfortable'],
      answer: 'luxurious',
      explainEn: 'Basic, dirty, and uncomfortable are negative hotel adjectives; <strong>luxurious</strong> is positive!',
      explainPt: 'Basic, dirty e uncomfortable são negativos; <strong>luxurious</strong> (luxuoso) é positivo!'
    },
    {
      id: 'u2_bk_h12', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: 'SB_BK', type: 'mcq',
      prompt: 'Showing interest (SB p. 16): A: “I lost my phone on the first day.”  B: “Really? How _____!”',
      options: ['awful', 'fantastic', 'great', 'delicious'],
      answer: 'awful',
      explainEn: 'To react to bad news politely, say <strong>“Oh no! What a pity!”</strong> or <strong>“Really? How awful!”</strong>',
      explainPt: 'Para reagir a uma notícia ruim: <strong>How awful!</strong> (Que horrível!).'
    },
    {
      id: 'u2_bk_h13', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: 'SB_BK', type: 'mcq',
      prompt: 'How did you travel to Cork? — We went _____ bus.',
      options: ['by', 'in', 'with', 'at'],
      answer: 'by',
      explainEn: 'Mode of transport (no "the/a") takes <strong>by</strong>: <strong>by bus, by car, by plane, by train</strong>!',
      explainPt: 'Meio de transporte (sem "the/a") usa <strong>by</strong>: by bus, by car, by plane!'
    },
    {
      id: 'u2_bk_h14', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: 'SB_BK', type: 'mcq',
      prompt: 'It was a 5-star resort with a huge pool and spa — really _____!',
      options: ['luxurious', 'basic', 'foggy', 'crowded'],
      answer: 'luxurious',
      explainEn: '5-star comfort and high quality = <strong>luxurious</strong>.',
      explainPt: '<strong>Luxurious</strong> = luxuoso.'
    },
    {
      id: 'u2_bk_h15', category: 'holidays_verbs', categoryLabel: 'Holidays & Verb Phrases', exam: 'SB_BK', type: 'mcq',
      prompt: 'The receptionists gave us maps and called a taxi for us. They were so _____!',
      options: ['helpful', 'unfriendly', 'crowded', 'basic'],
      answer: 'helpful',
      explainEn: 'Willing to help you kindly = <strong>helpful</strong> (opposite: <em>unhelpful</em>).',
      explainPt: '<strong>Helpful</strong> = prestativo(a) / atencioso(a).'
    },
    {
      id: 'u2_bk_p1', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'SB_BK', type: 'mcq',
      prompt: 'The Eiffel Tower is _____ Paris. (Booklet 2A)',
      options: ['in', 'at', 'on', 'to'],
      answer: 'in',
      explainEn: 'Cities take <strong>in</strong>: <strong>in Paris</strong>.',
      explainPt: 'Cidades usam sempre <strong>in</strong>.'
    },
    {
      id: 'u2_bk_p2', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'SB_BK', type: 'mcq',
      prompt: 'We had lunch _____ the balcony looking at the sea. (Booklet 2B)',
      options: ['on', 'in', 'at', 'by'],
      answer: 'on',
      explainEn: 'Open flat surface → <strong>on the balcony</strong>!',
      explainPt: 'Superfície aberta → <strong>on the balcony</strong>!'
    },
    {
      id: 'u2_bk_p3', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'SB_BK', type: 'mcq',
      prompt: 'Her birthday is _____ 5th September. (Booklet 2B)',
      options: ['on', 'in', 'at', 'by'],
      answer: 'on',
      explainEn: 'Exact date → <strong>on 5th September</strong>.',
      explainPt: 'Data exata → <strong>on 5th September</strong>.'
    },
    {
      id: 'u2_bk_p4', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'SB_BK', type: 'mcq',
      prompt: 'They met _____ 7 p.m. outside the cinema. (Booklet 2B)',
      options: ['at', 'on', 'in', 'to'],
      answer: 'at',
      explainEn: 'Exact clock time → <strong>at 7 p.m.</strong>',
      explainPt: 'Hora exata → <strong>at 7 p.m.</strong>'
    },
    {
      id: 'u2_bk_p5', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'SB_BK', type: 'mcq',
      prompt: 'Verb + Preposition (SB p. 154): “I hate waiting _____ people who are late.”',
      options: ['for', 'to', 'at', 'about'],
      answer: 'for',
      explainEn: 'Always <strong>wait for</strong> somebody/something!',
      explainPt: 'Esperar por alguém = sempre <strong>wait for</strong>!'
    },
    {
      id: 'u2_bk_p6', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'SB_BK', type: 'mcq',
      prompt: 'Verb + Preposition (SB p. 154): “What are you doing at the weekend? — It depends _____ the weather.”',
      options: ['on', 'of', 'in', 'at'],
      answer: 'on',
      explainEn: 'Always <strong>depend on</strong> (NEVER "depend of"!).',
      explainPt: 'Pegadinha para brasileiros! Depender de = <strong>depend on</strong> (nunca "depend of"!).'
    },
    {
      id: 'u2_bk_p7', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'SB_BK', type: 'mcq',
      prompt: 'Verb + Preposition (SB p. 154): “Who is going to pay _____ the meal?”',
      options: ['for', 'to', 'on', 'about'],
      answer: 'for',
      explainEn: 'Always <strong>pay for</strong> something (<em>pay for the meal / pay for the tickets</em>).',
      explainPt: 'Pagar por algo = <strong>pay for</strong>!'
    },
    {
      id: 'u2_bk_p8', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'SB_BK', type: 'mcq',
      prompt: 'Verb + Preposition (SB p. 154): “I don’t spend much money _____ clothes.”',
      options: ['on', 'in', 'for', 'at'],
      answer: 'on',
      explainEn: 'Collocation: <strong>spend money on</strong> something!',
      explainPt: 'Gastar dinheiro com algo = <strong>spend money on</strong>!'
    },
    {
      id: 'u2_bk_p9', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'SB_BK', type: 'mcq',
      prompt: 'Verb + Preposition (SB p. 154): “Don’t worry _____ the exam! It isn’t very hard.”',
      options: ['about', 'of', 'for', 'on'],
      answer: 'about',
      explainEn: 'Always <strong>worry about</strong> something!',
      explainPt: 'Preocupar-se com = <strong>worry about</strong>!'
    },
    {
      id: 'u2_bk_p10', category: 'in_on_at', categoryLabel: 'Prepositions: in / on / at', exam: 'SB_BK', type: 'mcq',
      prompt: 'Verb + Preposition (SB p. 154): “I’m sorry, but I really don’t agree _____ you.”',
      options: ['with', 'to', 'on', 'for'],
      answer: 'with',
      explainEn: 'Always <strong>agree with</strong> a person!',
      explainPt: 'Concordar com alguém = <strong>agree with</strong>!'
    },

    // ---------- EXTRA BOOKLET STRESS (5 Qs) ----------
    { id: 'u2_bk_st1', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: 'SB_BK', type: 'stress', word: 'imagine', syllables: ['i', 'ma', 'gine'], stressIndex: 1, explainEn: '2nd syllable stressed: i-<strong>MA</strong>-gine.', explainPt: '2ª sílaba forte: i-<strong>MA</strong>-gine.' },
    { id: 'u2_bk_st2', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: 'SB_BK', type: 'stress', word: 'salad', syllables: ['sa', 'lad'], stressIndex: 0, explainEn: '1st syllable stressed: <strong>SA</strong>-lad.', explainPt: '1ª sílaba forte: <strong>SA</strong>-lad.' },
    { id: 'u2_bk_st3', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: 'SB_BK', type: 'stress', word: 'album', syllables: ['al', 'bum'], stressIndex: 0, explainEn: '1st syllable stressed: <strong>AL</strong>-bum.', explainPt: '1ª sílaba forte: <strong>AL</strong>-bum.' },
    { id: 'u2_bk_st4', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: 'SB_BK', type: 'stress', word: 'interview', syllables: ['in', 'ter', 'view'], stressIndex: 0, explainEn: '1st syllable stressed: <strong>IN</strong>-ter-view.', explainPt: '1ª sílaba forte: <strong>IN</strong>-ter-view.' },
    { id: 'u2_bk_st5', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: 'SB_BK', type: 'stress', word: 'musician', syllables: ['mu', 'si', 'cian'], stressIndex: 1, explainEn: '2nd syllable stressed: mu-<strong>SI</strong>-cian.', explainPt: '2ª sílaba forte: mu-<strong>SI</strong>-cian.' }
  ],

  // ==================== READING LAB (File Test 2A + Student's Book 2A) ====================
  readings: [
    {
      id: 'perfect_picture',
      title: 'The Perfect Picture (Sakura in Tokyo)',
      badge: 'Official File Test 2A Reading (15 pts)',
      subtitle: 'Read the exact article from your File Test 2A PDF and answer all 15 exam questions!',
      glossary: {
        'wedding': { en: 'a marriage ceremony and party', pt: 'casamento (cerimônia)' },
        'cherry blossom': { en: 'light pink flowers that bloom on cherry trees in spring', pt: 'flor de cerejeira (sakura)' },
        'checked into': { en: 'registered and arrived at a hotel', pt: 'fez check-in no hotel' },
        'picnics': { en: 'meals eaten outside in a park on a blanket', pt: 'piqueniques' },
        'Couples': { en: 'two people who are in a romantic relationship', pt: 'casais' },
        'disaster': { en: 'something that went very badly', pt: 'desastre' },
        'laughing': { en: 'making happy sounds when something is funny', pt: 'rindo' },
        'unusual': { en: 'different from normal; interesting and uncommon', pt: 'incomum / diferente' }
      },
      paragraphs: [
        {
          speaker: 'Discovering Sakura',
          text: 'Last autumn I was helping my sister to find a photographer for her [[wedding]]. I was looking at wedding photographs online when I saw my first sakura picture. Sakura, or [[cherry blossom]], are light pink flowers that arrive in spring on cherry trees. The flowers are very beautiful, and very popular in wedding photos in Japan. In fact, the sakura flowers are very popular with everyone in Japan.'
        },
        {
          speaker: 'Planning the Trip to Tokyo',
          text: 'After my sister’s wedding, I needed a quiet holiday. I decided to visit Tokyo and see the cherry blossom. I booked a week in a hotel at the end of April. I bought a new camera and searched online for the best places to look at the trees. I arrived safely and [[checked into]] my clean, comfortable hotel. I slept well and got ready for my first day of sakura photography.'
        },
        {
          speaker: 'A Crowded First Day',
          text: 'Then the problems started. Although it was morning, when I arrived at Inokashira Park it was already very busy. Large families were having [[picnics]]. [[Couples]] were on dates. I couldn’t get near to the trees. My pictures were a [[disaster]]. At the end of the day, I went back to my hotel feeling quite sad. But when I was looking at my photos that evening, I found one picture of a little boy looking at the flowers. He was [[laughing]]. It was a great picture.'
        },
        {
          speaker: 'The Best Photos of All',
          text: 'The next day I returned to Inokashira Park but this time I only took pictures of people. I spoke to people who I thought looked interesting – people with colourful hats, or [[unusual]] hair, or nice faces – and I asked to take their picture with the flowers. I had fun and I met lots of friendly people. Now when I look at my sakura pictures, I remember the cherry blossom but I also remember the stories.'
        }
      ],
      sets: {
        '2A': {
          label: 'File Test 2A (15 pts)',
          mcq: [
            { id: 'u2r1', prompt: '1. What was the writer doing when he saw a sakura photo for the first time?', options: ['A: Booking a hotel in Tokyo', 'B: Looking at wedding photographs online', 'C: Having a picnic in a park', 'D: Buying a new camera in a shop'], answer: 'B: Looking at wedding photographs online', quote: 'I was looking at wedding photographs online when I saw my first sakura picture.', explainEn: 'He was <strong>looking at wedding photographs online</strong> while helping his sister.', explainPt: 'Ele estava vendo fotos de casamento online.' },
            { id: 'u2r2', prompt: '2. What do sakura flowers look like?', options: ['A: Bright yellow flowers on tall grass', 'B: Light pink flowers on cherry trees', 'C: Large red roses in gardens', 'D: Dark blue flowers in winter'], answer: 'B: Light pink flowers on cherry trees', quote: 'Sakura, or cherry blossom, are light pink flowers that arrive in spring on cherry trees.', explainEn: 'Sakura are <strong>light pink flowers</strong> on cherry trees.', explainPt: 'São flores rosa-claro nas cerejeiras.' },
            { id: 'u2r3', prompt: '3. What did the writer buy before he travelled to Japan?', options: ['A: A colourful hat', 'B: A new camera', 'C: A guidebook about parks', 'D: Two plane tickets for his sister'], answer: 'B: A new camera', quote: 'I bought a new camera and searched online for the best places to look at the trees.', explainEn: 'Before flying to Tokyo, he bought <strong>a new camera</strong>.', explainPt: 'Ele comprou uma câmera nova.' },
            { id: 'u2r4', prompt: '4. How did the writer sleep in Tokyo?', options: ['A: Very badly because it was noisy', 'B: He slept well in his clean, comfortable hotel', 'C: He couldn’t sleep because of jet lag', 'D: The article doesn’t mention his hotel'], answer: 'B: He slept well in his clean, comfortable hotel', quote: 'checked into my clean, comfortable hotel. I slept well', explainEn: 'He says clearly: <strong>“I slept well.”</strong>', explainPt: 'Ele dormiu bem no hotel limpo e confortável.' },
            { id: 'u2r5', prompt: '5. Which picture did the writer think was great on the first evening?', options: ['A: A picture of couples having a picnic', 'B: A picture of a little boy looking at the flowers and laughing', 'C: A picture of an empty park at sunrise', 'D: A picture of his sister’s wedding'], answer: 'B: A picture of a little boy looking at the flowers and laughing', quote: 'one picture of a little boy looking at the flowers. He was laughing. It was a great picture.', explainEn: 'He loved the photo of <strong>a little boy looking at the flowers and laughing</strong>!', explainPt: 'Ele adorou a foto de um garotinho olhando as flores e rindo.' }
          ],
          tf: [
            { id: 'u2rt1', prompt: '1. The writer helped his sister with her birthday party.', answer: 'False', explainEn: '<strong>False!</strong> He helped his sister find a photographer for her <em>wedding</em>.', explainPt: 'Falso! Foi para o casamento (wedding), não aniversário.' },
            { id: 'u2rt2', prompt: '2. Cherry blossom flowers arrive in spring.', answer: 'True', explainEn: '<strong>True!</strong> "light pink flowers that arrive in spring".', explainPt: 'Verdadeiro! Elas chegam na primavera (spring).' },
            { id: 'u2rt3', prompt: '3. The writer wanted a busy, noisy holiday.', answer: 'False', explainEn: '<strong>False!</strong> "I needed a <em>quiet</em> holiday."', explainPt: 'Falso! Ele queria férias calmas (quiet holiday).' },
            { id: 'u2rt4', prompt: '4. The writer stayed in Tokyo for two weeks.', answer: 'False', explainEn: '<strong>False!</strong> "I booked <em>a week</em> in a hotel at the end of April."', explainPt: 'Falso! Ele reservou 1 semana, não 2.' },
            { id: 'u2rt5', prompt: '5. Inokashira Park was crowded.', answer: 'True', explainEn: '<strong>True!</strong> "it was already very busy. Large families were having picnics. Couples were on dates."', explainPt: 'Verdadeiro! Estava lotado.' },
            { id: 'u2rt6', prompt: '6. The writer was not happy with his pictures on the first day.', answer: 'True', explainEn: '<strong>True!</strong> "My pictures were a disaster... feeling quite sad."', explainPt: 'Verdadeiro! Ele achou as fotos um desastre e voltou triste.' },
            { id: 'u2rt7', prompt: '7. On the second day, the writer went to a new place.', answer: 'False', explainEn: '<strong>False!</strong> "The next day I <em>returned to Inokashira Park</em>."', explainPt: 'Falso! Ele voltou ao mesmo parque (Inokashira Park).' },
            { id: 'u2rt8', prompt: '8. The writer met many friendly people.', answer: 'True', explainEn: '<strong>True!</strong> "I had fun and I met lots of friendly people."', explainPt: 'Verdadeiro!' },
            { id: 'u2rt9', prompt: '9. On the second day, the writer only photographed trees with no people.', answer: 'False', explainEn: '<strong>False!</strong> "this time I <em>only took pictures of people</em>."', explainPt: 'Falso! No segundo dia ele só fotografou pessoas.' },
            { id: 'u2rt10', prompt: '10. Sakura flowers are popular in wedding photos in Japan.', answer: 'True', explainEn: '<strong>True!</strong> "very popular in wedding photos in Japan."', explainPt: 'Verdadeiro!' }
          ]
        }
      }
    },
    {
      id: 'stuart_alps',
      title: 'OMG! Where’s My Phone? (Stuart in the Alps)',
      badge: 'Student’s Book 2A Reading (p. 15)',
      subtitle: 'Read Stuart’s real holiday story from the Student’s Book and check your understanding!',
      glossary: {
        'climbed': { en: 'walked or moved up a mountain', pt: 'escalou / subiu (a montanha)' },
        'in the distance': { en: 'far away, visible from a long way off', pt: 'ao longe / à distância' },
        'on your own': { en: 'alone, without anyone else', pt: 'sozinho(a)' },
        'spent': { en: 'passed time doing something (past of spend)', pt: 'passou (tempo)' },
        'pocket': { en: 'small cloth bag sewn into a jacket or trousers', pt: 'bolso' }
      },
      paragraphs: [
        {
          speaker: 'Climbing the Mountain',
          text: 'Last year, I went on holiday to the Alps with a group of friends. One day, we [[climbed]] a mountain – well, it wasn’t really a climb, but it was a long walk – and it took about two hours to get to the top. When we got there, we had lunch. The view was amazing – we could see the sea [[in the distance]]. We took photos and just sat in the sun for a while.'
        },
        {
          speaker: 'The Missing Phone!',
          text: 'Then we went down again, and when we got back to the car, I wanted to take another photo, but I couldn’t find my phone – it wasn’t in my bag. I thought, “Oh no! It’s probably at the top of the mountain, where we had lunch.” I decided the only thing to do was to go back up the mountain to get it, because I didn’t want to leave my phone up there. My friends said, “OK, but you can’t go [[on your own]],” so in the end we all went up again, which was another two hours.'
        },
        {
          speaker: 'The Embarrassing Surprise',
          text: 'When we got to the top we [[spent]] about half an hour looking for the phone, but we couldn’t find it anywhere. Then it started to get colder – it was now late afternoon – so I took my jacket out of my bag, and… my phone was in my jacket [[pocket]]! I felt terrible, and really stupid! My friends were very nice about it, but they never let me forget it!'
        }
      ],
      sets: {
        'SB2A': {
          label: 'Student’s Book 2A (8 Qs)',
          mcq: [
            { id: 'u2s1', prompt: '1. How long did it take Stuart and his friends to walk to the top the first time?', options: ['A: Half an hour', 'B: About two hours', 'C: Three hours', 'D: All day'], answer: 'B: About two hours', quote: 'it took about two hours to get to the top.', explainEn: 'It took <strong>about two hours</strong> each way!', explainPt: 'Levou cerca de duas horas para chegar ao topo.' },
            { id: 'u2s2', prompt: '2. Why did all his friends walk back up the mountain with him?', options: ['A: Because they wanted to have dinner there', 'B: Because they didn’t want him to go on his own', 'C: Because one of them also lost a camera', 'D: Because they forgot their jackets'], answer: 'B: Because they didn’t want him to go on his own', quote: 'My friends said "OK, but you can’t go on your own", so in the end we all went up again', explainEn: 'They didn’t want Stuart to go <strong>on his own</strong> (alone).', explainPt: 'Eles não quiseram deixá-lo subir sozinho.' },
            { id: 'u2s3', prompt: '3. Where did Stuart finally find his phone?', options: ['A: Inside his car', 'B: Under a rock near lunch', 'C: In his jacket pocket inside his bag', 'D: In his friend’s backpack'], answer: 'C: In his jacket pocket inside his bag', quote: 'I took my jacket out of my bag, and... my phone was in my jacket pocket!', explainEn: 'It was inside his <strong>jacket pocket</strong> the whole time!', explainPt: 'Estava no bolso da jaqueta dentro da mochila o tempo todo!' },
            { id: 'u2s4', prompt: '4. How did his friends react when he found the phone?', options: ['A: They were very angry and shouted', 'B: They were very nice, though they never let him forget it', 'C: They left him on the mountain', 'D: They made him pay for dinner'], answer: 'B: They were very nice, though they never let him forget it', quote: 'My friends were very nice about it, but they never let me forget it!', explainEn: 'They were <strong>very nice</strong> about it (just teased him forever!).', explainPt: 'Foram muito legais, mas nunca o deixam esquecer a história!' }
          ],
          tf: [
            { id: 'u2st1', prompt: '1. Stuart went to the Alps with his family.', answer: 'False', explainEn: '<strong>False!</strong> He went with a group of <em>friends</em>.', explainPt: 'Falso! Foi com um grupo de amigos.' },
            { id: 'u2st2', prompt: '2. They could see the sea from the top of the mountain.', answer: 'True', explainEn: '<strong>True!</strong> "we could see the sea in the distance."', explainPt: 'Verdadeiro!' },
            { id: 'u2st3', prompt: '3. They spent about half an hour searching at the top.', answer: 'True', explainEn: '<strong>True!</strong> "we spent about half an hour looking for the phone."', explainPt: 'Verdadeiro!' },
            { id: 'u2st4', prompt: '4. It started to get warmer in the late afternoon.', answer: 'False', explainEn: '<strong>False!</strong> "it started to get <em>colder</em>."', explainPt: 'Falso! Começou a ficar mais frio (colder).' }
          ]
        }
      }
    }
  ],

  // ==================== WRITING LAB (Official File Test 2A Writing!) ====================
  writing: {
    badge: 'FILE TEST 2A WRITING · 100–150 WORDS',
    title: 'Write a short essay about a holiday you really enjoyed',
    checklist: [
      '1. <strong>Where did you go on holiday?</strong> (use <em>in</em> + city/country)',
      '2. <strong>Who did you go with?</strong> (friends, family, partner)',
      '3. <strong>How did you travel?</strong> (<em>by plane, by train, by car</em>)',
      '4. <strong>What activities did you do?</strong> (Past Simple & Past Continuous + connectors <em>so, because, but, although</em>!)',
      '5. <strong>What was the weather like?</strong> (<em>sunny, warm, windy, cloudy</em>)'
    ],
    starters: [
      'I travelled to ',
      'Last summer, I went on holiday with ',
      'We went by plane and stayed in ',
      'Although the weather was ',
      'Every morning we went sightseeing, and in the afternoon ',
      'One day, while we were walking ',
      'We had a fantastic time because '
    ],
    modelTitle: 'View model essay — A holiday I enjoyed (128 words)',
    modelParagraphs: [
      'I travelled to Galway in the west of Ireland last summer with two friends from my English school. We went by bus from Dublin and stayed in a comfortable hostel near the city centre for the weekend.',
      'Although it was quite windy on Saturday morning, the afternoon was warm and sunny, so we went sightseeing along the river and took lots of photos. On Sunday, we hired bicycles and cycled near the coast. While we were having lunch in a cosy pub, a live band started playing traditional Irish music!',
      'We also bought some souvenirs and met really friendly local people. We had a wonderful time because the city was lively, beautiful, and full of music.'
    ]
  },

  // ==================== 40 UNIT 2 FLASHCARDS ====================
  flashcards: [
    // -ed Sounds
    { id: 'u2fc1', deck: 'ed_sounds', front: '-ed = /ɪd/ (extra syllable!)', backEn: 'ONLY when base verb ends in T or D', backPt: 'SÓ depois de som de T ou D (ganha sílaba extra!)', example: 'wanted, needed, started, rented, decided, invited', tag: '-ed Sounds' },
    { id: 'u2fc2', deck: 'ed_sounds', front: '-ed = /t/ (tie — NO extra syllable)', backEn: 'After voiceless sounds (no throat vibration): p, k, f, s, sh, ch', backPt: 'Garganta NÃO vibra (p, k, f, s, sh, ch) → som de /t/ seco!', example: 'worked, asked, booked, stopped, missed, watched, laughed', tag: '-ed Sounds' },
    { id: 'u2fc3', deck: 'ed_sounds', front: '-ed = /d/ (dog — NO extra syllable)', backEn: 'After vowels & voiced sounds (throat vibrates!): b, g, l, m, n, r, v, z', backPt: 'Garganta VIBRA (vogais e l, m, n, r, v...) → som de /d/!', example: 'called, arrived, lived, played, stayed, phoned, happened', tag: '-ed Sounds' },
    { id: 'u2fc4', deck: 'ed_sounds', front: 'worked / asked / booked', backEn: 'All end in /t/ (1 syllable — NEVER "work-ed"!)', backPt: 'Todas terminam em /t/ seco (sem falar o "e"!)', example: 'I booked a hotel and asked for help.', tag: '-ed = /t/' },
    { id: 'u2fc5', deck: 'ed_sounds', front: 'called / arrived / lived', backEn: 'All end in /d/ (throat vibrates — NO extra syllable)', backPt: 'Todas terminam em /d/ suave', example: 'I arrived at the airport and called my friend.', tag: '-ed = /d/' },
    { id: 'u2fc6', deck: 'ed_sounds', front: 'started / rented / decided', backEn: 'All end in /ɪd/ (+1 extra syllable!)', backPt: 'Todas ganham sílaba extra /ɪd/', example: 'We rented a car and started driving.', tag: '-ed = /ɪd/' },
    { id: 'u2fc7', deck: 'ed_sounds', front: 'read (past) = /red/', backEn: 'Past of "read" sounds like "red" and "said"!', backPt: 'Passado de read fala-se "RED" (igual a said)!', example: 'Yesterday I read a great book.', tag: 'Past Sound' },

    // in / on / at
    { id: 'u2fc8', deck: 'prepositions', front: 'IN (Time)', backEn: 'Years, months, seasons, morning / afternoon / evening', backPt: 'Anos, meses, estações, manhã / tarde / noite (evening)', example: 'in 2026 · in May · in winter · in the morning', tag: 'in / on / at' },
    { id: 'u2fc9', deck: 'prepositions', front: 'ON (Time)', backEn: 'Days of the week, exact dates, special days, Friday night', backPt: 'Dias da semana, datas exatas, dia + período', example: 'on Monday · on 7th May · on my birthday · on Friday night', tag: 'in / on / at' },
    { id: 'u2fc10', deck: 'prepositions', front: 'AT (Time)', backEn: 'Exact clock times + at night, at the weekend, at Christmas', backPt: 'Horas exatas + at night, at the weekend, at Christmas', example: 'at 6 o’clock · at night · at the weekend', tag: 'in / on / at' },
    { id: 'u2fc11', deck: 'prepositions', front: 'IN (Place)', backEn: 'Countries, cities, rooms, buildings, park, car / taxi', backPt: 'Países, cidades, cômodos, parque, carro / táxi', example: 'in Rome · in the kitchen · in a car', tag: 'in / on / at' },
    { id: 'u2fc12', deck: 'prepositions', front: 'ON (Place)', backEn: 'Surfaces (wall, table, balcony, floor) + bus, train, plane, bike', backPt: 'Superfícies (parede, mesa, sacada) + ônibus, trem, avião, bike', example: 'on the balcony · on the train · on the bus', tag: 'in / on / at' },
    { id: 'u2fc13', deck: 'prepositions', front: 'AT (Place)', backEn: 'Exact point: bus stop, airport, station · home, work, school, university', backPt: 'Ponto exato (ponto de ônibus, aeroporto) · home, work, school', example: 'at the bus stop · at the airport · at home · at work', tag: 'in / on / at' },
    { id: 'u2fc14', deck: 'prepositions', front: 'arrive IN ≠ arrive AT', backEn: 'Arrive IN city/country · Arrive AT airport/hotel/station (NEVER "to"!)', backPt: 'Chegar EM cidade/país (in) · Chegar NO aeroporto/hotel (at)', example: 'We arrived in Paris. We arrived at the bus stop.', tag: 'Exam Trap!' },
    { id: 'u2fc15', deck: 'prepositions', front: 'depend ON / wait FOR / pay FOR / worry ABOUT', backEn: 'Must-know verb + preposition pairs (SB p. 154)', backPt: 'Depender de (on) / esperar (for) / pagar (for) / preocupar-se (about)', example: 'It depends on the weather. Wait for me!', tag: 'Verbs + Prep' },

    // Connectors
    { id: 'u2fc16', deck: 'connectors', front: 'because', backEn: 'Introduces a REASON (answers "Why?")', backPt: 'Porque (motivo / causa)', example: 'Amal doesn’t eat meat because he’s a vegetarian.', tag: 'Connector 2C' },
    { id: 'u2fc17', deck: 'connectors', front: 'so', backEn: 'Introduces a RESULT (what happened next)', backPt: 'Então / por isso (resultado)', example: 'It was a nice day, so we went to the beach.', tag: 'Connector 2C' },
    { id: 'u2fc18', deck: 'connectors', front: 'but', backEn: 'Shows CONTRAST in the middle of a sentence', backPt: 'Mas (contraste no meio da frase)', example: 'I invited Ian, but he didn’t want to come.', tag: 'Connector 2C' },
    { id: 'u2fc19', deck: 'connectors', front: 'although', backEn: 'Shows CONTRAST at the start or middle (NEVER with "but"!)', backPt: 'Embora / apesar de (nunca junto com "but"!)', example: 'Although it was late, we weren’t tired.', tag: 'Connector 2C' },
    { id: 'u2fc20', deck: 'connectors', front: 'Then / After that', backEn: 'Links the next action in a story (NEVER "After," alone!)', backPt: 'Então / Depois disso', example: 'I got dressed. After that, I made coffee.', tag: 'Sequencer 2C' },
    { id: 'u2fc21', deck: 'connectors', front: 'Suddenly', backEn: 'Something fast and unexpected happens!', backPt: 'De repente', example: 'Suddenly, a man ran across the road!', tag: 'Sequencer 2C' },
    { id: 'u2fc22', deck: 'connectors', front: 'The next day / Two minutes later', backEn: 'Moves a story forward in time', backPt: 'No dia seguinte / Dois minutos depois', example: 'The next day, Jamie phoned Hannah.', tag: 'Sequencer 2C' },

    // Holidays & Verbs
    { id: 'u2fc23', deck: 'holidays', front: 'go abroad / go away', backEn: 'Go to another country / leave home for a short trip', backPt: 'Ir para o exterior / viajar por uns dias', example: 'You need a passport to go abroad.', tag: 'Holidays 2A' },
    { id: 'u2fc24', deck: 'holidays', front: 'go sightseeing / sunbathe', backEn: 'Visit famous tourist places / lie in the sun', backPt: 'Fazer passeio turístico / tomar sol', example: 'We went sightseeing and sunbathed.', tag: 'Holidays 2A' },
    { id: 'u2fc25', deck: 'holidays', front: 'book flights / buy souvenirs', backEn: 'Reserve plane tickets / buy trip gifts', backPt: 'Reservar voos / comprar lembrancinhas', example: 'They booked their flights online.', tag: 'Holidays 2A' },
    { id: 'u2fc26', deck: 'holidays', front: 'rent ≠ hire', backEn: 'Rent flat/apartment (long) · Hire bike/skis (short) · Car = both', backPt: 'Alugar (rent = imóvel · hire = bike/curto)', example: 'We rented an apartment and hired bikes.', tag: 'Holidays 2A' },
    { id: 'u2fc27', deck: 'holidays', front: 'spend time / spend money', backEn: 'Pass time somewhere / use money', backPt: 'Passar tempo / gastar dinheiro', example: 'I spend most of my time at the beach.', tag: 'Holidays 2A' },
    { id: 'u2fc28', deck: 'holidays', front: 'crowded / noisy / basic', backEn: 'Full of people / loud / very simple', backPt: 'Lotado / barulhento / básico', example: 'The park was crowded, and the hotel was basic.', tag: 'Adjectives 2A' },
    { id: 'u2fc29', deck: 'holidays', front: 'luxurious / helpful / delicious', backEn: '5-star luxury / kind & assisting / tasty food', backPt: 'Luxuoso / prestativo / delicioso', example: 'The food was delicious and the staff were helpful.', tag: 'Adjectives 2A' },
    { id: 'u2fc30', deck: 'holidays', front: 'be in a hurry', backEn: 'Need to go fast because you are late', backPt: 'Estar com pressa', example: 'She was driving fast because she was in a hurry.', tag: 'Verbs 2C' },
    { id: 'u2fc31', deck: 'holidays', front: 'run across / drive along the road', backEn: 'Cross street running / go down street by car', backPt: 'Atravessar correndo / dirigir pela rua', example: 'A man ran across the road.', tag: 'Verbs 2C' },
    { id: 'u2fc32', deck: 'holidays', front: 'invite somebody to dinner', backEn: 'Ask someone to join you for dinner', backPt: 'Convidar alguém para jantar', example: 'Jamie invited Hannah to dinner.', tag: 'Verbs 2C' },

    // Past Verbs & Grammar
    { id: 'u2fc33', deck: 'past_verbs', front: 'buy → bought · think → thought', backEn: 'Both rhyme with "saw" (/ɔː/)!', backPt: 'Comprou / pensou (mesmo som de "saw"!)', example: 'Last year they bought a new house.', tag: 'Irregulars' },
    { id: 'u2fc34', deck: 'past_verbs', front: 'break → broke · drive → drove', backEn: 'Irregular past forms', backPt: 'Quebrou / dirigiu', example: 'Our car broke down while we drove north.', tag: 'Irregulars' },
    { id: 'u2fc35', deck: 'past_verbs', front: 'find → found · lose → lost', backEn: 'Opposite irregular verbs', backPt: 'Encontrou ≠ perdeu', example: 'Mel lost her passport, and two children found it!', tag: 'Irregulars' },
    { id: 'u2fc36', deck: 'past_verbs', front: 'feel → felt · leave → left · sleep → slept', backEn: 'Irregular -t group!', backPt: 'Sentiu / saiu / dormiu', example: 'I slept well and left early.', tag: 'Irregulars' },
    { id: 'u2fc37', deck: 'past_verbs', front: 'ring → rang · run → ran · see → saw', backEn: 'Common Unit 2 irregulars', backPt: 'Tocou (telefone) / correu / viu', example: 'I wasn’t studying when you rang.', tag: 'Irregulars' },
    { id: 'u2fc38', deck: 'past_verbs', front: 'can → could / couldn’t', backEn: 'NEVER say "didn’t can"!', backPt: 'Conseguia / não conseguiu (nunca "didn’t can"!)', example: 'I couldn’t find my phone.', tag: 'Grammar 2A' },
    { id: 'u2fc39', deck: 'past_verbs', front: 'What happened? / Who found them?', backEn: 'NO "did" when Who/What is the subject!', backPt: 'SEM "did" quando não tem outra pessoa na pergunta!', example: 'What happened? Who found the passport?', tag: 'Exam Trap!' },
    { id: 'u2fc40', deck: 'past_verbs', front: 'was/were + -ing WHEN + Past Simple', backEn: 'Long background movie + short interruption', backPt: 'Ação longa de fundo + ação curta que interrompeu', example: 'I was walking the dog when I met Paul.', tag: 'Grammar 2B' }
  ],

  // ==================== EXTRA UNIT 2 DICTIONARY WORDS (Dotted Clickable!) ====================
  dictionary: {
    'although': { en: 'even though; used to show a surprising contrast', pt: 'embora / apesar de' },
    'because': { en: 'used to explain the reason why something happened', pt: 'porque (motivo)' },
    'suddenly': { en: 'quickly and unexpectedly', pt: 'de repente' },
    'after that': { en: 'next, following the previous action', pt: 'depois disso' },
    'in a hurry': { en: 'needing to go quickly because you are late', pt: 'com pressa' },
    'sightseeing': { en: 'visiting famous tourist places in a city', pt: 'passeio turístico' },
    'sunbathe': { en: 'sit or lie in the sun to relax or get a tan', pt: 'tomar sol' },
    'sunbathing': { en: 'sitting or lying in the sun on the beach', pt: 'tomando sol' },
    'souvenirs': { en: 'small gifts or objects bought to remember a holiday', pt: 'lembrancinhas de viagem' },
    'luxurious': { en: 'very comfortable, expensive, and high quality', pt: 'luxuoso(a)' },
    'crowded': { en: 'full of too many people', pt: 'lotado(a)' },
    'basic': { en: 'very simple, with only the essential things', pt: 'básico / muito simples' },
    'foggy': { en: 'full of thick white mist that makes it hard to see', pt: 'com neblina' },
    'cloudy': { en: 'with lots of clouds in the sky', pt: 'nublado' },
    'windy': { en: 'with strong wind blowing', pt: 'ventando muito' },
    'helpful': { en: 'kind and willing to help people', pt: 'prestativo(a)' },
    'delicious': { en: 'tasting very good', pt: 'delicioso(a)' },
    'awful': { en: 'very bad or unpleasant', pt: 'horrível / péssimo' },
    'balcony': { en: 'a small outdoor platform attached to an upper floor of a building', pt: 'sacada / varanda' },
    'driving test': { en: 'official exam to get a licence to drive a car', pt: 'prova de direção (CNH)' },
    'vegetarian': { en: 'a person who does not eat meat or fish', pt: 'vegetariano(a)' },
    'motorway': { en: 'a wide fast highway for long-distance traffic', pt: 'rodovia / autoestrada' },
    'broke down': { en: 'stopped working (a car or machine)', pt: 'quebrou / deu pane' },
    'reservation': { en: 'an arrangement made in advance to keep a hotel room or table', pt: 'reserva' },
    'flights': { en: 'journeys made by aeroplane', pt: 'voos' },
    'booked': { en: 'reserved in advance (flights, hotel, tickets)', pt: 'reservou' },
    'hired': { en: 'paid to use something for a short time (bike, skis, car)', pt: 'alugou (curto prazo)' },
    'rented': { en: 'paid to use a flat, apartment, or car', pt: 'alugou' },
    'purse': { en: 'a small bag for carrying money, cards, and coins', pt: 'carteira / bolsa pequena' },
    'wedding': { en: 'a marriage ceremony and celebration', pt: 'casamento' },
    'cherry blossom': { en: 'light pink spring flowers on cherry trees (sakura)', pt: 'flor de cerejeira' },
    'disaster': { en: 'something that goes completely wrong', pt: 'desastre' },
    'picnics': { en: 'meals eaten outdoors in a park', pt: 'piqueniques' },
    'couples': { en: 'two people who are in a romantic relationship', pt: 'casais' },
    'unusual': { en: 'different from normal; uncommon', pt: 'incomum / diferente' },
    'argument': { en: 'an angry disagreement between people', pt: 'discussão / briga' },
    'thief': { en: 'a person who steals things', pt: 'ladrão' },
    'brake': { en: 'the pedal in a car that makes it stop', pt: 'freio' },
    'pocket': { en: 'small sewn bag inside a jacket or trousers', pt: 'bolso' },
    'climbed': { en: 'walked or moved up a mountain', pt: 'escalou / subiu' },
    'on your own': { en: 'alone, by yourself', pt: 'sozinho(a)' },
    'rang': { en: 'made a ringing sound or called by phone (past of ring)', pt: 'tocou / ligou' },
    'failed': { en: 'did not pass an exam or test', pt: 'reprovou' },
    'public holiday': { en: 'a national holiday when schools and most offices close', pt: 'feriado nacional' },
    'campsite': { en: 'an outdoor area where people stay in tents', pt: 'camping' },
    'coast': { en: 'the land right next to the sea', pt: 'costa / litoral' },
    'hostel': { en: 'a cheaper place for travellers to stay, often with shared rooms', pt: 'albergue / hostel' },
    'lively': { en: 'full of energy, activity, and excitement', pt: 'animado(a) / agitado(a)' },
    'depends on': { en: 'is decided or influenced by something', pt: 'depende de' },
    'worry about': { en: 'feel anxious or nervous about something', pt: 'preocupar-se com' },
    'agree with': { en: 'have the same opinion as someone', pt: 'concordar com' }
  }
};
