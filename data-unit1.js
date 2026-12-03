// Complete Unit 1 Study Package (English File 4e Pre-Intermediate File Tests 1A & 1B + NEF Test Booklet)
// 100% English-First with optional PT-BR translations, ALL MCQs have 4 options (A-D)!
window.UNIT1_DATA = {
  id: 'unit1',
  builtin: true,
  badge: 'Unit 1',
  title: 'Unit 1 — Word Order, Present Tenses & Describing People',
  subtitle: 'Student’s Book, Workbook, Practical English 1 & File Tests 1A/1B',

  // ==================== COMPLETE STUDY GUIDE (7 Educational Modules) ====================
  guide: {
    modules: [
      // ==================== MODULE 1: 1A WORD ORDER & VERB PHRASES ====================
      {
        id: 'u1_word_order',
        badge: 'Lesson 1A',
        title: 'How to Make Any Question + Common Verb Phrases',
        titlePt: 'Como Fazer Qualquer Pergunta em Inglês + Verbos Comuns (1A)',
        subtitle: 'Simple step-by-step guide to English questions (QUASI / ASI), Question Words & Getting to Know You',
        subtitlePt: 'Passo a passo bem fácil de como montar perguntas + todas as palavras de pergunta + vocabulário 1A',
        introEn: 'In Portuguese, you can make a question just by changing your voice ("Você trabalha aqui?"). In English, you MUST change the word order! Good news: there are only TWO simple paths to remember.',
        introPt: 'Em português basta mudar o tom de voz para fazer uma pergunta ("Você mora aqui?"). Em inglês NÃO funciona assim — você precisa seguir a ordem certa das palavras! A boa notícia: só existem 2 caminhos super fáceis.',
        sections: [
          {
            heading: '1. The 2 Easy Paths to Ask Any Question (Step-by-Step)',
            type: 'steps',
            steps: [
              {
                titleEn: 'Path 1 — Questions with BE (am/is/are/was/were) or CAN: Just swap!',
                bodyEn: 'When the sentence uses <strong>be</strong> or <strong>can</strong>, do NOT use <em>do/does/did</em>. Just move <strong>be/can</strong> in front of the person — like flipping two cards.',
                exampleEn: 'You **are** from Brazil. → **Are** you from Brazil?  |  He **can** drive. → **Can** he drive?',
                pt: 'Caminho 1 (verbo BE ou CAN): você NÃO usa do/does/did! Só troca de lugar o verbo com a pessoa, como virar duas cartas: "She is a student" → "Is she a student?"'
              },
              {
                titleEn: 'Path 2 — Questions with ALL other verbs (live, work, like, go, study, have): Call a helper!',
                bodyEn: 'Normal action verbs cannot jump to the front by themselves. They call a helper word (<strong>do / does / did</strong>) and follow the <strong>QUASI</strong> formula: <em>Question word + Auxiliary + Subject + Infinitive</em>.',
                exampleEn: '**Where** (Q) + **do** (A) + **you** (S) + **live** (I)?  |  **What** (Q) + **did** (A) + **you** (S) + **do** (I) yesterday?',
                pt: 'Caminho 2 (todos os outros verbos): verbos normais precisam de um "ajudante" na frente da pessoa! Use <strong>do</strong> (I/you/we/they no presente), <strong>does</strong> (he/she/it no presente) ou <strong>did</strong> (qualquer pessoa no passado).'
              },
              {
                titleEn: 'The Backpack Rule: After DOES or DID, the main verb stays simple!',
                bodyEn: 'Think of <strong>does</strong> and <strong>did</strong> as carrying the heavy backpack (the <em>-s</em> or the <em>past tense</em>). So the main verb stays light in its normal base form!',
                exampleEn: '✅ Where **does** your father **work**? (❌ NOT works)  |  ✅ Where **did** she **learn** English? (❌ NOT learnt)',
                pt: 'Regra da Mochila: o <strong>does</strong> já carrega o "-s" e o <strong>did</strong> já carrega o "passado". Então o verbo principal fica leve, na forma normal! Nunca diga "Where works your father?" nem "did you went?".'
              }
            ]
          },
          {
            heading: '2. Question Words Cheat Table (Learn Every One!)',
            type: 'table',
            headers: ['Question Word', 'Meaning', 'Real-Life Example'],
            rows: [
              ['What ...?', 'Things / jobs / info', '**What** do you do? (= What is your job?)'],
              ['Where ...?', 'Places', '**Where** were you born? / **Where** do you live?'],
              ['When ...?', 'Time / dates', '**When** did you start studying English?'],
              ['Who ...?', 'People', '**Who** do you live with? / **Who** are you talking to?'],
              ['Why ...?', 'Reason', '**Why** are you learning English?'],
              ['Which ...?', 'A small choice', '**Which** school does Tessa go to?'],
              ['How often ...?', 'Frequency', '**How often** do you go to the cinema?'],
              ['How many ...?', 'Countable quantity', '**How many** cups of coffee do you drink a day?'],
              ['What time ...?', 'Exact clock time', '**What time** do you usually get up?'],
              ['What kind of ...?', 'Type / style', '**What kind of** music do you listen to?']
            ],
            notePt: 'Atenção: expressões com 2 ou 3 palavras (How often, How many cups of tea, What time, What kind of music) ficam SEMPRE grudadas no começo da pergunta!'
          },
          {
            heading: '3. Common Verb Phrases (Student’s Book 1A — Getting to Know You)',
            type: 'table',
            headers: ['Verb', 'Words That Go Together', 'Ready-to-Use Question'],
            rows: [
              ['be born', 'in Brazil / in 1998', 'Where were you **born**?'],
              ['live', 'in a house / in a flat / with friends', 'Do you **live** in a house or a flat?'],
              ['have', 'brothers and sisters / pets / lunch', 'Do you **have** any pets?'],
              ['get up / go to bed', 'early / late / at 7.00', 'What time do you usually **get up**?'],
              ['study / speak', 'English / a foreign language', 'Can you **speak** any other languages?'],
              ['listen to', 'music / pop / rock / R&B', 'What kind of music do you **listen to**?'],
              ['watch / read', 'TV series, films / magazines, emails', 'What TV series do you **watch**?'],
              ['do / go', 'do sport, do exercise / go to the cinema', 'Do you **do** any sport or exercise?']
            ],
            notePt: 'Dica para conversar na Irlanda (Student’s Book p. 7): depois de responder, devolva a pergunta dizendo **"And you?"**, **"What about you?"**, ou repetindo a pergunta enfatizando o **YOU** ("Where are YOU from?").'
          },
          {
            heading: '4. Model Dialogue — First Day at English School in Ireland',
            type: 'exampleBox',
            models: [
              {
                badge: 'CONVERSATION MODEL · 1A',
                title: 'Meeting a New Classmate',
                paragraphs: [
                  '**Ana:** Hi! I’m Ana. **Where are you from?**',
                  '**Lucas:** Hi Ana! I’m from Brazil, and I’m living in a flat near the city centre. **What about you?**',
                  '**Ana:** I’m from Poland — I was born in Kraków. **What do you do?**',
                  '**Lucas:** I’m studying English here, and I work part-time in a café. **How often do you** go out at the weekend?',
                  '**Ana:** Usually once a week with friends. **What kind of music do you listen to?**',
                  '**Lucas:** I love rock and indie! **Who do you live with** here in Ireland?'
                ],
                pt: '<strong>Ana:</strong> Oi! Sou a Ana. De onde você é? — <strong>Lucas:</strong> Oi Ana! Sou do Brasil e estou morando num apartamento perto do centro. E você? — <strong>Ana:</strong> Sou da Polônia, nasci em Cracóvia. O que você faz? — <strong>Lucas:</strong> Estou estudando inglês aqui e trabalho meio período num café. Com que frequência você sai no fim de semana? — <strong>Ana:</strong> Geralmente uma vez por semana com amigos. Que tipo de música você ouve? — <strong>Lucas:</strong> Adoro rock e indie! Com quem você mora aqui na Irlanda?'
              }
            ]
          }
        ]
      },

      // ==================== MODULE 2: 1B PRESENT SIMPLE & FREQUENCY ====================
      {
        id: 'u1_present_simple',
        badge: 'Lesson 1B',
        title: 'Present Simple, Spelling (-s/-es) & Frequency Adverbs',
        titlePt: 'Presente Simples, Regra do -S e Advérbios de Frequência (1B)',
        subtitle: 'Talking about routines, habits, facts, likes, and how often you do things',
        subtitlePt: 'Como falar da sua rotina, hábitos, gostos e com que frequência você faz cada coisa',
        introEn: 'Use the Present Simple for things that happen regularly (every day, usually, at weekends) and things that are always or generally true (where you live, what you like, your job).',
        introPt: 'Use o Present Simple para tudo que é rotina (todo dia, geralmente, nos fins de semana) e fatos verdadeiros (onde você mora, o que você gosta, seu trabalho).',
        sections: [
          {
            heading: '1. How to Build Present Simple Sentences (I/You/We/They vs He/She/It)',
            type: 'table',
            headers: ['Form', 'I / You / We / They (Normal)', 'He / She / It (The Special Trio!)'],
            rows: [
              ['Positive (+)', 'I **work** in a café. / We **live** in Dublin.', 'He **works** in a café. / She **lives** in Dublin.'],
              ['Negative (−)', 'I **don’t** like cold weather.', 'He **doesn’t** like cold weather. (NO -s on like!)'],
              ['Question (?)', '**Do** you **speak** Spanish?', '**Does** she **speak** Spanish? (NO -s on speak!)'],
              ['Short Answer', 'Yes, I **do**. / No, I **don’t**.', 'Yes, she **does**. / No, she **doesn’t**.']
            ],
            notePt: 'Lembre do Trio Especial (<strong>He, She, It</strong> — ou o nome de 1 pessoa, como "My brother", "Maria", "My dog"): na frase afirmativa, o verbo ganha <strong>-s / -es</strong>! Na negativa (<strong>doesn’t</strong>) e na pergunta (<strong>Does</strong>), o verbo perde o -s.'
          },
          {
            heading: '2. Exact Spelling Rules for He / She / It (Grammar Bank 1B)',
            type: 'cards',
            items: [
              { en: 'Normal verbs → add -s', defEn: 'Most verbs simply take -s at the end.', exEn: 'work → **works** · live → **lives** · drink → **drinks** · play → **plays**', defPt: 'A maioria dos verbos só ganha -s.', exPt: 'He works from 9 to 5. She plays tennis.', audio: 'works, lives, drinks, plays' },
              { en: 'Consonant + y → -ies', defEn: 'If there is a consonant before -y, change -y to -ies! (Vowel + y just adds -s: plays, buys).', exEn: 'study → **studies** · try → **tries** · carry → **carries** (but play → **plays**!)', defPt: 'Consoante + Y vira -IES (vogal + Y só ganha -S!).', exPt: 'My brother studies English. He tries to eat healthy food.', audio: 'studies, tries, carries, plays' },
              { en: '-ch, -sh, -s, -x → add -es', defEn: 'Verbs ending in hissing sounds take -es (pronounced as an extra syllable /ɪz/).', exEn: 'watch → **watches** · finish → **finishes** · teach → **teaches** · relax → **relaxes**', defPt: 'Terminados em ch, sh, s, x ganham -ES.', exPt: 'José watches a lot of TV. The class finishes at 8.', audio: 'watches, finishes, teaches, relaxes' },
              { en: '3 Irregulars: go, do, have', defEn: 'Memorize these three super common verbs!', exEn: 'go → **goes** · do → **does** · have → **has**', defPt: 'Os 3 especiais que você usa todo dia!', exPt: 'She goes to the gym. My sister has a lot of hobbies.', audio: 'goes, does, has' }
            ]
          },
          {
            heading: '3. Adverbs & Expressions of Frequency (0% to 100%)',
            type: 'table',
            headers: ['Frequency', 'Word / Phrase', 'Where it goes in the sentence'],
            rows: [
              ['100%', '**always**', 'BEFORE main verb / AFTER be: *I **always** drink coffee. He’s **always** late.*'],
              ['80%', '**usually / normally**', 'BEFORE main verb / AFTER be: *We **usually** eat at home.*'],
              ['60%', '**often**', 'BEFORE main verb / AFTER be: *They **often** go out on Fridays.*'],
              ['40%', '**sometimes**', 'BEFORE main verb / AFTER be: *They **sometimes** have breakfast in bed.*'],
              ['10%', '**hardly ever** (almost never)', 'BEFORE main verb (+ positive verb!): *Kate **hardly ever** sees her family.*'],
              ['0%', '**never**', 'BEFORE main verb / AFTER be (+ positive verb!): *She’s **never** ill. It **never** rains.*'],
              ['At the END', '**every day / once a week / twice a year**', 'Always at the END: *I go to the dentist’s **twice a year**.*']
            ],
            notePt: 'Pegadinha nº 1 da prova: ❌ "He always is late" está ERRADO! Com <strong>am / is / are</strong>, o advérbio vem DEPOIS: ✅ <strong>He is always late</strong>. E nunca junte "doesn’t" com "never" (use ✅ <em>It never rains</em>).'
          }
        ]
      },

      // ==================== MODULE 3: 1C PRESENT CONTINUOUS VS SIMPLE ====================
      {
        id: 'u1_present_cont',
        badge: 'Lesson 1C',
        title: 'Present Continuous vs Present Simple & Describing Photos',
        titlePt: 'Presente Contínuo (-ing) vs Simples e Como Descrever Fotos (1C)',
        subtitle: 'Right now vs routines, -ing spelling rules, non-action verbs, and picture description',
        subtitlePt: 'Agora vs rotina, regras do -ing, verbos proibidos no -ing e como descrever fotos',
        introEn: 'The Present Continuous (am / is / are + verb-ing) is like a live camera showing what is happening RIGHT NOW, around now temporarily, or inside a photo.',
        introPt: 'Pense no Present Continuous (am/is/are + verbo com -ing) como uma câmera ligada ao vivo: ele mostra o que está acontecendo AGORA, temporariamente, ou dentro de uma foto!',
        sections: [
          {
            heading: '1. The 3 Jobs of Present Continuous (Step-by-Step)',
            type: 'steps',
            steps: [
              {
                titleEn: 'Job 1 — Actions happening RIGHT NOW (at this exact second)',
                bodyEn: 'Look for clues like <strong>now, right now, Look!, Listen!, Shhhh!, Be careful!</strong>',
                exampleEn: 'Shhhh! The children **are sleeping**.  |  Be careful! The baby **is putting** your pen in her mouth!',
                pt: 'Uso 1 (Agora neste segundo): olhe pistas como "now", "Look!", "Listen!", "Shhhh!".'
              },
              {
                titleEn: 'Job 2 — Temporary situations around now (this week, this month, at the moment)',
                bodyEn: 'Even if you are not doing it at this exact second, use Present Continuous for temporary life phases.',
                exampleEn: 'Marc **lives** in Paris (permanent), but he **is working** in Nice **at the moment** (temporary).',
                pt: 'Uso 2 (Temporário): coisas que estão durando só um tempo — "I’m living in Ireland this year", "I’m working in a shop during the holidays".'
              },
              {
                titleEn: 'Job 3 — Describing what people are doing in a PHOTO or PAINTING',
                bodyEn: 'Use <strong>There is / There are</strong> for objects, and <strong>Present Continuous</strong> for actions and clothes people are wearing.',
                exampleEn: 'In the photo, a man **is standing** near a window. He **is wearing** a blue apron and **pouring** milk.',
                pt: 'Uso 3 (Fotos e pinturas): para objetos use "There is / There are"; para o que as pessoas estão fazendo ou vestindo na imagem, use sempre Present Continuous!'
              }
            ]
          },
          {
            heading: '2. Exact -ING Spelling Rules (Grammar Bank 1C)',
            type: 'table',
            headers: ['Verb Ending', 'Rule', 'Examples'],
            rows: [
              ['Most verbs', 'Just add **-ing**', 'cook → **cooking** · study → **studying** · wear → **wearing**'],
              ['Silent **-e** at the end', 'Drop the **-e**, add **-ing**', 'live → **living** · make → **making** · write → **writing** · smile → **smiling**'],
              ['Short **C-V-C** (Consonant-Vowel-Consonant)', 'Double the last letter + **-ing**', 'run → **running** · sit → **sitting** · put → **putting** · swim → **swimming** · stop → **stopping**']
            ],
            notePt: 'Atenção: não corte o Y em "studying" (nunca "studing"!) e dobre a última consoante em verbos curtinhos de 1 sílaba como run → running, sit → sitting, put → putting!'
          },
          {
            heading: '3. BIG TRAP: Non-Action (Stative) Verbs — NEVER Use -ING!',
            type: 'callout',
            tone: 'amber',
            titleEn: 'Feelings, wants, and thoughts stay in Present Simple even with "now" or "today":',
            bodyEn: '• <strong>Feelings:</strong> love, like, hate, prefer<br>• <strong>Wants & Needs:</strong> want, need<br>• <strong>Mind & Knowledge:</strong> know, understand, believe, remember<br>✅ <em>I usually drink tea, but I <strong>want</strong> a coffee today.</em> (❌ NOT <em>I am wanting</em>)<br>✅ <em>I <strong>need</strong> to find a cash machine right now.</em> (❌ NOT <em>I am needing</em>)',
            titlePt: 'Pegadinha nº 1 das provas 1A/1B e do Workbook:',
            bodyPt: 'Esses verbos expressam sentimento, vontade ou pensamento (não são ações físicas que você vê acontecer). Por isso <strong>NUNCA</strong> levam -ing, mesmo quando a frase tem "today" ou "right now"!'
          },
          {
            heading: '4. Model Text — How to Describe a Picture (Student’s Book 1C Style)',
            type: 'exampleBox',
            models: [
              {
                badge: 'PICTURE DESCRIPTION · 1C',
                title: 'Describing a Scene in a Park (Workbook p. 9)',
                paragraphs: [
                  'In this picture, **there are** several people in a sunny park. **In the middle** of the picture, a man **is sitting** on a bench and he **is reading** a newspaper.',
                  '**Behind** him, **under** a big tree, two boys **are playing** football. **On the right**, a man **is running** in a T-shirt and shorts, and another man **is sleeping** on the grass.',
                  '**In front of** the bench, **on the left**, a young woman **is riding** a bicycle. She **is wearing** trainers and a hoodie. **On the right**, another woman **is walking** past the bench and **carrying** a shopping bag.'
                ],
                pt: 'Nesta imagem, há várias pessoas num parque ensolarado. No meio da foto, um homem está sentado num banco lendo jornal. Atrás dele, embaixo de uma árvore grande, dois meninos estão jogando futebol. À direita, um homem está correndo de camiseta e shorts, e outro está dormindo na grama. Na frente do banco, à esquerda, uma jovem está andando de bicicleta usando tênis e moletom. À direita, outra mulher está passando pelo banco carregando uma sacola.'
              }
            ]
          }
        ]
      },

      // ==================== MODULE 4: 1B DESCRIBING PEOPLE (SUPER COMPLETE!) ====================
      {
        id: 'u1_people',
        badge: 'Lesson 1B · Deep Guide',
        title: 'Describing People: Appearance, Personality & Model Texts',
        titlePt: 'Descrevendo Pessoas: Guia Completo de Aparência, Personalidade e Textos',
        subtitle: 'Complete A2 adjective bank, hair order, the 3 "likes", funny vs fun & ready-to-use profile models',
        subtitlePt: 'Banco completo de adjetivos e características, diferença entre os 3 "likes" e textos prontos!',
        introEn: 'Describing people is one of the biggest topics in Unit 1 (speaking, reading, writing, and exams!). Here you have every appearance word, 16 personality opposite pairs, and real profile examples.',
        introPt: 'Descrever pessoas é o coração da Unidade 1 (cai na fala, leitura, redação e prova!). Aqui você tem TODAS as características físicas, 16 pares de personalidade e textos modelo prontos.',
        sections: [
          {
            heading: '1. The 3 Questions with "LIKE" That Confuse Everyone!',
            type: 'table',
            headers: ['Question', 'What it asks about', 'Example Answer'],
            rows: [
              ['What **does** she **look like**?', '**Appearance** (what you see with your eyes)', 'She’s tall and slim, with long wavy brown hair and green eyes.'],
              ['What **is** she **like**?', '**Personality** (what kind of person she is inside)', 'She’s really friendly, generous, and funny!'],
              ['What **does** she **like** (doing)?', '**Hobbies & tastes** (what she enjoys)', 'She likes travelling, cooking Italian food, and running.']
            ],
            notePt: 'Truque para nunca mais confundir: tem <strong>LOOK</strong> ("olhar") = aparência física! Só <strong>IS ... LIKE</strong> (sem look) = personalidade! Tem <strong>DOES ... LIKE</strong> (sem look) = o que a pessoa gosta!'
          },
          {
            heading: '2. Complete Appearance Guide (Height, Build, Age, Hair & Face)',
            type: 'cards',
            items: [
              { en: 'Height & Build (Altura e Corpo)', defEn: 'tall · medium height · short  |  slim · thin · average build · well-built · athletic · a bit overweight.', exEn: 'He’s **medium height** and **slim**. My uncle is quite **short** and **a bit overweight**.', defPt: 'Use "slim" para magro(a) bonito/saudável, e "a bit overweight" (mais educado que "fat") para acima do peso.', exPt: 'Ele tem altura média e é magro. Meu tio é baixinho e um pouco acima do peso.', audio: 'He is medium height and slim. He is quite short and a bit overweight.' },
              { en: 'Hair — Order: SIZE → STYLE → COLOUR', defEn: 'Size: long, shoulder-length, medium-length, short, bald (no hair) · Style: straight, wavy, curly, spiky · Colour: blonde/fair, brown, dark, black, red, grey.', exEn: 'She has **long straight blonde hair**. Olga has **long curly red hair**. Jamie is **bald**.', defPt: 'Sempre use a ordem: TAMANHO → ESTILO → COR + hair! (Ex: long straight blonde hair). Cuidado: cabelo é LONG ou SHORT, nunca "tall"!', exPt: 'Ela tem cabelo comprido, liso e loiro. Jamie é careca.', audio: 'She has long straight blonde hair. Olga has long curly red hair. Jamie is bald.' },
              { en: 'Face, Eyes & Features (Rosto)', defEn: 'big/small eyes · blue, green, brown, hazel eyes · a beard · a moustache · glasses · freckles · a warm smile.', exEn: 'He has **big brown eyes**, **glasses**, a **beard**, and a **moustache**.', defPt: 'Use HAS (ter) para olhos, cabelo, barba, bigode e óculos (ou "wears glasses").', exPt: 'Ele tem olhos castanhos grandes, óculos, barba e bigode.', audio: 'He has big brown eyes, glasses, a beard, and a moustache.' },
              { en: 'Age & General Look (Idade e Beleza)', defEn: 'in his/her early 20s (20–23), mid-30s (34–36), late 40s (47–49) · handsome (men), beautiful/pretty (women), attractive / good-looking (both).', exEn: 'She’s **in her mid-twenties** and very **attractive**. He’s a **handsome** man in his **early thirties**.', defPt: 'Handsome = bonito (homens) · Beautiful/pretty = bonita (mulheres) · Attractive / good-looking = serve para ambos!', exPt: 'Ela tem uns vinte e poucos anos e é muito atraente.', audio: 'She is in her mid-twenties and very attractive. He is a handsome man.' }
            ]
          },
          {
            heading: '3. Complete Personality Dictionary — 16 Essential A2 Opposite Pairs',
            type: 'table',
            headers: ['Positive / Trait', 'Opposite', 'Simple Meaning (EN)', 'PT'],
            rows: [
              ['friendly', 'unfriendly', 'Open, warm, and nice to everyone', 'simpático ≠ antipático'],
              ['kind', 'unkind', 'Caring, helpful, and good to others', 'gentil ≠ indelicado/maldoso'],
              ['generous', 'mean', 'Happy to share/pay ≠ hates spending money', 'generoso ≠ pão-duro'],
              ['funny', 'serious', 'Makes people laugh ≠ rarely jokes', 'engraçado ≠ sério'],
              ['talkative', 'quiet', 'Likes talking a lot ≠ says very little', 'falante ≠ quieto'],
              ['extrovert', 'shy', 'Loves meeting new people ≠ nervous with strangers', 'extrovertido ≠ tímido'],
              ['hard-working', 'lazy', 'Works/studies with effort ≠ avoids work', 'esforçado ≠ preguiçoso'],
              ['clever / intelligent', 'stupid', 'Quick to learn and understand', 'esperto/inteligente ≠ bobo'],
              ['polite', 'rude', 'Uses "please/thank you", good manners', 'educado ≠ mal-educado'],
              ['patient', 'impatient', 'Can wait calmly without getting angry', 'paciente ≠ impaciente'],
              ['honest', 'dishonest', 'Always tells the truth', 'honesto ≠ desonesto'],
              ['confident', 'insecure', 'Believes in themselves', 'confiante ≠ inseguro'],
              ['easy-going', 'stressed', 'Relaxed and easy to get on with', 'tranquilo/de boa ≠ estressado'],
              ['optimistic / hopeful', 'pessimistic', 'Expects good things to happen', 'otimista ≠ pessimista'],
              ['calm', 'nervous', 'Relaxed under pressure', 'calmo ≠ nervoso'],
              ['warm', 'cold', 'Affectionate and welcoming', 'caloroso ≠ frio']
            ],
            notePt: 'Dica de ouro do Student’s Book (p. 9): <strong>funny</strong> = pessoa que faz você rir contando piadas; <strong>fun</strong> = pessoa divertida com quem é gostoso passar tempo! ("He’s funny AND he’s fun to be with!").'
          },
          {
            heading: '4. Model Texts — How to Describe a Friend or Yourself (Read & Listen!)',
            type: 'exampleBox',
            models: [
              {
                badge: 'MODEL TEXT 1 · DESCRIBING A FRIEND',
                title: 'My Best Friend, Sofia',
                paragraphs: [
                  'My best friend’s name is Sofia. She is **in her mid-twenties** and she’s from São Paulo, but **at the moment** she **is living** in Dublin with two housemates. She works as a graphic designer and she really loves her job.',
                  'Sofia is **medium height** and **slim**. She has **long wavy brown hair**, big dark eyes, and a very **warm smile**. She usually wears casual clothes like jeans, a cosy cardigan, and trainers.',
                  'When you first meet her, she seems a bit **quiet**, but with close friends she is very **talkative**, **funny**, and **easy-going**. She is also extremely **generous** and **kind** — she always helps everyone. In her free time, she likes photography, travelling, and trying new cafés.'
                ],
                pt: 'O nome da minha melhor amiga é Sofia. Ela tem vinte e poucos anos e é de São Paulo, mas no momento está morando em Dublin com duas colegas de casa. Ela trabalha como designer gráfica e ama o trabalho. Sofia tem altura média e é magra. Tem cabelo castanho comprido e ondulado, olhos escuros grandes e um sorriso caloroso. Geralmente usa roupas casuais como jeans, cardigã confortável e tênis. Quando você a conhece parece meio quieta, mas com amigos próximos é muito falante, engraçada e tranquila. Também é muito generosa e gentil.'
              },
              {
                badge: 'MODEL TEXT 2 · DESCRIBING YOURSELF',
                title: 'My Profile — Exchange Student in Ireland',
                paragraphs: [
                  'Hi! My name is Rafael and I’m 26 years old. I’m from Brazil and I’m single. Right now, I **am studying** English in Ireland because I want to improve my career and meet people from all over the world.',
                  'I’m quite **tall** with **short straight dark hair** and brown eyes. Sometimes I have a **beard**, and I usually wear a T-shirt, a jacket, jeans, and comfortable trainers. My friends say I’m **friendly**, **hard-working**, and **patient**, although I can be a little **shy** when I speak English with strangers!',
                  'In my free time, I love listening to music, doing exercise, and walking around new neighbourhoods. I’d like to meet **open-minded** and **easy-going** people to practise English and have fun!'
                ],
                pt: 'Oi! Meu nome é Rafael e tenho 26 anos. Sou do Brasil e solteiro. Agora estou estudando inglês na Irlanda porque quero melhorar minha carreira e conhecer gente do mundo todo. Sou bem alto, tenho cabelo curto liso escuro e olhos castanhos. Às vezes deixo barba e geralmente uso camiseta, jaqueta, jeans e tênis confortável. Meus amigos dizem que sou simpático, esforçado e paciente, embora eu possa ser um pouco tímido falando inglês com desconhecidos!'
              }
            ]
          }
        ]
      },

      // ==================== MODULE 5: 1C CLOTHES, PREPOSITIONS & RELATIVES ====================
      {
        id: 'u1_clothes_preps',
        badge: 'Lesson 1C + Booklet',
        title: 'Clothes, Wear/Carry/Dress, Prepositions & Who/Which/Where',
        titlePt: 'Roupas Completas, Wear/Carry/Dress, Preposições e Who/Which/Where',
        subtitle: 'Full Vocabulary Bank (35+ items), exact verbs for clothes, describing places, and paraphrasing',
        subtitlePt: 'Vocabulário completo de roupas, verbos certos, onde as coisas estão e como explicar palavras!',
        introEn: 'Master every clothing item from the Vocabulary Bank, learn the difference between wear, put on, carry, and dress, describe where things are in a room, and explain any unknown word with who, which, or where!',
        introPt: 'Aprenda todas as roupas do livro, os verbos certos (wear, put on, carry, dress), as preposições de lugar para descrever fotos/quartos e como explicar palavras com who, which e where!',
        sections: [
          {
            heading: '1. Wear vs Put On vs Carry vs Dress (Don’t Mix Them Up!)',
            type: 'cards',
            items: [
              { en: 'WEAR (estar usando)', defEn: 'The state of having clothes, jewellery, or glasses on your body right now.', exEn: 'She’s **wearing** a blue coat and sunglasses.', defPt: 'Usar / estar vestindo roupas, óculos, joias ou perfume.', exPt: 'Ela está usando um casaco azul e óculos escuros.', audio: 'She is wearing a blue coat and sunglasses.' },
              { en: 'PUT ON (vestir / colocar agora)', defEn: 'The quick action of putting clothes onto your body (opposite: take off).', exEn: 'It’s freezing! **Put on** your scarf and gloves before going out.', defPt: 'A ação de vestir/colocar a roupa (oposto: take off = tirar).', exPt: 'Está congelando! Coloque seu cachecol e luvas antes de sair.', audio: 'It is freezing! Put on your scarf and gloves.' },
              { en: 'CARRY (carregar na mão/ombro)', defEn: 'For bags, backpacks, suitcases, umbrellas — things you hold, NOT clothes!', exEn: 'He’s **carrying** a heavy suitcase and a black umbrella.', defPt: 'Carregar bolsa, mochila, mala ou guarda-chuva (nunca use "wear" para bolsa!).', exPt: 'Ele está carregando uma mala pesada e um guarda-chuva preto.', audio: 'He is carrying a heavy suitcase and a black umbrella.' },
              { en: 'DRESS (vestir-se — SEM objeto)', defEn: 'Describes the style/way people dress (never say "dress a shirt"!).', exEn: 'The Italians **dress** very well. Lucy always **dresses** in black.', defPt: 'Vestir-se bem / se vestir de certo estilo (nunca coloque o nome da roupa logo depois!).', exPt: 'Os italianos se vestem muito bem. Lucy sempre se veste de preto.', audio: 'The Italians dress very well. Lucy always dresses in black.' }
            ]
          },
          {
            heading: '2. Complete Things You Wear Bank (Student’s Book p. 151 & Workbook 1C)',
            type: 'table',
            headers: ['Category', 'Words to Know (with Plural Tip)', 'Quick Meaning'],
            rows: [
              ['Tops', 'T-shirt, shirt, **blouse**, top, **sweater (jumper)**, **cardigan**', 'Blouse = woman’s shirt · Cardigan = knitted jumper open at front'],
              ['Outerwear', 'coat, jacket, raincoat, hoodie', 'Worn over your clothes outside when it’s cold or raining'],
              ['Outfits', '**suit**, dress, skirt, **tracksuit**', 'Suit = formal (job interview) · Tracksuit = matching sports set'],
              ['Bottoms (Plural!)', 'jeans, **trousers**, **leggings**, shorts, **tights**', 'Always PLURAL! Use **a pair of** trousers / jeans / tights'],
              ['Home & Under', '**pyjamas**, **underwear**, **socks**, apron', 'Pyjamas = bed · Socks = feet warmers · Apron = kitchen'],
              ['Footwear (Plural!)', 'shoes, **boots**, **trainers**, **sandals**, **flip-flops**', 'Boots = winter · Trainers = sneakers · Flip-flops = beach'],
              ['Accessories', 'belt, cap, hat, **gloves**, **scarf**, tie', 'Gloves = hands · Scarf = neck · Tie = formal neck accessory'],
              ['Jewellery', 'ring, **bracelet**, **necklace**, **earrings**', 'Finger / wrist / neck / ears (uncountable: *jewellery*, no -s!)']
            ],
            notePt: 'Dica de ouro na Irlanda: lá se fala muito <strong>jumper</strong> (suéter), <strong>trainers</strong> (tênis) e <strong>trousers</strong> (calça social/normal) — exatamente como no livro britânico!'
          },
          {
            heading: '3. Prepositions of Place (Watch the "OF" Trap!)',
            type: 'table',
            headers: ['Preposition', 'Needs "OF"?', 'Example Sentence'],
            rows: [
              ['**in front of**', 'YES — always OF!', 'There’s a big tree **in front of** our house.'],
              ['**on the left of / on the right of**', 'YES (before a noun)', 'The painting is **on the left of** the window.'],
              ['**in the middle of**', 'YES (before a noun)', 'That’s me **in the middle** (of the photo).'],
              ['**behind**', 'NO "of"!', 'Who’s the man standing **behind** you?'],
              ['**near / next to / opposite**', 'NO "of"!', 'My desk is **near** the window. Sit **next to** me.'],
              ['**between ... and ...**', 'Needs TWO things!', 'There’s a table **between** my desk **and** the window.'],
              ['**on / in / under / above**', 'NO "of"!', 'Posters **on** the wall · Milk **in** the jug · Mirror **above** the table.']
            ],
            notePt: 'Pegadinha clássica das provas 1A e 1B: se já existe a palavra <strong>"of"</strong> depois do espaço ("a big tree _____ of our house"), a resposta só pode ser <strong>in front</strong> (nunca "behind"!).'
          },
          {
            heading: '4. Paraphrasing with WHO, WHICH, WHERE (Life-Saver Skill!)',
            type: 'steps',
            steps: [
              {
                titleEn: 'Use WHO for PEOPLE',
                bodyEn: 'When you forget a job or person word, say: <em>It’s a person <strong>who</strong>...</em>',
                exampleEn: 'A pilot is a person **who** flies a plane.  |  A generous person is someone **who** likes giving things.',
                pt: '<strong>WHO</strong> = para PESSOAS ("é uma pessoa que...").'
              },
              {
                titleEn: 'Use WHICH for THINGS & ANIMALS',
                bodyEn: 'When you forget the name of an object or animal, say: <em>It’s a thing <strong>which</strong>...</em>',
                exampleEn: 'A dictionary is a book **which** gives definitions.  |  Kangaroos are animals **which** live in Australia.',
                pt: '<strong>WHICH</strong> = para COISAS e ANIMAIS ("é uma coisa/animal que...").'
              },
              {
                titleEn: 'Use WHERE for PLACES (where you do an action)',
                bodyEn: 'When describing a shop, room, or building, say: <em>It’s a place <strong>where</strong> you...</em>',
                exampleEn: 'A pharmacy is a shop **where** you can buy medicines.  |  A kitchen is a room **where** you cook.',
                pt: '<strong>WHERE</strong> = para LUGARES onde algo acontece ("é um lugar onde você...").'
              }
            ]
          }
        ]
      },

      // ==================== MODULE 6: PRACTICAL ENGLISH 1 ====================
      {
        id: 'u1_practical',
        badge: 'Practical English 1',
        title: 'Hotel Problems, Calling Reception & Social English',
        titlePt: 'Problemas no Hotel, Recepção e Inglês Social (Episódio 1)',
        subtitle: 'Student’s Book pp. 13–14 & Workbook p. 10 — Real-life phrases for travel & daily life in Ireland',
        subtitlePt: 'Diálogo real completo + como oferecer ajuda com I’ll + expressões sociais do dia a dia',
        introEn: 'In Episode 1, Rob calls hotel reception about problems in his room (air conditioning and wi-fi) and meets Jenny in the evening. These polite phrases are super useful in hotels, hostels, and shared houses in Ireland!',
        introPt: 'No Episódio 1, Rob liga para a recepção para resolver problemas no quarto e depois encontra Jenny. São frases muito educadas e reais que você usa em hotel, hostel ou casa de intercâmbio!',
        sections: [
          {
            heading: '1. Full Model Dialogue — Calling Hotel Reception (Listen & Repeat!)',
            type: 'exampleBox',
            models: [
              {
                badge: 'REAL-LIFE DIALOGUE · SB p. 14',
                title: 'Reporting Room Problems Politely',
                paragraphs: [
                  '**Receptionist:** Hello, reception. **How can I help you?**',
                  '**Guest (Rob):** Hello. **This is room 613.** **There’s a problem with** the air conditioning. It isn’t working, and it’s very hot in my room.',
                  '**Receptionist:** I’m sorry, sir. **I’ll send somebody up** to look at it right now.',
                  '**Guest (Rob):** Thank you.',
                  '*(Ten minutes later...)*',
                  '**Guest (Rob):** Hello. **I’m sorry to bother you again.** This is room 613. **I have a problem with** the wi-fi. **I can’t get a signal.**',
                  '**Receptionist:** I’m sorry, sir. **I’ll put you through to IT.**',
                  '**Guest (Rob):** Thanks.'
                ],
                pt: '<strong>Recepção:</strong> Olá, recepção. Como posso ajudar? — <strong>Hóspede:</strong> Olá. Aqui é do quarto 613. Há um problema com o ar-condicionado. Não está funcionando e está muito quente no meu quarto. — <strong>Recepção:</strong> Sinto muito, senhor. Vou mandar alguém subir para olhar agora mesmo. — <em>(Depois)</em> — <strong>Hóspede:</strong> Olá. Desculpe incomodar novamente. Aqui é do quarto 613. Estou com um problema no wi-fi. Não consigo sinal. — <strong>Recepção:</strong> Sinto muito, senhor. Vou transferir você para o TI.'
              }
            ]
          },
          {
            heading: '2. Using I’LL (= I will) to Offer Help Immediately',
            type: 'table',
            headers: ['Problem', 'Polite Offer with I’ll + verb'],
            rows: [
              ['I have a problem with the wi-fi.', '**I’ll put you through** to IT.'],
              ['The air conditioning / shower isn’t working.', '**I’ll send somebody up** right now.'],
              ['This room is very noisy.', '**I’ll see** if we have a quieter one.'],
              ['I want to talk to the manager.', '**I’ll ask** her to call you.'],
              ['There’s no water in my mini-bar.', '**I’ll send** two bottles to your room right now.']
            ],
            notePt: 'Sempre que você quiser oferecer ajuda na hora (sem ter planejado antes), use <strong>I’ll + verbo normal</strong>! Ex: "I’ll help you with that bag!"'
          },
          {
            heading: '3. Social English Phrases (Episode 1 — SB p. 14 & WB p. 10)',
            type: 'table',
            headers: ['Phrase', 'When to Use It', 'PT Meaning'],
            rows: [
              ['It’s **great to be** here.', 'Arriving somewhere you’re happy to visit', 'É ótimo estar aqui.'],
              ['Do you have a **good view**?', 'Asking what someone sees from their window', 'Você tem uma boa vista?'],
              ['You **must be** really tired.', 'After a long flight, shift, or busy day', 'Você deve estar muito cansado(a).'],
              ['I **guess** you’re right.', 'Agreeing naturally in conversation', 'Acho que você tem razão.'],
              ['**By the way**, ...', 'Changing subject or adding a quick reminder', 'A propósito / aliás, ...'],
              ['It’s great to see you, **too**.', 'Replying warmly to a friend', 'É ótimo ver você também.']
            ],
            notePt: 'Cuidado na prova: <strong>By the way</strong> (a propósito) ≠ <em>On the way</em> (a caminho). E <strong>too</strong> (também) tem dois Os!'
          }
        ]
      },

      // ==================== MODULE 7: PRONUNCIATION ====================
      {
        id: 'u1_pron',
        badge: '1A · 1B · 1C + Exam',
        title: 'Pronunciation: Alphabet, Final -s/-es, /ə/ vs /ɜː/ & Stress',
        titlePt: 'Pronúncia Completa: Alfabeto, -s/-es, Som Preguiçoso /ə/ e Sílaba Forte',
        subtitle: 'Easy pronunciation tricks from 1A, 1B, 1C + all official exam sound pairs with audio',
        subtitlePt: 'Truques fáceis para falar mais natural + todos os pares de sons da prova com áudio',
        introEn: 'Good pronunciation makes people understand you immediately in Ireland! Unit 1 focuses on 4 super practical sound rules — listen and repeat every word below.',
        introPt: 'Boa pronúncia faz todo mundo te entender de primeira na Irlanda! A Unidade 1 foca em 4 regras muito práticas — clique nos botões para ouvir e repetir.',
        sections: [
          {
            heading: '1. The 7 Alphabet Sound Families (Student’s Book 1A — Essential for Spelling!)',
            type: 'table',
            headers: ['Sound Picture', 'Vowel Sound', 'Letters in This Family'],
            rows: [
              ['train', '/eɪ/ (ei)', '**A, H, J, K**'],
              ['tree', '/iː/ (i longo)', '**B, C, D, E, G, P, T, V**'],
              ['egg', '/e/ (é)', '**F, L, M, N, S, X, Z**'],
              ['bike', '/aɪ/ (ai)', '**I, Y**'],
              ['phone', '/əʊ/ (ou)', '**O**'],
              ['boot', '/uː/ (u longo)', '**Q, U, W**'],
              ['car', '/ɑː/ (ar)', '**R**']
            ],
            notePt: 'Dica para a vida real na Irlanda: quando você precisar soletrar seu nome, e-mail ou Eircode no telefone, lembrar dessas famílias evita confundir <strong>A / E / I</strong> e <strong>G / J</strong>!'
          },
          {
            heading: '2. The Lazy Sound /ə/ (computer) vs Stressed /ɜː/ (bird)',
            type: 'callout',
            tone: 'teal',
            titleEn: 'Easy Trick: /ə/ is ALWAYS weak (unstressed), /ɜː/ is ALWAYS strong (stressed)!',
            bodyEn: '• <strong>/ə/ (schwa — computer)</strong> is the most common sound in English! Relax your mouth completely — it sounds like a tiny weak "uh": <em>neckl<u>a</u>ce, <u>o</u>ccasion, cardig<u>a</u>n, trous<u>er</u>s, train<u>er</u>s, sweat<u>er</u></em>.<br>• <strong>/ɜː/ (bird)</strong> is long and strong, always on the stressed syllable: <em>sh<u>ir</u>t, sk<u>ir</u>t, T-sh<u>ir</u>t, pref<u>er</u>, w<u>or</u>k, f<u>ir</u>st, c<u>ur</u>ly, univ<u>er</u>sity, hard-w<u>or</u>king</em>.',
            titlePt: 'Truque super fácil:',
            bodyPt: 'O som <strong>/ə/</strong> é o "som preguiçoso" das sílabas fracas (quase um "ã" bem curtinho e relaxado). Já o <strong>/ɜː/</strong> (como em <em>bird, shirt, work, prefer</em>) é longo e sempre cai na sílaba FORTE!'
          },
          {
            heading: '3. Final -s / -es (1B) & Official Exam Sound Pairs (1A/1B)',
            type: 'table',
            headers: ['Sound', 'Easy Rule & Book Examples', 'Official Exam Pair (1A/1B)'],
            rows: [
              ['/s/ (snake — hiss)', 'After voiceless sounds (p, t, k, f): likes, meets, cooks, stops, books', 'boots ↔ laughs'],
              ['/z/ (zebra — buzz)', 'After voiced sounds & vowels: pays, wears, goes, lives, boys, friends', 'trousers ↔ wears'],
              ['/ɪz/ (extra syllable!)', 'After c, ch, g, s, sh, x, z: uses, watches, chooses, teaches, classes, languages', 'wat-ches / lan-gua-ges'],
              ['/iː/ (tree) & /e/ (egg)', 'Long /iː/: people, mean · Short /e/: friend, belt', 'people ↔ mean · friend ↔ belt'],
              ['/ə/ vs /ɜː/', 'Weak /ə/: necklace, occasion · Strong /ɜː/: university, hard-working', 'necklace ↔ occasion · university ↔ hard-working']
            ],
            notePt: 'Coloque a mão na garganta falando S e Z: em <strong>boots</strong> e <strong>laughs</strong> a garganta NÃO vibra (/s/). Em <strong>trousers</strong> e <strong>wears</strong> ela vibra (/z/). E depois de ch/sh/s/ge ganha uma sílaba extra: wat-ches, tea-ches!'
          },
          {
            heading: '4. Official Unit 1 Stress List (Click any word to listen!)',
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
    { id: 'u1_st_bk5', category: 'pron_stress', categoryLabel: 'Pronunciation: Stress', exam: 'BOOKLET', type: 'stress', word: 'abroad', syllables: ['a', 'broad'], stressIndex: 1, explainEn: '2nd syllable stressed: a-<strong>BROAD</strong>.', explainPt: '2ª sílaba forte: a-<strong>BROAD</strong>.' },

    // =========================================================================
    // STUDENT'S BOOK & WORKBOOK UNIT 1 PACK (60 Official Book Exercises)
    // =========================================================================

    // ---------- 1A: COMMON VERB PHRASES (SB p. 7 & WB p. 4 — 10 Qs) ----------
    {
      id: 'u1_sb_vp1', category: 'verb_phrases', categoryLabel: 'Common Verb Phrases (1A)', exam: 'SB_WB', type: 'mcq',
      prompt: 'A: Where were you _____?  B: In Budapest, in 1998.',
      options: ['born', 'live', 'study', 'have'],
      answer: 'born',
      explainEn: 'Fixed phrase for your birthplace/year: <strong>be born</strong> (<em>Where were you born?</em>).',
      explainPt: 'Expressão fixa para nascimento: <strong>Where were you born?</strong> (Onde você nasceu?).'
    },
    {
      id: 'u1_sb_vp2', category: 'verb_phrases', categoryLabel: 'Common Verb Phrases (1A)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Do you _____ in a house or a flat?',
      options: ['live', 'be', 'do', 'go'],
      answer: 'live',
      explainEn: 'Collocation: <strong>live</strong> in a house / a flat / with friends.',
      explainPt: 'Morar em uma casa ou apartamento = <strong>live</strong> in a house or a flat.'
    },
    {
      id: 'u1_sb_vp3', category: 'verb_phrases', categoryLabel: 'Common Verb Phrases (1A)', exam: 'SB_WB', type: 'mcq',
      prompt: 'A: Do you _____ any pets?  B: Yes, we have two cats.',
      options: ['have', 'do', 'live', 'make'],
      answer: 'have',
      explainEn: 'We say <strong>have</strong> brothers and sisters / <strong>have</strong> pets.',
      explainPt: 'Ter irmãos ou animais de estimação = <strong>have</strong>.'
    },
    {
      id: 'u1_sb_vp4', category: 'verb_phrases', categoryLabel: 'Common Verb Phrases (1A)', exam: 'SB_WB', type: 'mcq',
      prompt: 'What time do you usually _____ up during the week?',
      options: ['get', 'go', 'do', 'have'],
      answer: 'get',
      explainEn: '<strong>Get up</strong> = get out of bed in the morning.',
      explainPt: '<strong>Get up</strong> = levantar-se da cama.'
    },
    {
      id: 'u1_sb_vp5', category: 'verb_phrases', categoryLabel: 'Common Verb Phrases (1A)', exam: 'SB_WB', type: 'mcq',
      prompt: 'A: What do you usually have for _____?  B: Just a sandwich and some crisps normally.',
      options: ['lunch', 'bed', 'sport', 'music'],
      answer: 'lunch',
      explainEn: 'A sandwich and crisps in the middle of the day = <strong>have for lunch</strong>.',
      explainPt: 'Sanduíche e batatinha = <strong>lunch</strong> (almoço).'
    },
    {
      id: 'u1_sb_vp6', category: 'verb_phrases', categoryLabel: 'Common Verb Phrases (1A)', exam: 'SB_WB', type: 'mcq',
      prompt: 'What kind of music do you _____ to?',
      options: ['listen', 'watch', 'read', 'speak'],
      answer: 'listen',
      explainEn: 'Always <strong>listen to</strong> + music (<em>dance music, R&B, pop, rock</em>).',
      explainPt: 'Ouvir música = <strong>listen to</strong> music.'
    },
    {
      id: 'u1_sb_vp7', category: 'verb_phrases', categoryLabel: 'Common Verb Phrases (1A)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Do you _____ any sport or exercise?',
      options: ['do', 'make', 'go', 'have'],
      answer: 'do',
      explainEn: 'Collocation from 1A: <strong>do</strong> sport / <strong>do</strong> exercise.',
      explainPt: 'Combinação fixa da 1A: <strong>do</strong> sport / <strong>do</strong> exercise.'
    },
    {
      id: 'u1_sb_vp8', category: 'verb_phrases', categoryLabel: 'Common Verb Phrases (1A)', exam: 'SB_WB', type: 'mcq',
      prompt: 'What TV programmes or series do you _____?',
      options: ['watch', 'listen', 'read', 'do'],
      answer: 'watch',
      explainEn: 'Collocation: <strong>watch</strong> a film / a TV series / TV programmes.',
      explainPt: 'Assistir filmes/séries = <strong>watch</strong>.'
    },
    {
      id: 'u1_sb_vp9', category: 'verb_phrases', categoryLabel: 'Common Verb Phrases (1A)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Can you _____ any foreign languages?',
      options: ['speak', 'read', 'listen', 'do'],
      answer: 'speak',
      explainEn: 'Collocation: <strong>speak</strong> English / <strong>speak</strong> a foreign language.',
      explainPt: 'Falar idiomas = <strong>speak</strong> a foreign language.'
    },
    {
      id: 'u1_sb_vp10', category: 'verb_phrases', categoryLabel: 'Common Verb Phrases (1A)', exam: 'SB_WB', type: 'mcq',
      prompt: 'A: Where did you _____ English before?  B: At school.',
      options: ['study', 'speak', 'watch', 'live'],
      answer: 'study',
      explainEn: 'Learning a subject at school = <strong>study</strong> (or <em>learn</em>) English.',
      explainPt: 'Estudar inglês na escola = <strong>study</strong> English.'
    },

    // ---------- 1A: WORD ORDER IN QUESTIONS (SB Grammar Bank 1A & WB p. 4 — 8 Qs) ----------
    {
      id: 'u1_sb_wo1', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Choose the CORRECT question (Workbook 1A):',
      options: ['Where does your father work?', 'Where works your father?', 'Where your father works?', 'Where does work your father?'],
      answer: 'Where does your father work?',
      explainEn: 'QUASI order: <strong>Where</strong> (Q) + <strong>does</strong> (A) + <strong>your father</strong> (S) + <strong>work</strong> (I)?',
      explainPt: 'Regra QUASI: Where + does + your father + work?'
    },
    {
      id: 'u1_sb_wo2', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Choose the CORRECT question (Workbook 1A):',
      options: ['What does your boyfriend do?', 'What does do your boyfriend?', 'What your boyfriend does?', 'What do your boyfriend does?'],
      answer: 'What does your boyfriend do?',
      explainEn: '<strong>does</strong> is the auxiliary, <strong>your boyfriend</strong> is the subject, and <strong>do</strong> is the main verb!',
      explainPt: 'O primeiro "does" é auxiliar e o "do" no final é o verbo principal ("o que ele faz?").'
    },
    {
      id: 'u1_sb_wo3', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Choose the CORRECT question (Workbook 1A):',
      options: ['Where did she learn to speak English?', 'Where she learnt to speak English?', 'Where did she learnt to speak English?', 'Where learnt she to speak English?'],
      answer: 'Where did she learn to speak English?',
      explainEn: 'Past Simple question: <strong>Where + did + she + learn</strong> (base form after <em>did</em>!).',
      explainPt: 'No passado com "did", o verbo principal volta para a forma normal (learn, sem -t/-ed)!'
    },
    {
      id: 'u1_sb_wo4', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Choose the CORRECT question (SB p. 8):',
      options: ['Do you have cereal for breakfast?', 'Have you cereal for breakfast?', 'Are you have cereal for breakfast?', 'Do have you cereal for breakfast?'],
      answer: 'Do you have cereal for breakfast?',
      explainEn: 'When <em>have</em> means "eat/drink/possess", make questions with <strong>Do you have...?</strong>',
      explainPt: 'Pergunta com "have" (comer/ter) usa auxiliar <strong>Do</strong>: Do you have cereal...?'
    },
    {
      id: 'u1_sb_wo5', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Choose the CORRECT question (SB Grammar Bank 1A):',
      options: ['Who are you talking to?', 'Who you are talking to?', 'To who are talking you?', 'Who are talking you to?'],
      answer: 'Who are you talking to?',
      explainEn: 'Keep the preposition <strong>to</strong> at the end, and invert <strong>are you</strong>!',
      explainPt: 'A preposição "to" fica no final e invertemos "are you": Who are you talking to?'
    },
    {
      id: 'u1_sb_wo6', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: 'SB_WB', type: 'passive',
      isReorder: true,
      original: 'girlfriend / student / is / a / your ?',
      starter: '',
      answer: 'Is your girlfriend a student?',
      accepted: ['is your girlfriend a student', 'is your girlfriend a student?'],
      wordBank: ['Is', 'your', 'girlfriend', 'a', 'student?'],
      explainEn: 'Workbook 1A: With verb <em>be</em>, invert <strong>Is</strong> + subject (<strong>your girlfriend</strong>) + a student?',
      explainPt: 'Com o verbo BE basta inverter: Is + your girlfriend + a student?'
    },
    {
      id: 'u1_sb_wo7', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: 'SB_WB', type: 'passive',
      isReorder: true,
      original: 'out / how / you / go / often / do ?',
      starter: '',
      answer: 'How often do you go out?',
      accepted: ['how often do you go out', 'how often do you go out?'],
      wordBank: ['How', 'often', 'do', 'you', 'go', 'out?'],
      explainEn: 'Workbook 1A: Keep <strong>How often</strong> together, then <strong>do you go out?</strong>',
      explainPt: 'Mantenha "How often" junto, seguido de "do you go out?".'
    },
    {
      id: 'u1_sb_wo8', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: 'SB_WB', type: 'passive',
      isReorder: true,
      original: 'did / go / last / where / you / Saturday ?',
      starter: '',
      answer: 'Where did you go last Saturday?',
      accepted: ['where did you go last saturday', 'where did you go last saturday?'],
      wordBank: ['Where', 'did', 'you', 'go', 'last', 'Saturday?'],
      explainEn: 'Workbook 1A: QUASI order — <strong>Where did you go</strong> + time expression (<strong>last Saturday</strong>) at the end.',
      explainPt: 'Ordem QUASI + expressão de tempo no final: Where did you go last Saturday?'
    },

    // ---------- 1B & 1C: PRESENT SIMPLE, FREQUENCY ADVERBS & CONTINUOUS (SB Grammar Bank & WB — 12 Qs) ----------
    {
      id: 'u1_sb_pr1', category: 'present_tenses', categoryLabel: 'Present Simple & Continuous', exam: 'SB_WB', type: 'mcq',
      prompt: 'Choose the CORRECT sentence with an adverb of frequency (SB p. 10):',
      options: ['He’s always the one who pays.', 'He always is the one who pays.', 'He’s the one who pays always.', 'Always he is the one who pays.'],
      answer: 'He’s always the one who pays.',
      explainEn: 'Adverbs of frequency (<em>always, never, often</em>) go <strong>AFTER</strong> the verb <em>be</em>!',
      explainPt: 'Advérbios de frequência (always, never, often) vêm SEMPRE DEPOIS do verbo BE (is/are/am)!'
    },
    {
      id: 'u1_sb_pr2', category: 'present_tenses', categoryLabel: 'Present Simple & Continuous', exam: 'SB_WB', type: 'mcq',
      prompt: 'Choose the CORRECT sentence (SB Grammar Bank 1B):',
      options: ['Kate hardly ever sees her family.', 'Kate sees hardly ever her family.', 'Kate doesn’t hardly ever see her family.', 'Hardly ever Kate sees her family.'],
      answer: 'Kate hardly ever sees her family.',
      explainEn: 'Adverbs of frequency go <strong>BEFORE</strong> the main verb (<em>hardly ever sees</em>) and take a positive verb!',
      explainPt: '"Hardly ever" (quase nunca) vai ANTES do verbo principal e usa verbo afirmativo!'
    },
    {
      id: 'u1_sb_pr3', category: 'present_tenses', categoryLabel: 'Present Simple & Continuous', exam: 'SB_WB', type: 'mcq',
      prompt: 'Choose the CORRECT sentence (SB Grammar Bank 1B):',
      options: ['It never rains here in August.', 'It doesn’t never rain here in August.', 'It rains never here in August.', 'It isn’t never raining here in August.'],
      answer: 'It never rains here in August.',
      explainEn: 'Use a positive verb with <strong>never</strong> (no double negative in English!) and place <em>never</em> before the main verb.',
      explainPt: 'Em inglês não existe dupla negativa: use "It never rains" (nunca "doesn’t never")!'
    },
    {
      id: 'u1_sb_pr4', category: 'present_tenses', categoryLabel: 'Present Simple & Continuous', exam: 'SB_WB', type: 'mcq',
      prompt: 'Choose the CORRECT sentence with an expression of frequency (SB Grammar Bank 1B):',
      options: ['I go to the dentist’s twice a year.', 'I twice a year go to the dentist’s.', 'I go twice a year to the dentist’s.', 'Twice a year go I to the dentist’s.'],
      answer: 'I go to the dentist’s twice a year.',
      explainEn: 'Expressions of frequency (<em>every day, once a month, twice a year</em>) go at the <strong>END</strong> of the sentence.',
      explainPt: 'Expressões como "twice a year" e "every day" ficam no FINAL da frase.'
    },
    {
      id: 'u1_sb_pr5', category: 'present_tenses', categoryLabel: 'Present Simple & Continuous', exam: 'SB_WB', type: 'mcq',
      prompt: 'A: What does José do in the evenings?  B: He _____ a lot of TV. (WB 1B)',
      options: ['watches', 'watchs', 'is watching', 'watch'],
      answer: 'watches',
      explainEn: 'After <em>-ch, -sh, -s, -x</em>, add <strong>-es</strong> for he/she/it: <strong>watches</strong>.',
      explainPt: 'Verbos terminados em -ch ganham <strong>-es</strong> na 3ª pessoa: watches.'
    },
    {
      id: 'u1_sb_pr6', category: 'present_tenses', categoryLabel: 'Present Simple & Continuous', exam: 'SB_WB', type: 'mcq',
      prompt: 'My dog’s not dangerous. He _____. (SB Grammar Bank 1C)',
      options: ['doesn’t bite', 'isn’t biting', 'don’t bite', 'not bites'],
      answer: 'doesn’t bite',
      explainEn: 'A general fact about the dog’s character → Present Simple: <strong>doesn’t bite</strong>.',
      explainPt: 'Fato geral sobre o cachorro → Present Simple: doesn’t bite.'
    },
    {
      id: 'u1_sb_pr7', category: 'present_tenses', categoryLabel: 'Present Simple & Continuous', exam: 'SB_WB', type: 'mcq',
      prompt: 'You can turn off the radio. I _____ to it. (SB Grammar Bank 1C)',
      options: ['’m not listening', 'don’t listen', 'not listening', 'am not listen'],
      answer: '’m not listening',
      explainEn: 'Happening right now → Present Continuous: <strong>I’m not listening</strong>.',
      explainPt: 'Acontecendo agora mesmo → Present Continuous: I’m not listening.'
    },
    {
      id: 'u1_sb_pr8', category: 'present_tenses', categoryLabel: 'Present Simple & Continuous', exam: 'SB_WB', type: 'mcq',
      prompt: 'I _____ to find a cash machine right now. (SB Grammar Bank 1C)',
      options: ['need', 'am needing', 'needs', 'needing'],
      answer: 'need',
      explainEn: '<strong>Need</strong> is a non-action (stative) verb — NEVER use <em>-ing</em> even with "right now"!',
      explainPt: '<strong>Need</strong> é verbo de estado — nunca usa -ing, mesmo com "right now"!'
    },
    {
      id: 'u1_sb_pr9', category: 'present_tenses', categoryLabel: 'Present Simple & Continuous', exam: 'SB_WB', type: 'mcq',
      prompt: 'Be careful! The baby _____ your pen in her mouth! (SB Grammar Bank 1C)',
      options: ['is putting', 'puts', 'is puting', 'put'],
      answer: 'is putting',
      explainEn: 'Happening right now ("Be careful!") + double the <em>t</em> in CVC verb <em>put</em> → <strong>is putting</strong>!',
      explainPt: 'Acontecendo agora ("Be careful!") + dobra o T em put → <strong>is putting</strong>!'
    },
    {
      id: 'u1_sb_pr10', category: 'present_tenses', categoryLabel: 'Present Simple & Continuous', exam: 'SB_WB', type: 'mcq',
      prompt: 'Shhhh! The children _____. (WB 1C)',
      options: ['are sleeping', 'sleep', 'is sleeping', 'sleeps'],
      answer: 'are sleeping',
      explainEn: 'Clue "Shhhh!" = happening right now! Plural <em>children</em> → <strong>are sleeping</strong>.',
      explainPt: '"Shhhh!" indica agora mesmo + plural "children" → <strong>are sleeping</strong>.'
    },
    {
      id: 'u1_sb_pr11', category: 'present_tenses', categoryLabel: 'Present Simple & Continuous', exam: 'SB_WB', type: 'mcq',
      prompt: 'I usually drink tea, but I _____ a coffee today. (SB Grammar Bank 1C)',
      options: ['want', 'am wanting', 'wants', 'wanted'],
      answer: 'want',
      explainEn: '<strong>Want</strong> is a non-action verb → always Present Simple (<strong>I want</strong>), NEVER <em>I’m wanting</em>!',
      explainPt: '<strong>Want</strong> nunca usa -ing! Mesmo com "today", fica <strong>I want</strong>.'
    },
    {
      id: 'u1_sb_pr12', category: 'present_tenses', categoryLabel: 'Present Simple & Continuous', exam: 'SB_WB', type: 'mcq',
      prompt: 'Marc lives in Paris, but he _____ in Nice at the moment. (SB Grammar Bank 1C)',
      options: ['is working', 'works', 'work', 'working'],
      answer: 'is working',
      explainEn: 'Permanent home = Present Simple (<em>lives</em>); temporary situation "at the moment" = Present Continuous (<strong>is working</strong>).',
      explainPt: 'Moradia fixa = Present Simple; trabalho temporário ("at the moment") = Present Continuous (<strong>is working</strong>).'
    },

    // ---------- 1B: DESCRIBING PEOPLE (SB Vocabulary Bank p. 150 & WB p. 6 — 6 Qs) ----------
    {
      id: 'u1_sb_dp1', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'SB_WB', type: 'mcq',
      prompt: 'A: What _____ your sister look like?  B: She’s tall and she has long blonde hair.',
      options: ['does', 'is', 'has', 'do'],
      answer: 'does',
      explainEn: 'To ask about <strong>appearance</strong>: <strong>What does she look like?</strong> (with <em>does</em>!).',
      explainPt: 'Para perguntar sobre aparência física: <strong>What does she look like?</strong>'
    },
    {
      id: 'u1_sb_dp2', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'SB_WB', type: 'mcq',
      prompt: 'A: What _____ your new boss like?  B: She’s very friendly and hard-working.',
      options: ['is', 'does', 'looks', 'has'],
      answer: 'is',
      explainEn: 'To ask about <strong>personality</strong>: <strong>What is she like?</strong> (NO "look"!).',
      explainPt: 'Para perguntar sobre personalidade/jeito: <strong>What is she like?</strong> (sem "look"!).'
    },
    {
      id: 'u1_sb_dp3', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'SB_WB', type: 'mcq',
      prompt: 'Choose the CORRECT adjective order (SB Vocabulary Bank p. 150):',
      options: ['She has long straight blonde hair.', 'She has blonde straight long hair.', 'She has straight long blonde hair.', 'She has blonde long straight hair.'],
      answer: 'She has long straight blonde hair.',
      explainEn: 'Order for hair adjectives: <strong>size → style → colour</strong> (<em>long straight blonde hair</em>).',
      explainPt: 'Ordem certa: tamanho (long) → estilo (straight) → cor (blonde).'
    },
    {
      id: 'u1_sb_dp4', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'SB_WB', type: 'mcq',
      prompt: 'Which word CANNOT be used with the word <strong>hair</strong>? (WB 1B Ex.1a)',
      options: ['tall', 'curly', 'straight', 'red'],
      answer: 'tall',
      explainEn: 'People are <em>tall</em>; hair is <em>long, short, curly, straight, red, blonde</em>.',
      explainPt: 'Pessoas são "tall" (altas); cabelo é "long" (comprido), nunca "tall"!'
    },
    {
      id: 'u1_sb_dp5', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'SB_WB', type: 'mcq',
      prompt: 'My dad never shaves. He has a _____ and a moustache. (WB 1B)',
      options: ['beard', 'bald', 'scarf', 'chin'],
      answer: 'beard',
      explainEn: 'Hair growing on the chin and cheeks = a <strong>beard</strong>.',
      explainPt: 'Barba = <strong>beard</strong> (e bigode = moustache).'
    },
    {
      id: 'u1_sb_dp6', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'SB_WB', type: 'mcq',
      prompt: 'Imogen is a _____ girl — she is very quick at learning and understanding things. (WB 1B)',
      options: ['clever', 'shy', 'lazy', 'unkind'],
      answer: 'clever',
      explainEn: 'Quick at learning and understanding = <strong>clever</strong> (opposite: <em>stupid</em>).',
      explainPt: 'Rápida para aprender = <strong>clever</strong> (esperta / inteligente).'
    },

    // ---------- 1C: CLOTHES & WEAR / CARRY / DRESS (SB p. 151 & WB p. 8 — 8 Qs) ----------
    {
      id: 'u1_sb_cl1', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: 'SB_WB', type: 'mcq',
      prompt: 'She’s wearing a blue coat and _____ a big leather bag. (SB p. 151)',
      options: ['carrying', 'wearing', 'dressing', 'putting'],
      answer: 'carrying',
      explainEn: 'Use <strong>wear</strong> for clothes/jewellery/glasses, and <strong>carry</strong> for bags and suitcases!',
      explainPt: 'Para bolsas e malas usamos <strong>carry</strong> (carregar), não "wear"!'
    },
    {
      id: 'u1_sb_cl2', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: 'SB_WB', type: 'mcq',
      prompt: 'The Italians _____ very well. Lucy always dresses in black. (SB p. 151)',
      options: ['dress', 'wear', 'carry', 'put'],
      answer: 'dress',
      explainEn: 'Use <strong>dress</strong> (with NO object) to talk about the style/way people dress.',
      explainPt: '<strong>Dress</strong> (sem objeto depois) = vestir-se bem / se vestir de tal jeito.'
    },
    {
      id: 'u1_sb_cl3', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: 'SB_WB', type: 'mcq',
      prompt: 'Workbook 1C: “This is like a shirt, but for women.”',
      options: ['a blouse', 'a tie', 'a cardigan', 'a scarf'],
      answer: 'a blouse',
      explainEn: '<strong>A blouse</strong> is a light shirt-style top worn by women.',
      explainPt: '<strong>A blouse</strong> = blusa social feminina.'
    },
    {
      id: 'u1_sb_cl4', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: 'SB_WB', type: 'mcq',
      prompt: 'Workbook 1C: “This keeps your neck warm in winter.”',
      options: ['a scarf', 'gloves', 'socks', 'a belt'],
      answer: 'a scarf',
      explainEn: '<strong>A scarf</strong> goes around your neck to keep you warm.',
      explainPt: '<strong>A scarf</strong> = cachecol.'
    },
    {
      id: 'u1_sb_cl5', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: 'SB_WB', type: 'mcq',
      prompt: 'Workbook 1C: “You wear these in your ears.”',
      options: ['earrings', 'bracelets', 'necklaces', 'rings'],
      answer: 'earrings',
      explainEn: '<strong>Earrings</strong> are jewellery worn in your ears.',
      explainPt: '<strong>Earrings</strong> = brincos.'
    },
    {
      id: 'u1_sb_cl6', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: 'SB_WB', type: 'mcq',
      prompt: 'Workbook 1C: “You wear these when you go to bed.”',
      options: ['pyjamas', 'leggings', 'tights', 'tracksuits'],
      answer: 'pyjamas',
      explainEn: '<strong>Pyjamas</strong> are comfortable clothes worn for sleeping.',
      explainPt: '<strong>Pyjamas</strong> = pijama.'
    },
    {
      id: 'u1_sb_cl7', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: 'SB_WB', type: 'mcq',
      prompt: 'Workbook 1C: “People wear these open shoes to the beach.”',
      options: ['flip-flops', 'boots', 'trainers', 'socks'],
      answer: 'flip-flops',
      explainEn: '<strong>Flip-flops</strong> are simple rubber beach sandals.',
      explainPt: '<strong>Flip-flops</strong> = chinelos de dedo.'
    },
    {
      id: 'u1_sb_cl8', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: 'SB_WB', type: 'mcq',
      prompt: 'Workbook 1C: “They keep your feet warm inside your shoes.”',
      options: ['socks', 'gloves', 'flip-flops', 'underwear'],
      answer: 'socks',
      explainEn: '<strong>Socks</strong> keep your feet warm inside shoes or boots.',
      explainPt: '<strong>Socks</strong> = meias.'
    },

    // ---------- PRACTICAL ENGLISH EPISODE 1: HOTEL PROBLEMS & SOCIAL ENGLISH (SB p. 14 & WB p. 10 — 10 Qs) ----------
    {
      id: 'u1_pe1', category: 'practical_english', categoryLabel: 'Practical English 1 (Hotel)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Calling hotel reception: “Hello. _____ is room 613.”',
      options: ['This', 'Here', 'It', 'I'],
      answer: 'This',
      explainEn: 'On the phone in English, always introduce yourself or your room with <strong>This is...</strong>',
      explainPt: 'Ao telefone em inglês, sempre diga <strong>This is room 613</strong> (nunca "I am room 613").'
    },
    {
      id: 'u1_pe2', category: 'practical_english', categoryLabel: 'Practical English 1 (Hotel)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Calling reception: “Hello. I’m sorry to _____ you again, but I have a problem with the wi-fi.”',
      options: ['bother', 'ask', 'call', 'tell'],
      answer: 'bother',
      explainEn: 'Polite phrase: <strong>I’m sorry to bother you</strong> (= sorry to disturb/trouble you).',
      explainPt: '<strong>I’m sorry to bother you</strong> = desculpe incomodar você.'
    },
    {
      id: 'u1_pe3', category: 'practical_english', categoryLabel: 'Practical English 1 (Hotel)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Receptionist: “I’m sorry, sir. I’ll _____ somebody up to look at the air conditioning right now.”',
      options: ['send', 'put', 'give', 'make'],
      answer: 'send',
      explainEn: '<strong>I’ll send somebody up</strong> = I will send a staff member up to your room.',
      explainPt: '<strong>I’ll send somebody up</strong> = vou mandar alguém subir agora.'
    },
    {
      id: 'u1_pe4', category: 'practical_english', categoryLabel: 'Practical English 1 (Hotel)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Guest: “I can’t get a wi-fi signal.”  Receptionist: “I’m sorry, sir. I’ll _____ you through to IT.”',
      options: ['put', 'send', 'take', 'pass'],
      answer: 'put',
      explainEn: 'Phrasal verb for transferring a phone call: <strong>put you through to</strong> IT.',
      explainPt: '<strong>Put you through to...</strong> = transferir a ligação para...'
    },
    {
      id: 'u1_pe5', category: 'practical_english', categoryLabel: 'Practical English 1 (Hotel)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Guest: “This room is very noisy.” Choose the receptionist’s best offer with <em>I’ll</em> (WB p. 10):',
      options: ['I’ll see if we have a quieter one.', 'I’ll put you through to IT.', 'I’ll send two bottles of water.', 'I’ll ask the chef to call you.'],
      answer: 'I’ll see if we have a quieter one.',
      explainEn: 'For a noisy room, the receptionist offers: <strong>I’ll see if we have a quieter one.</strong>',
      explainPt: 'Para quarto barulhento: "Vou ver se temos um mais silencioso."'
    },
    {
      id: 'u1_pe6', category: 'practical_english', categoryLabel: 'Practical English 1 (Hotel)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Social English: “What’s your room like? Do you have a good _____?”',
      options: ['view', 'look', 'sight', 'window'],
      answer: 'view',
      explainEn: 'Collocation: <strong>have a good view</strong> (what you can see outside your window).',
      explainPt: 'Ter uma boa vista da janela = <strong>have a good view</strong>.'
    },
    {
      id: 'u1_pe7', category: 'practical_english', categoryLabel: 'Practical English 1 (Hotel)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Social English: “You had a very long flight. You _____ be really tired.”',
      options: ['must', 'can', 'need', 'have'],
      answer: 'must',
      explainEn: 'We say <strong>You must be really tired</strong> when it’s obvious someone is tired.',
      explainPt: '<strong>You must be really tired</strong> = você deve estar muito cansado(a).'
    },
    {
      id: 'u1_pe8', category: 'practical_english', categoryLabel: 'Practical English 1 (Hotel)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Social English: “We need to get up early tomorrow.” — “Yes, I _____ you’re right.”',
      options: ['guess', 'want', 'tell', 'know'],
      answer: 'guess',
      explainEn: 'Natural conversational agreement: <strong>I guess you’re right.</strong>',
      explainPt: '<strong>I guess you’re right</strong> = acho que você tem razão.'
    },
    {
      id: 'u1_pe9', category: 'practical_english', categoryLabel: 'Practical English 1 (Hotel)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Social English: “_____, what time’s the meeting tomorrow?”',
      options: ['By the way', 'On the way', 'In the way', 'At the way'],
      answer: 'By the way',
      explainEn: '<strong>By the way</strong> introduces a new topic or quick reminder ("aliás / a propósito").',
      explainPt: '<strong>By the way</strong> = a propósito / aliás.'
    },
    {
      id: 'u1_pe10', category: 'practical_english', categoryLabel: 'Practical English 1 (Hotel)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Social English: “It’s so good to see you again.” — “It’s great to see you, _____.”',
      options: ['too', 'two', 'to', 'also'],
      answer: 'too',
      explainEn: 'At the end of a sentence meaning "also", spell it <strong>too</strong>!',
      explainPt: 'No final da frase significando "também", escreve-se <strong>too</strong>.'
    },

    // ---------- 1A/1B/1C PRONUNCIATION: ALPHABET, FINAL -S/-ES & /ə/ vs /ɜː/ (SB pp. 8, 10, 11 — 6 Qs) ----------
    {
      id: 'u1_sb_sn1', category: 'pron_sound', categoryLabel: 'Pronunciation: Sounds', exam: 'SB_WB', type: 'sound',
      prompt: 'Alphabet (SB 1A): Which letter has the SAME /eɪ/ vowel sound as <strong>A</strong> (train)?',
      referenceWord: 'train',
      phoneme: '/eɪ/ (train)',
      options: ['K', 'E', 'F', 'I'],
      answer: 'K',
      explainEn: 'The /eɪ/ (train) letters are <strong>A, H, J, K</strong>!',
      explainPt: 'As letras com som de "train" (/eɪ/) são <strong>A, H, J, K</strong>.'
    },
    {
      id: 'u1_sb_sn2', category: 'pron_sound', categoryLabel: 'Pronunciation: Sounds', exam: 'SB_WB', type: 'sound',
      prompt: 'Alphabet (SB 1A): Which letter has the SAME /e/ vowel sound as <strong>F</strong> (egg)?',
      referenceWord: 'egg',
      phoneme: '/e/ (egg)',
      options: ['S', 'C', 'J', 'U'],
      answer: 'S',
      explainEn: 'The /e/ (egg) letters are <strong>F, L, M, N, S, X, Z</strong> (<em>S = /es/</em>, while <em>C = /siː/</em>!).',
      explainPt: 'As letras com som de "egg" (/e/) são <strong>F, L, M, N, S, X, Z</strong>.'
    },
    {
      id: 'u1_sb_sn3', category: 'pron_sound', categoryLabel: 'Pronunciation: Sounds', exam: 'SB_WB', type: 'sound',
      prompt: 'Alphabet (SB 1A): Which letter has the SAME /uː/ vowel sound as <strong>U</strong> (boot)?',
      referenceWord: 'boot',
      phoneme: '/uː/ (boot)',
      options: ['Q', 'O', 'Y', 'R'],
      answer: 'Q',
      explainEn: 'The /uː/ (boot) letters are <strong>Q, U, W</strong>!',
      explainPt: 'As letras com som de "boot" (/uː/) são <strong>Q, U, W</strong>.'
    },
    {
      id: 'u1_sb_sn4', category: 'pron_sound', categoryLabel: 'Pronunciation: Sounds', exam: 'SB_WB', type: 'sound',
      prompt: 'Final -s/-es (SB 1B): Which verb adds an extra syllable <strong>/ɪz/</strong> (like <em>watches</em>)?',
      referenceWord: 'watches',
      phoneme: '/ɪz/ (extra syllable)',
      options: ['teaches', 'cooks', 'lives', 'goes'],
      answer: 'teaches',
      explainEn: 'After <em>-ch</em>, <strong>teaches</strong> is pronounced with an extra syllable: /ˈtiːtʃɪz/!',
      explainPt: 'Depois de -ch, <strong>teaches</strong> ganha sílaba extra /ɪz/ (como watches).'
    },
    {
      id: 'u1_sb_sn5', category: 'pron_sound', categoryLabel: 'Pronunciation: Sounds', exam: 'SB_WB', type: 'sound',
      prompt: 'Final -s/-es (SB 1B): Which plural noun is pronounced with <strong>/ɪz/</strong> (like <em>glasses</em>)?',
      referenceWord: 'glasses',
      phoneme: '/ɪz/ (extra syllable)',
      options: ['languages', 'books', 'boys', 'friends'],
      answer: 'languages',
      explainEn: 'After <em>-ge</em>, <strong>languages</strong> adds the /ɪz/ syllable!',
      explainPt: 'Depois de -ge, <strong>languages</strong> tem final /ɪz/ (lan-gua-ges).'
    },
    {
      id: 'u1_sb_sn6', category: 'pron_sound', categoryLabel: 'Pronunciation: Sounds', exam: 'SB_WB', type: 'sound',
      prompt: 'Vowel sounds (WB 1C): Which word has the stressed <strong>/ɜː/</strong> sound like <strong>bird</strong>?',
      referenceWord: 'bird',
      phoneme: '/ɜː/ (bird)',
      options: ['prefer', 'cardigan', 'sandals', 'fashion'],
      answer: 'prefer',
      explainEn: '<strong>Pre-FER</strong> has the stressed <strong>/ɜː/</strong> (bird) sound; cardigan, sandals, and fashion have unstressed /ə/.',
      explainPt: '<strong>Prefer</strong> tem o som forte /ɜː/ (bird), igual a shirt, skirt e third!'
    },

    // ---------- EXTRA DEEP-GUIDE PRACTICE: 3 "LIKES", ADJECTIVES, SPELLING & CLOTHES VERBS (15 Qs) ----------
    {
      id: 'u1_sb_ex1', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'SB_WB', type: 'mcq',
      prompt: 'A: What _____ your brother like doing at weekends?  B: He loves cycling and playing chess.',
      options: ['does', 'is', 'looks', 'has'],
      answer: 'does',
      explainEn: 'To ask about <strong>hobbies / tastes</strong>: <strong>What does he like (doing)?</strong>',
      explainPt: 'Para perguntar sobre gostos e hobbies: <strong>What does he like doing?</strong>'
    },
    {
      id: 'u1_sb_ex2', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'SB_WB', type: 'mcq',
      prompt: 'Charlotte says her dad is really _____ — she always has a great time when they go out together! (SB p. 9)',
      options: ['fun', 'funny', 'serious', 'quiet'],
      answer: 'fun',
      explainEn: '<strong>Fun</strong> = enjoyable to spend time with; <strong>funny</strong> = makes you laugh with jokes.',
      explainPt: '<strong>Fun</strong> = divertido passar tempo junto; <strong>funny</strong> = engraçado (faz rir).'
    },
    {
      id: 'u1_sb_ex3', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'SB_WB', type: 'mcq',
      prompt: 'He always says “please” and “thank you” to everybody. He’s very _____.',
      options: ['polite', 'rude', 'impatient', 'mean'],
      answer: 'polite',
      explainEn: 'Good manners = <strong>polite</strong> (opposite: <em>rude</em>).',
      explainPt: 'Boas maneiras = <strong>polite</strong> (educado); oposto: <em>rude</em>.'
    },
    {
      id: 'u1_sb_ex4', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'SB_WB', type: 'mcq',
      prompt: 'My bus was 20 minutes late, but Emma stayed completely calm and waited. She’s really _____.',
      options: ['patient', 'impatient', 'nervous', 'rude'],
      answer: 'patient',
      explainEn: 'Able to wait calmly without getting angry = <strong>patient</strong> (opposite: <em>impatient</em>).',
      explainPt: 'Sabe esperar com calma = <strong>patient</strong> (paciente).'
    },
    {
      id: 'u1_sb_ex5', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'SB_WB', type: 'mcq',
      prompt: 'You can always trust Daniel — he never lies. He’s completely _____.',
      options: ['honest', 'dishonest', 'shy', 'lazy'],
      answer: 'honest',
      explainEn: 'Always telling the truth = <strong>honest</strong> (opposite: <em>dishonest</em>).',
      explainPt: 'Sempre fala a verdade = <strong>honest</strong> (honesto).'
    },
    {
      id: 'u1_sb_ex6', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'SB_WB', type: 'mcq',
      prompt: 'My flatmate never gets stressed about small problems. He’s very relaxed and _____.',
      options: ['easy-going', 'impatient', 'rude', 'mean'],
      answer: 'easy-going',
      explainEn: '<strong>Easy-going</strong> = relaxed, calm, and easy to live or get on with.',
      explainPt: '<strong>Easy-going</strong> = tranquilo / de boa / fácil de conviver.'
    },
    {
      id: 'u1_sb_ex7', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'SB_WB', type: 'mcq',
      prompt: 'Choose the MOST polite way to describe someone who is heavier than average (SB p. 150):',
      options: ['He’s a bit overweight.', 'He’s very fat.', 'He’s too big.', 'He’s very tall.'],
      answer: 'He’s a bit overweight.',
      explainEn: 'In English, <em>fat</em> is impolite; say <strong>a bit overweight</strong> instead.',
      explainPt: 'Em inglês, "fat" é grosseiro; o jeito educado é <strong>a bit overweight</strong>.'
    },
    {
      id: 'u1_sb_ex8', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'SB_WB', type: 'mcq',
      prompt: 'She is 25 years old, so we can say she is _____.',
      options: ['in her mid-twenties', 'in her early thirties', 'in her late twenties', 'middle-aged'],
      answer: 'in her mid-twenties',
      explainEn: '24–26 = <strong>in her mid-twenties</strong> (20–23 = early twenties; 27–29 = late twenties).',
      explainPt: 'Entre 24 e 26 anos = <strong>in her mid-twenties</strong>.'
    },
    {
      id: 'u1_sb_ex9', category: 'personality', categoryLabel: 'Personality & Appearance', exam: 'SB_WB', type: 'mcq',
      prompt: 'Which adjective is usually used for MEN, not women? (SB p. 150)',
      options: ['handsome', 'attractive', 'good-looking', 'slim'],
      answer: 'handsome',
      explainEn: '<strong>Handsome</strong> is normally used for men; <em>beautiful</em> for women; <em>attractive / good-looking</em> for both.',
      explainPt: '<strong>Handsome</strong> é usado normalmente para homens; <em>attractive</em> e <em>good-looking</em> servem para ambos!'
    },
    {
      id: 'u1_sb_ex10', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: 'SB_WB', type: 'mcq',
      prompt: 'It’s really cold outside! _____ your coat and gloves before you leave.',
      options: ['Put on', 'Wear', 'Dress', 'Carry'],
      answer: 'Put on',
      explainEn: '<strong>Put on</strong> = the action of putting clothes onto your body right now!',
      explainPt: '<strong>Put on</strong> = a ação de vestir/colocar a roupa agora.'
    },
    {
      id: 'u1_sb_ex11', category: 'clothes', categoryLabel: 'Clothes Vocabulary', exam: 'SB_WB', type: 'mcq',
      prompt: 'I need to buy a new _____ of trainers for running in the park. (SB p. 151)',
      options: ['pair', 'piece', 'set', 'one'],
      answer: 'pair',
      explainEn: 'For plural footwear/clothes (shoes, trainers, boots, jeans, trousers), use <strong>a pair of</strong>.',
      explainPt: 'Para calçados e calças no plural usamos sempre <strong>a pair of</strong> (um par de).'
    },
    {
      id: 'u1_sb_ex12', category: 'present_tenses', categoryLabel: 'Present Simple & Continuous', exam: 'SB_WB', type: 'mcq',
      prompt: 'Spelling check (1B): My brother _____ English at university in Cork.',
      options: ['studies', 'studys', 'studyies', 'study'],
      answer: 'studies',
      explainEn: 'Consonant + <em>y</em> → drop <em>y</em> and add <strong>-ies</strong>: <em>study → <strong>studies</strong></em>.',
      explainPt: 'Consoante + Y vira -IES: <strong>studies</strong>.'
    },
    {
      id: 'u1_sb_ex13', category: 'present_tenses', categoryLabel: 'Present Simple & Continuous', exam: 'SB_WB', type: 'mcq',
      prompt: 'Spelling check (1C): Look! That man _____ across the street.',
      options: ['is running', 'is runing', 'runs', 'running'],
      answer: 'is running',
      explainEn: 'C-V-C short verb <em>run</em> doubles the <strong>n</strong> before <em>-ing</em>: <strong>is running</strong>!',
      explainPt: 'Verbo curtinho consoante-vogal-consoante (run) dobra o N: <strong>is running</strong>!'
    },
    {
      id: 'u1_sb_ex14', category: 'present_tenses', categoryLabel: 'Present Simple & Continuous', exam: 'SB_WB', type: 'mcq',
      prompt: 'Spelling check (1C): In the painting, she _____ at the camera.',
      options: ['isn’t smiling', 'isn’t smileing', 'doesn’t smiling', 'not smiling'],
      answer: 'isn’t smiling',
      explainEn: 'Drop silent <em>-e</em> before <em>-ing</em>: <em>smile → <strong>smiling</strong></em>!',
      explainPt: 'Corta o E mudo antes do -ing: smile → <strong>smiling</strong>!'
    },
    {
      id: 'u1_sb_ex15', category: 'word_order', categoryLabel: 'Word Order (1A)', exam: 'SB_WB', type: 'mcq',
      prompt: 'Returning a question (SB 1A): “I’m from Brazil. _____?”',
      options: ['What about you', 'How are you from', 'Where you from', 'What you about'],
      answer: 'What about you',
      explainEn: 'To return a question naturally in conversation, say <strong>And you?</strong> or <strong>What about you?</strong>',
      explainPt: 'Para devolver a pergunta de forma natural: <strong>And you?</strong> ou <strong>What about you?</strong> (E você?).'
    }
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
    },
    {
      id: 'charlotte_clint',
      title: 'So, how was the date? (Charlotte & Clint)',
      badge: 'Student’s Book 1B Reading (p. 9)',
      subtitle: 'Many children are now helping their single parents find love. Read about Charlotte and her dad, Clint.',
      glossary: {
        'divorced': { en: 'no longer married to your husband or wife', pt: 'divorciado(a)' },
        'end up alone': { en: 'finally be alone in the future', pt: 'acabar sozinho(a)' },
        'remarried': { en: 'married again to a new partner', pt: 'casou-se novamente' },
        'look after': { en: 'take care of someone', pt: 'cuidar de' },
        'treat': { en: 'behave towards someone in a particular way', pt: 'tratar (alguém)' },
        'gentleman': { en: 'a polite, kind, and respectful man', pt: 'cavalheiro' },
        'spark': { en: 'a sudden special romantic connection between two people', pt: 'faísca / química' },
        'destiny': { en: 'what happens to you in the future as if planned by fate', pt: 'destino' },
        'hopeful': { en: 'believing that something good will happen', pt: 'esperançoso(a)' }
      },
      paragraphs: [
        {
          speaker: 'A Daughter Helping Her Dad',
          text: '“So, how was the date?” You probably think this is a parent asking the question to their child. But many children are now helping their single parents find love, too. Clint Bouchez, a 52-year-old businessman from Reigate, Surrey, got [[divorced]] ten years ago. His daughter, 26-year-old Charlotte, doesn’t want her dad to [[end up alone]] – her mum [[remarried]] five years ago, and Charlotte has a boyfriend.'
        },
        {
          speaker: 'Very Close Together',
          text: 'Charlotte and Clint are very close. They often go out together in the evening, they’re planning a trip to India for later in the year, and they’re both Bruce Springsteen fans. But Charlotte thinks that Clint needs a new partner, and he agrees. “My dad is the perfect man,” she says. “He’s warm, he’s generous, he knows how to [[look after]] a woman, how to [[treat]] a woman. He’s a [[gentleman]]. He’s always the one who pays on dates. He’s romantic and he’s fun. I don’t mind spending Friday and Saturday nights with my dad and that says a lot – I’m only 26.”'
        },
        {
          speaker: 'Dating in the 21st Century',
          text: 'Dating in the 21st century is very different from when Clint was young. Internet dating has changed everything. “It’s difficult now just to walk over to a woman and ask her ‘Can I buy you a drink?’” he says. “Before, when you met people face to face, there was sometimes a [[spark]], a feeling of romantic [[destiny]] – you don’t get that from someone’s profile picture.”'
        },
        {
          speaker: 'Still Looking for “The One”',
          text: 'Charlotte wrote Clint’s dating profile for an online dating website. Clint would like to meet a woman who works, preferably a businesswoman — someone who’s independent, but funny and clever. He has had several dates, but none of the women were right for him. He and Charlotte are still looking. “I’m always [[hopeful]],” he says. “I really believe that sooner or later I’m going to find ‘the one’.”'
        }
      ],
      sets: {
        'SB1B': {
          label: 'Student’s Book 1B (8 Qs)',
          mcq: [
            { id: 'u1sb_r1', prompt: '1. Why does Charlotte want to find a partner for Clint?', options: ['A: Because she is moving to India without him', 'B: Because she doesn’t want him to end up alone', 'C: Because he doesn’t like going out with her', 'D: Because he just got divorced last year'], answer: 'B: Because she doesn’t want him to end up alone', quote: 'His daughter, 26-year-old Charlotte, doesn’t want her dad to end up alone', explainEn: 'Her mum remarried and Charlotte has a boyfriend, so she doesn’t want Clint to <strong>end up alone</strong>.', explainPt: 'A mãe casou de novo e Charlotte namora, então ela não quer que o pai acabe sozinho.' },
            { id: 'u1sb_r2', prompt: '2. According to Clint, how was dating different when he was young?', options: ['A: People only met through newspapers', 'B: People met face to face and could feel an instant spark', 'C: Men never paid for dinner on dates', 'D: Women always chose partners for their fathers'], answer: 'B: People met face to face and could feel an instant spark', quote: 'Before, when you met people face to face, there was sometimes a "spark"', explainEn: 'He says meeting <strong>face to face</strong> gave a romantic spark you don’t get from a profile picture.', explainPt: 'Antes as pessoas se conheciam pessoalmente e sentiam aquela "faísca" (spark).' },
            { id: 'u1sb_r3', prompt: '3. How did Charlotte help Clint find dates?', options: ['A: She took him to a Bruce Springsteen concert', 'B: She wrote his profile for an online dating website', 'C: She introduced him to her friends from work', 'D: She paid for his trip to India'], answer: 'B: She wrote his profile for an online dating website', quote: 'Charlotte wrote Clint’s dating profile for an online dating website', explainEn: 'Charlotte wrote Clint’s <strong>online dating profile</strong>.', explainPt: 'Charlotte escreveu o perfil dele em um site de namoro.' },
            { id: 'u1sb_r4', prompt: '4. What kind of partner is Clint looking for?', options: ['A: Someone quiet who prefers staying at home', 'B: An independent businesswoman who is funny and clever', 'C: A younger woman who loves travelling to India', 'D: A musician who loves rock concerts'], answer: 'B: An independent businesswoman who is funny and clever', quote: 'preferably a businesswoman. Someone who’s independent, but funny and clever', explainEn: 'He’d like an <strong>independent businesswoman</strong> who is <strong>funny and clever</strong>.', explainPt: 'Ele busca uma mulher independente (preferencialmente empresária), engraçada e inteligente.' }
          ],
          tf: [
            { id: 'u1sb_rt1', prompt: '1. Clint and Charlotte are planning to travel to India together.', answer: 'True', explainEn: '<strong>True!</strong> "They’re planning a trip to India for later in the year."', explainPt: 'Verdadeiro!' },
            { id: 'u1sb_rt2', prompt: '2. Charlotte says her dad hates paying on dates.', answer: 'False', explainEn: '<strong>False!</strong> "He’s generous... He’s always the one who pays on dates."', explainPt: 'Falso! Ele é generoso e sempre paga nos encontros.' },
            { id: 'u1sb_rt3', prompt: '3. Clint hasn’t been on any dates from the website yet.', answer: 'False', explainEn: '<strong>False!</strong> "He has had several dates, but none of the women were right for him."', explainPt: 'Falso! Ele já teve vários encontros, mas ainda não achou a pessoa certa.' },
            { id: 'u1sb_rt4', prompt: '4. Clint is optimistic about finding the right partner one day.', answer: 'True', explainEn: '<strong>True!</strong> "I’m always hopeful... sooner or later I’m going to find ‘the one’."', explainPt: 'Verdadeiro! Ele diz que está sempre esperançoso.' }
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
    { id: 'u1fc24', deck: 'grammar', front: 'QUASI Question Order', backEn: 'Question word + Auxiliary + Subject + Infinitive', backPt: 'Palavra de pergunta + Auxiliar + Sujeito + Verbo', example: 'What are you studying at university?', tag: 'Grammar 1A' },
    { id: 'u1fc25', deck: 'grammar', front: 'Adverbs of Frequency position', backEn: 'BEFORE main verb / AFTER verb BE', backPt: 'ANTES do verbo normal / DEPOIS de am, is, are', example: 'He’s always late. Kate hardly ever sees them.', tag: 'Grammar 1B' },
    { id: 'u1fc26', deck: 'grammar', front: 'What does she look like? ≠ What is she like?', backEn: 'Appearance (look like) ≠ Personality (be like)', backPt: 'Aparência física ≠ Personalidade/jeito', example: 'What does she look like? She has curly hair.', tag: 'SB 1B' },
    { id: 'u1fc27', deck: 'verbs', front: 'wear ≠ carry ≠ dress', backEn: 'Wear clothes/glasses · Carry bags · Dress well (no object)', backPt: 'Vestir/usar · Carregar bolsa · Vestir-se bem', example: 'She’s wearing a coat and carrying a bag.', tag: 'SB 1C' },
    { id: 'u1fc28', deck: 'verbs', front: 'be born / live in a flat', backEn: 'Where were you born? / Do you live in a house or a flat?', backPt: 'Nascer / morar em um apartamento', example: 'I was born in Brazil. I live in a flat.', tag: 'Verbs 1A' },
    { id: 'u1fc29', deck: 'verbs', front: 'do sport / listen to music', backEn: 'Collocations: do exercise/sport · listen to + music', backPt: 'Fazer esporte · ouvir música', example: 'Do you do any sport? What music do you listen to?', tag: 'Verbs 1A' },
    { id: 'u1fc30', deck: 'clothes', front: 'a blouse / a scarf / earrings', backEn: 'Woman’s shirt / neck warmer / jewellery for ears', backPt: 'Blusa social / cachecol / brincos', example: 'She wore a white blouse and silver earrings.', tag: 'WB 1C' },
    { id: 'u1fc31', deck: 'clothes', front: 'pyjamas / flip-flops / socks', backEn: 'Sleepwear / beach sandals / foot warmers', backPt: 'Pijama / chinelos / meias', example: 'People wear flip-flops to the beach.', tag: 'WB 1C' },
    { id: 'u1fc32', deck: 'appearance', front: 'Hair adjective order', backEn: 'Size → Style → Colour + hair', backPt: 'Tamanho → Estilo → Cor + hair', example: 'She has long straight blonde hair.', tag: 'SB 1B' },
    { id: 'u1fc33', deck: 'practical', front: 'Hello. This is room 613.', backEn: 'Polite way to identify your room on the hotel phone', backPt: 'Olá, aqui é do quarto 613.', example: 'Hello. This is room 613. There’s a problem with the wi-fi.', tag: 'Practical English 1' },
    { id: 'u1fc34', deck: 'practical', front: 'I’m sorry to bother you.', backEn: 'Polite apology before asking for help', backPt: 'Desculpe incomodar você.', example: 'I’m sorry to bother you again, sir.', tag: 'Practical English 1' },
    { id: 'u1fc35', deck: 'practical', front: 'I’ll send somebody up.', backEn: 'Offer to send hotel staff to your room right now', backPt: 'Vou mandar alguém subir agora.', example: 'I’m sorry, sir. I’ll send somebody up right now.', tag: 'Practical English 1' },
    { id: 'u1fc36', deck: 'practical', front: 'I’ll put you through to IT.', backEn: 'Connect your phone call to another department', backPt: 'Vou transferir você para o TI.', example: 'I can’t get a signal. — I’ll put you through to IT.', tag: 'Practical English 1' },
    { id: 'u1fc37', deck: 'practical', front: 'Do you have a good view?', backEn: 'Ask if someone can see something nice from their window', backPt: 'Você tem uma boa vista?', example: 'Do you have a good view? Yes, I can see the mountains.', tag: 'Social English 1' },
    { id: 'u1fc38', deck: 'practical', front: 'You must be really tired.', backEn: 'Sympathetic comment after a long journey/day', backPt: 'Você deve estar muito cansado(a).', example: 'You had a long flight. You must be really tired.', tag: 'Social English 1' },
    { id: 'u1fc39', deck: 'practical', front: 'I guess you’re right.', backEn: 'Casual way to agree with someone', backPt: 'Acho que você tem razão.', example: 'We need to get up early. — Yes, I guess you’re right.', tag: 'Social English 1' },
    { id: 'u1fc40', deck: 'practical', front: 'By the way, ...', backEn: 'Expression used to introduce a new topic or reminder', backPt: 'A propósito / aliás, ...', example: 'By the way, what time is the meeting tomorrow?', tag: 'Social English 1' }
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
    'blouse': { en: 'a light shirt-style top worn by women', pt: 'blusa social feminina' },
    'pyjamas': { en: 'soft loose clothes you wear in bed', pt: 'pijama' },
    'flip-flops': { en: 'simple open rubber sandals worn at the beach', pt: 'chinelos de dedo' },
    'scarf': { en: 'a strip of warm cloth worn around your neck', pt: 'cachecol' },
    'earrings': { en: 'jewellery worn in your ears', pt: 'brincos' },
    'underwear': { en: 'clothes worn directly under your trousers and top', pt: 'roupa íntima / roupa de baixo' },
    'socks': { en: 'soft coverings worn on your feet inside shoes', pt: 'meias' },
    'leggings': { en: 'tight stretchy trousers worn for casual wear or sport', pt: 'calça legging' },
    'apron': { en: 'a cloth worn over your front to keep clothes clean while cooking', pt: 'avental' },
    'posters': { en: 'large printed pictures put on a wall', pt: 'pôsteres / cartazes' },
    'overweight': { en: 'heavier than what is healthy', pt: 'acima do peso' },
    'slim': { en: 'thin in an attractive and healthy way', pt: 'magro(a) / esbelto(a)' },
    'handsome': { en: 'good-looking (usually used for men)', pt: 'bonito / charmoso (para homens)' },
    'attractive': { en: 'pleasant to look at (for both men and women)', pt: 'atraente / bonito(a)' },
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
    'pairs': { en: 'groups of two people working together', pt: 'duplas / pares' },
    'bother': { en: 'to disturb or cause trouble for someone', pt: 'incomodar' },
    'signal': { en: 'radio or wi-fi connection strength on your phone/laptop', pt: 'sinal (de wi-fi/celular)' },
    'air conditioning': { en: 'a machine that keeps a room cool', pt: 'ar-condicionado' },
    'view': { en: 'what you can see from a window or high place', pt: 'vista' },
    'by the way': { en: 'phrase used to add an extra point or change the topic', pt: 'a propósito / aliás' },
    'reception': { en: 'the front desk of a hotel where guests check in and ask for help', pt: 'recepção (de hotel)' },
    'cash machine': { en: 'a machine outside a bank where you take out money (ATM)', pt: 'caixa eletrônico' },
    'hardly ever': { en: 'almost never', pt: 'quase nunca' },
    'twice a year': { en: 'two times every year', pt: 'duas vezes por ano' },
    'crisps': { en: 'thin crunchy slices of fried potato in a packet (British/Irish English)', pt: 'batatinha chips' },
    'flat': { en: 'a set of rooms to live in inside a building (apartment)', pt: 'apartamento' },
    'divorced': { en: 'no longer married to a former husband or wife', pt: 'divorciado(a)' },
    'remarried': { en: 'married again to another person', pt: 'casou-se novamente' },
    'gentleman': { en: 'a polite, kind, and respectful man', pt: 'cavalheiro' },
    'spark': { en: 'a special feeling of romantic attraction between two people', pt: 'química / faísca' },
    'destiny': { en: 'things that happen as if planned by fate', pt: 'destino' },
    'hopeful': { en: 'feeling optimistic that something good will happen', pt: 'esperançoso(a)' },
    'dangerous': { en: 'able to hurt or harm you', pt: 'perigoso(a)' },
    'bite': { en: 'to cut or hold something using teeth', pt: 'morder' },
    'shaves': { en: 'removes hair from the face with a razor', pt: 'faz a barba' },
    'noisy': { en: 'making a lot of loud sound', pt: 'barulhento(a)' },
    'quieter': { en: 'making less noise', pt: 'mais silencioso(a)' },
    'flight': { en: 'a journey by plane', pt: 'voo' },
    'leather': { en: 'strong material made from animal skin', pt: 'couro' },
    'polite': { en: 'having good manners and showing respect', pt: 'educado(a)' },
    'rude': { en: 'impolite; not showing good manners', pt: 'mal-educado(a) / grosseiro(a)' },
    'patient': { en: 'able to wait calmly without getting angry', pt: 'paciente' },
    'impatient': { en: 'easily annoyed when you have to wait', pt: 'impaciente' },
    'honest': { en: 'always telling the truth', pt: 'honesto(a)' },
    'dishonest': { en: 'not truthful; lying or cheating', pt: 'desonesto(a)' },
    'confident': { en: 'feeling sure about yourself and your abilities', pt: 'confiante' },
    'easy-going': { en: 'relaxed, calm, and easy to get on with', pt: 'tranquilo(a) / de boa' },
    'optimistic': { en: 'expecting good things to happen in the future', pt: 'otimista' },
    'wavy': { en: 'hair with soft gentle curves (between straight and curly)', pt: 'ondulado (cabelo)' },
    'freckles': { en: 'small light brown spots on the skin of the face', pt: 'sardas' },
    'cosy': { en: 'warm, comfortable, and relaxing', pt: 'aconchegante / quentinho' },
    'bench': { en: 'a long seat for two or more people in a park', pt: 'banco (de parque)' },
    'pouring': { en: 'making a liquid flow from a jug or bottle into a cup/bowl', pt: 'despejando / servindo líquido' },
    'hoodie': { en: 'a casual warm sweatshirt with a hood', pt: 'blusa de moletom com capuz' },
    'raincoat': { en: 'a waterproof coat worn when it rains', pt: 'capa de chuva' },
    'strangers': { en: 'people you do not know', pt: 'desconhecidos / estranhos' },
    'neighbourhoods': { en: 'areas of a town or city where people live', pt: 'bairros / vizinhanças' }
  }
};
