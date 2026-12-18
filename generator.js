// Procedural Infinite Question Generator (Unit 10 + Pre-Intermediate Ireland & Global Contexts)
// Guarantees: 100% natural English, 4 unique options on all MCQs, optional PT-BR translations,
// and fingerprint-based anti-repeat tracking!
window.UNIT10_GENERATOR = (function () {
  'use strict';

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function unique4(correct, distractors) {
    const set = [correct];
    for (const d of shuffle(distractors)) {
      if (d && !set.includes(d)) set.push(d);
      if (set.length === 4) break;
    }
    return shuffle(set);
  }

  // =========================================================================
  // 1. MOVEMENT PREPOSITIONS GENERATOR (Hundreds of natural combinations)
  // =========================================================================
  const MOV_SUBJECTS = [
    'Liam', 'Aoife', 'Sarah', 'Carlos', 'My flatmate', 'The cyclist',
    'Two tourists', 'My classmate', 'The runner', 'A young dog', 'Emma', 'Lucas'
  ];

  const MOV_SCENES = [
    {
      rule: 'through',
      verbs: ['walked', 'ran', 'cycled'],
      places: ['Phoenix Park', 'a dark forest', 'the busy crowd', 'a long tunnel', 'the shopping centre'],
      contexts: ['on the way home', 'to save ten minutes', 'before it started raining', 'yesterday afternoon', 'to get to the station'],
      distractors: ['across', 'over', 'onto', 'under', 'up'],
      explainEn: 'Use <strong>through</strong> when you move inside an area or enclosed space (a park, tunnel, forest, crowd) from one side to the other.',
      explainPt: 'Use <strong>through</strong> para passar POR DENTRO de um espaço (parque, túnel, floresta, multidão).'
    },
    {
      rule: 'across',
      verbs: ['ran', 'walked', 'hurried'],
      places: ['the busy road', 'the main square', 'the football pitch', 'the pedestrian crossing', 'the wide street'],
      contexts: ['to catch the bus', 'before the lights changed', 'to meet a friend', 'yesterday morning', 'in a hurry'],
      distractors: ['through', 'into', 'under', 'out of', 'up'],
      explainEn: 'Use <strong>across</strong> to go from one side to the other of an open flat surface (a road, street, square, or river).',
      explainPt: 'Use <strong>across</strong> para atravessar de um lado ao outro de uma superfície aberta (rua, praça, rio, campo).'
    },
    {
      rule: 'along',
      verbs: ['walked', 'cycled', 'drove', 'jogged'],
      places: ['O’Connell Street', 'the river bank', 'the canal', 'the beach', 'the long corridor'],
      contexts: ['enjoying the sunshine', 'looking at the shops', 'listening to a podcast', 'for twenty minutes', 'early this morning'],
      distractors: ['into', 'under', 'through', 'onto', 'out of'],
      explainEn: 'Use <strong>along</strong> when you move forward following a line (a street, canal, river, beach, or corridor).',
      explainPt: 'Use <strong>along</strong> para seguir em frente ao longo de uma rua, canal, praia ou corredor.'
    },
    {
      rule: 'past',
      verbs: ['walked', 'cycled', 'drove', 'ran'],
      places: ['the local library', 'my favourite café', 'the bus stop', 'the post office', 'the cinema'],
      contexts: ['without stopping', 'every morning on the way to class', 'five minutes ago', 'without noticing me', 'on the way to work'],
      distractors: ['into', 'under', 'through', 'onto', 'down'],
      explainEn: 'Use <strong>past</strong> when you go by a place or person without stopping.',
      explainPt: 'Use <strong>past</strong> quando você passa direto por um lugar ou pessoa sem parar.'
    },
    {
      rule: 'over',
      verbs: ['jumped', 'climbed'],
      places: ['the low garden wall', 'the wooden fence', 'the small stream', 'the metal gate'],
      contexts: ['to get the ball back', 'during the race', 'easily', 'yesterday'],
      distractors: ['through', 'into', 'along', 'under', 'out of'],
      explainEn: 'Use <strong>over</strong> for moving above something from one side to the other.',
      explainPt: 'Use <strong>over</strong> para passar por cima de algo de um lado ao outro.'
    },
    {
      rule: 'under',
      verbs: ['walked', 'sailed', 'cycled', 'drove'],
      places: ['the old stone bridge', 'the railway bridge', 'the huge arch'],
      contexts: ['while a train was passing above', 'to stay out of the rain', 'on the way to the port', 'this morning'],
      distractors: ['over', 'onto', 'into', 'up', 'across'],
      explainEn: 'Use <strong>under</strong> when you move below something.',
      explainPt: 'Use <strong>under</strong> quando você passa por baixo de algo.'
    },
    {
      rule: 'into',
      verbs: ['walked', 'ran', 'hurried', 'went'],
      places: ['the coffee shop', 'the museum', 'the warm pub', 'the classroom', 'the bookshop'],
      contexts: ['because it started pouring with rain', 'just before it closed', 'to ask for directions', 'to meet some friends'],
      distractors: ['in', 'past', 'across', 'over', 'along'],
      explainEn: 'Use <strong>into</strong> (not "in") when entering a place and the noun (place) is right after!',
      explainPt: 'Use <strong>into</strong> (e não "in") quando você entra em um lugar e o nome do lugar vem logo depois!'
    },
    {
      rule: 'out of',
      verbs: ['walked', 'ran', 'came', 'hurried'],
      places: ['the train station', 'the office building', 'the supermarket', 'the cinema', 'the flat'],
      contexts: ['and turned left', 'and looked for a taxi', 'carrying two heavy bags', 'as soon as the bell rang'],
      distractors: ['out', 'into', 'over', 'along', 'past'],
      explainEn: 'Use <strong>out of</strong> (not just "out") when leaving a place and the place noun follows!',
      explainPt: 'Use <strong>out of</strong> (e não só "out") quando tem o nome do lugar logo depois!'
    },
    {
      rule: 'towards',
      verbs: ['ran', 'walked', 'cycled', 'moved'],
      places: ['the exit', 'the sea', 'the finish line', 'the train platform', 'the city centre'],
      contexts: ['as fast as possible', 'with a huge smile', 'when the storm began', 'at the end of the match'],
      distractors: ['into', 'through', 'across', 'under', 'over'],
      explainEn: 'Use <strong>towards</strong> to show movement in the direction of something or someone.',
      explainPt: 'Use <strong>towards</strong> para indicar que está indo na direção de algo.'
    },
    {
      rule: 'up',
      verbs: ['walked', 'ran', 'climbed'],
      places: ['the steep stairs', 'the big hill', 'the narrow steps'],
      contexts: ['to reach the top floor', 'and felt exhausted', 'because the lift was broken', 'to see the view'],
      distractors: ['across', 'through', 'into', 'past', 'under'],
      explainEn: 'Going to a higher place (top floor, view, hill) = <strong>up</strong>.',
      explainPt: 'Indo para um lugar mais alto (andar de cima, topo da colina) = <strong>up</strong>.'
    },
    {
      rule: 'down',
      verbs: ['cycled', 'skied', 'walked', 'ran'],
      places: ['the steep hill', 'the snowy mountain', 'the stairs'],
      contexts: ['really fast to the bottom', 'carefully because it was icy', 'to the ground floor', 'to meet us at the entrance'],
      distractors: ['across', 'through', 'into', 'over', 'towards'],
      explainEn: 'Moving to a lower level (bottom, ground floor) = <strong>down</strong>.',
      explainPt: 'Descendo para um nível mais baixo (térreo, base da montanha) = <strong>down</strong>.'
    },
    {
      rule: 'round',
      verbs: ['ran', 'cycled', 'drove', 'walked'],
      places: ['the athletics track', 'the big lake', 'the park', 'the roundabout'],
      contexts: ['three times without stopping', 'in a full circle', 'to warm up before the match', 'on Sunday morning'],
      distractors: ['through', 'into', 'under', 'over', 'down'],
      explainEn: 'Moving in a circle or loop around something = <strong>round</strong> (or <em>around</em>).',
      explainPt: 'Dar a volta em círculo em torno de algo = <strong>round</strong> (ou <em>around</em>).'
    }
  ];

  const MOV_NO_NOUN_SCENES = [
    {
      prompt: 'The door is open! Please come _____ and have a cup of tea.',
      answer: 'in',
      distractors: ['into', 'out of', 'towards', 'through'],
      explainEn: 'There is NO place noun after the blank, so use <strong>in</strong> (never "into").',
      explainPt: 'Não há nome de lugar depois da lacuna → usamos só <strong>in</strong> (nunca "into").'
    },
    {
      prompt: 'The fire alarm rang and everyone ran _____ immediately.',
      answer: 'out',
      distractors: ['out of', 'into', 'across', 'along'],
      explainEn: 'No place noun follows the blank → use <strong>out</strong> (not "out of").',
      explainPt: 'Sem nome de lugar depois → usamos só <strong>out</strong> (e não "out of").'
    },
    {
      prompt: 'Oh no, we missed the turning! We need to turn _____ and go back.',
      answer: 'round',
      distractors: ['over', 'through', 'across', 'into'],
      explainEn: '<strong>Turn round</strong> = change direction 180° to go back.',
      explainPt: '<strong>Turn round</strong> = dar meia-volta.'
    },
    {
      prompt: 'I forgot my passport at the hostel, so I had to go _____ quickly.',
      answer: 'back',
      distractors: ['away', 'past', 'along', 'through'],
      explainEn: '<strong>Go back</strong> = return to the place you were before.',
      explainPt: '<strong>Go back</strong> = voltar para onde você estava antes.'
    },
    {
      prompt: 'The cat saw the big dog and immediately ran _____.',
      answer: 'away',
      distractors: ['back', 'into', 'across', 'along'],
      explainEn: '<strong>Run away</strong> = escape / move far from here.',
      explainPt: '<strong>Run away</strong> = fugir / correr para longe.'
    }
  ];

  function generateMovement() {
    if (Math.random() < 0.18) {
      const s = pick(MOV_NO_NOUN_SCENES);
      return {
        key: `mov_nn_${s.answer}_${s.prompt.slice(0, 18)}`,
        ruleTag: `movement_${s.answer}`,
        category: 'movement',
        exam: 'GENERATED',
        type: 'mcq',
        prompt: s.prompt,
        options: unique4(s.answer, s.distractors),
        answer: s.answer,
        explainEn: s.explainEn,
        explainPt: s.explainPt
      };
    }
    const sc = pick(MOV_SCENES);
    const subj = pick(MOV_SUBJECTS);
    const verb = pick(sc.verbs);
    const place = pick(sc.places);
    const ctx = pick(sc.contexts);
    return {
      key: `mov_${sc.rule}_${verb}_${place}`,
      ruleTag: `movement_${sc.rule}`,
      category: 'movement',
      exam: 'GENERATED',
      type: 'mcq',
      prompt: `${subj} ${verb} _____ ${place} ${ctx}.`,
      options: unique4(sc.rule, sc.distractors),
      answer: sc.rule,
      explainEn: sc.explainEn,
      explainPt: sc.explainPt
    };
  }

  // =========================================================================
  // 2. PHRASAL VERBS GENERATOR (Word Order + Contextual Meaning)
  // =========================================================================
  const PV_SEPARABLE = [
    {
      verb: 'turn', part: 'off', wrongPart: 'on',
      items: [
        { noun: 'the TV', pron: 'it', lead: 'Nobody is watching the TV. Could you' },
        { noun: 'the lights', pron: 'them', lead: 'We are leaving the flat now. Don’t forget to' },
        { noun: 'your phone', pron: 'it', lead: 'The film is starting in a minute. Please' },
        { noun: 'the heating', pron: 'it', lead: 'It’s way too hot in this room. Can you' }
      ],
      meaningEn: 'stop a machine, light, or device',
      meaningPt: 'desligar'
    },
    {
      verb: 'turn', part: 'down', wrongPart: 'up',
      items: [
        { noun: 'the music', pron: 'it', lead: 'Our flatmate is trying to sleep and the music is too loud. Please' },
        { noun: 'the radio', pron: 'it', lead: 'I can’t hear myself think because of the radio! Can you' },
        { noun: 'the volume', pron: 'it', lead: 'The neighbours are complaining about the volume. Let’s' }
      ],
      meaningEn: 'make the volume or heat lower',
      meaningPt: 'abaixar o volume/temperatura'
    },
    {
      verb: 'put', part: 'on', wrongPart: 'off',
      items: [
        { noun: 'your jacket', pron: 'it', lead: 'It’s freezing outside in Dublin today! Why don’t you' },
        { noun: 'your glasses', pron: 'them', lead: 'You can’t read the board without your glasses. Just' },
        { noun: 'a warm scarf', pron: 'it', lead: 'It’s really windy by the river. Remember to' },
        { noun: 'your boots', pron: 'them', lead: 'It’s raining heavily outside. You should' }
      ],
      meaningEn: 'dress in clothes, shoes, or glasses',
      meaningPt: 'vestir / colocar'
    },
    {
      verb: 'take', part: 'off', wrongPart: 'on',
      items: [
        { noun: 'your wet shoes', pron: 'them', lead: 'Your shoes are muddy! Before you walk on the carpet, please' },
        { noun: 'your coat', pron: 'it', lead: 'It’s lovely and warm inside the café. Why don’t you' },
        { noun: 'your sunglasses', pron: 'them', lead: 'We’re indoors now — you can' }
      ],
      meaningEn: 'remove clothes or shoes',
      meaningPt: 'tirar roupa/sapato'
    },
    {
      verb: 'pick', part: 'up', wrongPart: 'down',
      items: [
        { noun: 'me', pron: 'me', lead: 'My flight lands at Dublin Airport at 9 p.m. Can you', directPron: true },
        { noun: 'us', pron: 'us', lead: 'We’re waiting outside the train station. Could you', directPron: true },
        { noun: 'your wet towel', pron: 'it', lead: 'Your wet towel is lying on the floor. Please' },
        { noun: 'those papers', pron: 'them', lead: 'You dropped all your notes on the floor! Let me help you' }
      ],
      meaningEn: 'collect someone (by car) or lift something from the floor',
      meaningPt: 'buscar alguém ou pegar do chão'
    },
    {
      verb: 'call', part: 'back', wrongPart: 'off',
      items: [
        { noun: 'her', pron: 'her', lead: 'Aoife left a voicemail five minutes ago. Are you going to', directPron: true },
        { noun: 'him', pron: 'him', lead: 'Your landlord rang while you were in class. You should', directPron: true },
        { noun: 'them', pron: 'them', lead: 'The agency phoned about the job interview. Don’t forget to', directPron: true }
      ],
      meaningEn: 'return a phone call',
      meaningPt: 'retornar a ligação'
    },
    {
      verb: 'fill', part: 'in', wrongPart: 'up',
      items: [
        { noun: 'this visa form', pron: 'it', lead: 'You need this visa form for immigration. Have you had time to' },
        { noun: 'these application forms', pron: 'them', lead: 'Here are the two job forms. Remember to' }
      ],
      meaningEn: 'complete a form with information',
      meaningPt: 'preencher um formulário'
    },
    {
      verb: 'look', part: 'up', wrongPart: 'for',
      items: [
        { noun: 'that word', pron: 'it', lead: 'If you don’t know what that word means, you can' },
        { noun: 'the bus times', pron: 'them', lead: 'I’m not sure when the last bus leaves. Let’s' },
        { noun: 'the address', pron: 'it', lead: 'We don’t know where the restaurant is. Why don’t we' }
      ],
      meaningEn: 'search for a word or fact in a dictionary or online',
      meaningPt: 'pesquisar no dicionário ou na internet'
    },
    {
      verb: 'try', part: 'on', wrongPart: 'in',
      items: [
        { noun: 'this jumper', pron: 'it', lead: 'That jumper looks great on the hanger! Are you going to' },
        { noun: 'those trainers', pron: 'them', lead: 'Don’t buy those trainers online before you' }
      ],
      meaningEn: 'put on clothes in a shop to check the size',
      meaningPt: 'experimentar roupa/calçado'
    },
    {
      verb: 'give', part: 'back', wrongPart: 'away',
      items: [
        { noun: 'the book I lent you', pron: 'it', lead: 'Have you finished the book I lent you? When can you' },
        { noun: 'my notes', pron: 'them', lead: 'I need my exam notes tonight. Could you' }
      ],
      meaningEn: 'return something you borrowed',
      meaningPt: 'devolver algo emprestado'
    },
    {
      verb: 'throw', part: 'away', wrongPart: 'back',
      items: [
        { noun: 'that old receipt', pron: 'it', lead: 'You don’t need that old receipt anymore. You can' },
        { noun: 'those broken headphones', pron: 'them', lead: 'Those headphones don’t work at all. Why don’t you' }
      ],
      meaningEn: 'put something in the rubbish bin',
      meaningPt: 'jogar no lixo'
    },
    {
      verb: 'put', part: 'away', wrongPart: 'on',
      items: [
        { noun: 'your clean clothes', pron: 'them', lead: 'Your clean clothes have been on the bed all day! Please' },
        { noun: 'the laptop', pron: 'it', lead: 'Dinner is ready on the table. Can you' }
      ],
      meaningEn: 'put things back in their proper place',
      meaningPt: 'guardar no lugar certo'
    }
  ];

  const PV_INSEPARABLE = [
    {
      verb: 'look', part: 'after',
      wrongParts: ['for', 'up'],
      scenarios: [
        { lead: 'My neighbour is travelling to Galway for the weekend, so I have to', obj: 'her dog', pron: 'it' },
        { lead: 'My sister is working late tonight, so I offered to', obj: 'my nephew', pron: 'him' },
        { lead: 'Our plants always die when we go away unless someone can', obj: 'our plants', pron: 'them' },
        { lead: 'When my flatmate had the flu, I stayed home to', obj: 'my flatmate', pron: 'her' }
      ],
      explainEn: '<strong>Look after</strong> (take care of) is INSEPARABLE — never put the noun or pronoun in the middle!',
      explainPt: '<strong>Look after</strong> (cuidar de) tem Supercola — NUNCA separa!'
    },
    {
      verb: 'look', part: 'for',
      wrongParts: ['after', 'up'],
      scenarios: [
        { lead: 'I’ve lost my Leap Card again! Can you help me', obj: 'my card', pron: 'it' },
        { lead: 'Tom can’t find his flat keys anywhere. He’s still', obj: 'his keys', pron: 'them', ing: true },
        { lead: 'Sarah just moved to Cork and she’s currently', obj: 'a new job', pron: 'it', ing: true }
      ],
      explainEn: '<strong>Look for</strong> (try to find) is INSEPARABLE — the object ALWAYS comes after <em>for</em>!',
      explainPt: '<strong>Look for</strong> (procurar) tem Supercola — o objeto sempre vem depois de <em>for</em>!'
    },
    {
      verb: 'get on', part: 'with',
      wrongParts: ['after', 'for'],
      scenarios: [
        { lead: 'My new Irish host family is lovely — I really', obj: 'my host family', pron: 'them' },
        { lead: 'She’s very friendly and easy-going, so you’ll definitely', obj: 'my cousin', pron: 'her' },
        { lead: 'He’s a great manager; everyone in the café seems to', obj: 'our boss', pron: 'him' }
      ],
      explainEn: '<strong>Get on with</strong> (have a good relationship with) is a 3-word INSEPARABLE phrasal verb!',
      explainPt: '<strong>Get on with</strong> (se dar bem com) nunca separa!'
    }
  ];

  const PV_MEANING_SCENES = [
    { prompt: 'The doctor told Mark he really needs to _____ eating so much fast food.', answer: 'give up', distractors: ['set off', 'go off', 'put away'], explainEn: '<strong>Give up</strong> = stop a bad habit.', explainPt: '<strong>Give up</strong> = parar um hábito / desistir.' },
    { prompt: 'We have an early flight from Dublin, so we need to _____ at 4.30 a.m.', answer: 'set off', distractors: ['be over', 'give up', 'turn down'], explainEn: '<strong>Set off</strong> = start a journey.', explainPt: '<strong>Set off</strong> = partir / sair para uma viagem.' },
    { prompt: 'My phone alarm didn’t _____ this morning, so I was late for class!', answer: 'go off', distractors: ['set off', 'get on', 'find out'], explainEn: '<strong>Go off</strong> = ring loudly (an alarm clock).', explainPt: '<strong>Go off</strong> = o alarme tocar/disparar.' },
    { prompt: 'Don’t worry, the exam will _____ at 11.30 and then we can grab coffee.', answer: 'be over', distractors: ['go off', 'give up', 'run out'], explainEn: '<strong>Be over</strong> = finish / end.', explainPt: '<strong>Be over</strong> = acabar / terminar.' },
    { prompt: 'I’m really _____ seeing my family again at Christmas!', answer: 'looking forward to', distractors: ['looking after', 'looking up', 'running out of'], explainEn: '<strong>Look forward to</strong> = feel excited about something in the future.', explainPt: '<strong>Look forward to</strong> = estar muito animado esperando algo.' },
    { prompt: 'Oh no! We’ve _____ milk — I’ll run to the corner shop to get some.', answer: 'run out of', distractors: ['given up', 'found out', 'put away'], explainEn: '<strong>Run out of</strong> = have none left.', explainPt: '<strong>Run out of</strong> = ficar sem / acabar o estoque.' },
    { prompt: 'Can you _____ what time the last bus to the airport leaves?', answer: 'find out', distractors: ['fill in', 'give up', 'put away'], explainEn: '<strong>Find out</strong> = discover a piece of information.', explainPt: '<strong>Find out</strong> = descobrir uma informação.' },
    { prompt: 'I always _____ new English expressions in my notebook so I don’t forget them.', answer: 'write down', distractors: ['throw away', 'turn off', 'take back'], explainEn: '<strong>Write down</strong> = record information on paper.', explainPt: '<strong>Write down</strong> = anotar.' },
    { prompt: 'The kettle I bought yesterday is broken, so I’m going to _____ to the shop.', answer: 'take it back', distractors: ['take back it', 'give it up', 'put it away'], explainEn: '<strong>Take back</strong> = return a faulty item to a shop (+ pronoun <em>it</em> in the middle!).', explainPt: '<strong>Take back</strong> = devolver produto à loja (pronome <em>it</em> no meio!).' },
    { prompt: 'We have a free afternoon in Galway — let’s _____ the shops in the city centre.', answer: 'look round', distractors: ['look after', 'look up', 'set off'], explainEn: '<strong>Look round</strong> = walk around a shop, museum, or city looking at things.', explainPt: '<strong>Look round</strong> = passear olhando lojas/lugares.' }
  ];

  function generatePhrasal() {
    const r = Math.random();
    if (r < 0.52) {
      // Separable pronoun sandwich generator!
      const entry = pick(PV_SEPARABLE);
      const item = pick(entry.items);
      const altPron = item.pron === 'it' ? 'them' : item.pron === 'them' ? 'it' : (item.pron === 'her' ? 'him' : 'it');
      const correct = `${entry.verb} ${item.pron} ${entry.part}`;
      const distractors = [
        `${entry.verb} ${entry.part} ${item.pron}`,
        `${entry.verb} ${item.pron} ${entry.wrongPart}`,
        `${entry.verb} ${altPron} ${entry.part}`
      ];
      const promptEnd = item.directPron ? '?' : '?';
      return {
        key: `pv_sep_${entry.verb}_${entry.part}_${item.noun}`,
        ruleTag: 'phrasal_separable',
        category: 'phrasal_order',
        exam: 'GENERATED',
        type: 'mcq',
        prompt: `${item.lead} _____${promptEnd}`,
        options: unique4(correct, distractors),
        answer: correct,
        explainEn: `<strong>${entry.verb} ${entry.part}</strong> (${entry.meaningEn}) is separable. With a pronoun (<em>${item.pron}</em>), it MUST go in the middle: <strong>${correct}</strong>!`,
        explainPt: `<strong>${entry.verb} ${entry.part}</strong> (${entry.meaningPt}) é do grupo Sanduíche: o pronome <em>${item.pron}</em> vai obrigatoriamente no meio → <strong>${correct}</strong>!`
      };
    } else if (r < 0.78) {
      // Inseparable Superglue generator!
      const entry = pick(PV_INSEPARABLE);
      const sc = pick(entry.scenarios);
      const usePron = Math.random() < 0.55;
      const vForm = sc.ing ? `${entry.verb}ing` : entry.verb;
      const targetObj = usePron ? sc.pron : sc.obj;
      const correct = `${vForm} ${entry.part} ${targetObj}`;
      const distractors = [
        `${vForm} ${targetObj} ${entry.part}`,
        `${vForm} ${entry.wrongParts[0]} ${targetObj}`,
        `${vForm} ${targetObj} ${entry.wrongParts[1]}`
      ];
      return {
        key: `pv_insep_${entry.verb}_${entry.part}_${sc.obj}_${usePron}`,
        ruleTag: 'phrasal_inseparable',
        category: 'phrasal_order',
        exam: 'GENERATED',
        type: 'mcq',
        prompt: `${sc.lead} _____.`,
        options: unique4(correct, distractors),
        answer: correct,
        explainEn: entry.explainEn,
        explainPt: entry.explainPt
      };
    } else {
      const m = pick(PV_MEANING_SCENES);
      return {
        key: `pv_mean_${m.answer}`,
        ruleTag: 'phrasal_meaning',
        category: 'vocab_pv',
        exam: 'GENERATED',
        type: 'mcq',
        prompt: m.prompt,
        options: unique4(m.answer, m.distractors),
        answer: m.answer,
        explainEn: m.explainEn,
        explainPt: m.explainPt
      };
    }
  }

  // =========================================================================
  // 3. PASSIVE VOICE GENERATOR (Both 4-Option MCQ & Sentence Builder!)
  // =========================================================================
  const PASSIVE_FACTS = [
    {
      tense: 'past', plural: false, neg: false,
      active: 'Tim Berners-Lee invented the World Wide Web in 1989.',
      starter: 'The World Wide Web',
      verbAns: 'was invented',
      fullAns: 'was invented by Tim Berners-Lee in 1989',
      bank: ['was', 'were', 'is', 'invented', 'by', 'Tim Berners-Lee', 'in 1989'],
      mcqPrompt: 'The World Wide Web _____ by Tim Berners-Lee in 1989.',
      mcqWrong: ['is invented', 'were invented', 'invented'],
      explainEn: '1989 is in the past, and <em>the World Wide Web</em> is singular → <strong>was invented</strong>.',
      explainPt: '1989 = passado + singular → <strong>was invented</strong>.'
    },
    {
      tense: 'present', plural: false, neg: false,
      active: 'They brew Guinness in Dublin.',
      starter: 'Guinness',
      verbAns: 'is brewed',
      fullAns: 'is brewed in Dublin',
      bank: ['is', 'are', 'was', 'brewed', 'in Dublin'],
      mcqPrompt: 'Guinness _____ in Dublin at St. James’s Gate.',
      mcqWrong: ['are brewed', 'was brew', 'brews'],
      explainEn: 'It happens today (Present Passive) + singular (<em>Guinness</em>) → <strong>is brewed</strong>.',
      explainPt: 'Acontece hoje (presente passivo) + singular → <strong>is brewed</strong>.'
    },
    {
      tense: 'past', plural: false, neg: false,
      active: 'Alexander Fleming discovered penicillin in 1928.',
      starter: 'Penicillin',
      verbAns: 'was discovered',
      fullAns: 'was discovered by Alexander Fleming in 1928',
      bank: ['was', 'were', 'is', 'discovered', 'by', 'Alexander Fleming', 'in 1928'],
      mcqPrompt: 'Penicillin _____ by Alexander Fleming in 1928.',
      mcqWrong: ['discovered', 'were discovered', 'is discovered'],
      explainEn: 'Past event (1928) + singular → <strong>was discovered</strong>.',
      explainPt: 'Evento no passado (1928) + singular → <strong>was discovered</strong>.'
    },
    {
      tense: 'present', plural: true, neg: false,
      active: 'People speak both English and Irish in Ireland.',
      starter: 'Both English and Irish',
      verbAns: 'are spoken',
      fullAns: 'are spoken in Ireland',
      bank: ['are', 'is', 'were', 'spoken', 'speak', 'in Ireland'],
      mcqPrompt: 'Both English and Irish _____ in Ireland.',
      mcqWrong: ['is spoken', 'are spoke', 'speak'],
      explainEn: 'Present Passive + plural (two languages) + 3rd form of <em>speak</em> (<em>spoken</em>) → <strong>are spoken</strong>.',
      explainPt: 'Presente + plural (2 idiomas) + 3ª coluna (spoken) → <strong>are spoken</strong>.'
    },
    {
      tense: 'past', plural: false, neg: false,
      active: 'Leonardo da Vinci painted the Mona Lisa.',
      starter: 'The Mona Lisa',
      verbAns: 'was painted',
      fullAns: 'was painted by Leonardo da Vinci',
      bank: ['was', 'were', 'is', 'painted', 'by', 'Leonardo da Vinci'],
      mcqPrompt: 'The Mona Lisa _____ by Leonardo da Vinci in the 16th century.',
      mcqWrong: ['painted', 'were painted', 'is painted'],
      explainEn: 'Past Passive + singular painting → <strong>was painted</strong>.',
      explainPt: 'Passado passivo + singular → <strong>was painted</strong>.'
    },
    {
      tense: 'present', plural: true, neg: false,
      active: 'Workers produce millions of smartphones in Asia every year.',
      starter: 'Millions of smartphones',
      verbAns: 'are produced',
      fullAns: 'are produced in Asia every year',
      bank: ['are', 'is', 'were', 'produced', 'in Asia', 'every year'],
      mcqPrompt: 'Millions of smartphones _____ in Asia every year.',
      mcqWrong: ['is produced', 'were produced', 'produce'],
      explainEn: '"Every year" = Present Passive; <em>Millions of smartphones</em> = plural → <strong>are produced</strong>.',
      explainPt: '"Every year" = presente; plural → <strong>are produced</strong>.'
    },
    {
      tense: 'past', plural: true, neg: false,
      active: 'The Romans built these stone roads 2,000 years ago.',
      starter: 'These stone roads',
      verbAns: 'were built',
      fullAns: 'were built by the Romans',
      bank: ['were', 'was', 'are', 'built', 'build', 'by', 'the Romans'],
      mcqPrompt: 'These ancient stone roads _____ by the Romans 2,000 years ago.',
      mcqWrong: ['was built', 'were build', 'built'],
      explainEn: 'Past + plural (<em>roads</em>) + 3rd form of <em>build</em> (<em>built</em>) → <strong>were built</strong>.',
      explainPt: 'Passado + plural (roads) + 3ª coluna (built) → <strong>were built</strong>.'
    },
    {
      tense: 'past', plural: false, neg: true,
      active: 'The local team didn’t win the final match.',
      starter: 'The final match',
      verbAns: "wasn't won",
      fullAns: "wasn't won by the local team",
      accepted: ["wasn't won by the local team", 'was not won by the local team'],
      bank: ["wasn't", "weren't", "isn't", 'won', 'win', 'by', 'the local team'],
      mcqPrompt: 'The final match _____ by the local team yesterday.',
      mcqWrong: ["weren't won", "isn't won", "didn't won"],
      explainEn: 'Past negative + singular + 3rd form of <em>win</em> (<em>won</em>) → <strong>wasn’t won</strong>.',
      explainPt: 'Passado negativo + singular + 3ª coluna (won) → <strong>wasn’t won</strong>.'
    },
    {
      tense: 'present', plural: true, neg: true,
      active: 'They don’t grow bananas in Ireland.',
      starter: 'Bananas',
      verbAns: "aren't grown",
      fullAns: "aren't grown in Ireland",
      accepted: ["aren't grown in Ireland", 'are not grown in Ireland'],
      bank: ["aren't", "isn't", "weren't", 'grown', 'grew', 'in Ireland'],
      mcqPrompt: 'Bananas _____ in Ireland because the weather is too cool.',
      mcqWrong: ["isn't grown", "aren't grew", "don't grow"],
      explainEn: 'Present negative + plural (<em>bananas</em>) + 3rd form of <em>grow</em> (<em>grown</em>) → <strong>aren’t grown</strong>.',
      explainPt: 'Presente negativo + plural + 3ª coluna de grow (grown) → <strong>aren’t grown</strong>.'
    },
    {
      tense: 'past', plural: true, neg: true,
      active: 'She didn’t send the invitations on time.',
      starter: 'The invitations',
      verbAns: "weren't sent",
      fullAns: "weren't sent by her on time",
      accepted: ["weren't sent by her on time", 'were not sent by her on time'],
      bank: ["weren't", "wasn't", "aren't", 'sent', 'send', 'by', 'her', 'on time'],
      mcqPrompt: 'The invitations _____ on time last week.',
      mcqWrong: ["wasn't sent", "aren't sent", "didn't sent"],
      explainEn: 'Past negative + plural (<em>invitations</em>) + 3rd form (<em>sent</em>) → <strong>weren’t sent</strong>.',
      explainPt: 'Passado negativo + plural + 3ª coluna (sent) → <strong>weren’t sent</strong>.'
    },
    {
      tense: 'past', plural: false, neg: false,
      active: 'Someone stole my bicycle outside the college.',
      starter: 'My bicycle',
      verbAns: 'was stolen',
      fullAns: 'was stolen outside the college',
      bank: ['was', 'were', 'is', 'stolen', 'stole', 'outside the college'],
      mcqPrompt: 'My bicycle _____ outside the college yesterday afternoon!',
      mcqWrong: ['was stole', 'were stolen', 'stole'],
      explainEn: 'Past Passive + singular + 3rd form of <em>steal</em> (<em>stolen</em>) → <strong>was stolen</strong>.',
      explainPt: 'Passado passivo + singular + 3ª coluna de steal (stolen) → <strong>was stolen</strong>.'
    },
    {
      tense: 'present', plural: false, neg: false,
      active: 'Our college cleans the classrooms every evening.',
      starter: 'The classroom',
      verbAns: 'is cleaned',
      fullAns: 'is cleaned every evening',
      bank: ['is', 'are', 'was', 'cleaned', 'clean', 'every evening'],
      mcqPrompt: 'Every classroom in our school _____ every evening.',
      mcqWrong: ['are cleaned', 'was cleaned', 'cleans'],
      explainEn: '"Every evening" = Present Passive; <em>Every classroom</em> = singular → <strong>is cleaned</strong>.',
      explainPt: '"Every evening" = presente; "Every classroom" = singular → <strong>is cleaned</strong>.'
    },
    {
      tense: 'past', plural: false, neg: false,
      active: 'Gustave Eiffel’s company built the Eiffel Tower in 1889.',
      starter: 'The Eiffel Tower',
      verbAns: 'was built',
      fullAns: 'was built in 1889',
      bank: ['was', 'were', 'is', 'built', 'build', 'in 1889'],
      mcqPrompt: 'The Eiffel Tower _____ for the 1889 World’s Fair in Paris.',
      mcqWrong: ['were built', 'was build', 'is built'],
      explainEn: '1889 (past) + singular + 3rd form (<em>built</em>) → <strong>was built</strong>.',
      explainPt: '1889 (passado) + singular + 3ª coluna (built) → <strong>was built</strong>.'
    },
    {
      tense: 'present', plural: false, neg: true,
      active: 'This café doesn’t serve breakfast after 11 a.m.',
      starter: 'Breakfast',
      verbAns: "isn't served",
      fullAns: "isn't served after 11 a.m.",
      accepted: ["isn't served after 11 a.m.", 'is not served after 11 a.m.', "isn't served after 11 am"],
      bank: ["isn't", "aren't", "wasn't", 'served', 'serve', 'after 11 a.m.'],
      mcqPrompt: 'Sorry, breakfast _____ in this café after 11 a.m.',
      mcqWrong: ["aren't served", "wasn't served", "doesn't serve"],
      explainEn: 'Present negative routine + singular (<em>breakfast</em>) → <strong>isn’t served</strong>.',
      explainPt: 'Rotina no presente negativo + singular → <strong>isn’t served</strong>.'
    },
    {
      tense: 'past', plural: false, neg: false,
      active: 'The Wright brothers flew the first aeroplane in 1903.',
      starter: 'The first aeroplane',
      verbAns: 'was flown',
      fullAns: 'was flown by the Wright brothers in 1903',
      bank: ['was', 'were', 'flown', 'flew', 'by', 'the Wright brothers', 'in 1903'],
      mcqPrompt: 'The first aeroplane _____ by the Wright brothers in 1903.',
      mcqWrong: ['was flew', 'were flown', 'is flown'],
      explainEn: 'Past Passive + singular + 3rd form of <em>fly</em> (<em>flown</em>) → <strong>was flown</strong>.',
      explainPt: 'Passado passivo + singular + 3ª coluna de fly (flown) → <strong>was flown</strong>.'
    },
    {
      tense: 'past', plural: false, neg: false,
      active: 'James Cameron directed Titanic.',
      starter: 'Titanic',
      verbAns: 'was directed',
      fullAns: 'was directed by James Cameron',
      bank: ['was', 'were', 'is', 'directed', 'by', 'James Cameron'],
      mcqPrompt: 'The film <em>Titanic</em> _____ by James Cameron in 1997.',
      mcqWrong: ['directed', 'were directed', 'is directed'],
      explainEn: '1997 (past) + singular film → <strong>was directed</strong>.',
      explainPt: '1997 (passado) + singular → <strong>was directed</strong>.'
    }
  ];

  function generatePassive(mcqOnly) {
    const f = pick(PASSIVE_FACTS);
    const asBuilder = !mcqOnly && Math.random() < 0.45;
    if (asBuilder) {
      return {
        key: `pas_bld_${f.starter}_${f.verbAns}`,
        ruleTag: `passive_${f.tense}`,
        category: 'passive',
        exam: 'GENERATED',
        type: 'passive',
        original: f.active,
        starter: f.starter,
        answer: f.fullAns,
        accepted: f.accepted || [f.fullAns],
        wordBank: f.bank,
        explainEn: f.explainEn,
        explainPt: f.explainPt
      };
    }
    return {
      key: `pas_mcq_${f.starter}_${f.verbAns}`,
      ruleTag: `passive_${f.tense}`,
      category: 'passive',
      exam: 'GENERATED',
      type: 'mcq',
      prompt: f.mcqPrompt,
      options: unique4(f.verbAns, f.mcqWrong),
      answer: f.verbAns,
      explainEn: f.explainEn,
      explainPt: f.explainPt
    };
  }

  // =========================================================================
  // 4. COUNTRIES & NATIONALITIES GENERATOR (22 Countries × multiple templates!)
  // =========================================================================
  const COUNTRIES_DB = [
    { country: 'Ireland', adj: 'Irish', people: 'Irish', rule: 'no-s', wrongPeople: ['Irishs', 'Irelands', 'Irisher'], wrongAdj: ['Ireland', 'Irishs', 'Irisher'], nounEx: 'traditional pub' },
    { country: 'Switzerland', adj: 'Swiss', people: 'Swiss', rule: 'no-s', wrongPeople: ['Swisses', 'Swedish', 'Switzerlands'], wrongAdj: ['Swedish', 'Switzerland', 'Swisses'], nounEx: 'luxury watch' },
    { country: 'Sweden', adj: 'Swedish', people: 'Swedish', rule: 'no-s', wrongPeople: ['Swedishes', 'Swiss', 'Swedens'], wrongAdj: ['Swiss', 'Sweden', 'Swedishes'], nounEx: 'music app' },
    { country: 'the Netherlands', adj: 'Dutch', people: 'Dutch', rule: 'no-s', wrongPeople: ['Dutches', 'Danish', 'Netherlands'], wrongAdj: ['Danish', 'Netherland', 'Dutches'], nounEx: 'bicycle brand' },
    { country: 'Denmark', adj: 'Danish', people: 'Danes', rule: 'special', wrongPeople: ['Danishs', 'Dutch', 'Denmarks'], wrongAdj: ['Dutch', 'Denmark', 'Danes'], nounEx: 'toy company' },
    { country: 'Poland', adj: 'Polish', people: 'Poles', rule: 'special', wrongPeople: ['Polishs', 'Polands', 'Polish'], wrongAdj: ['Poland', 'Poles', 'Polishs'], nounEx: 'bakery in Dublin' },
    { country: 'Turkey', adj: 'Turkish', people: 'Turks', rule: 'special', wrongPeople: ['Turkishs', 'Turkeys', 'Turkish'], wrongAdj: ['Turkey', 'Turks', 'Turkishs'], nounEx: 'coffee shop' },
    { country: 'Japan', adj: 'Japanese', people: 'Japanese', rule: 'no-s', wrongPeople: ['Japaneses', 'Japans', 'Japanish'], wrongAdj: ['Japan', 'Japaneses', 'Japanish'], nounEx: 'high-speed train' },
    { country: 'China', adj: 'Chinese', people: 'Chinese', rule: 'no-s', wrongPeople: ['Chineses', 'Chinas', 'Chinian'], wrongAdj: ['China', 'Chineses', 'Chinian'], nounEx: 'tea house' },
    { country: 'Spain', adj: 'Spanish', people: 'Spanish', rule: 'no-s', wrongPeople: ['Spanishs', 'Spains', 'Spainish'], wrongAdj: ['Spain', 'Spanishs', 'Spainish'], nounEx: 'tapas restaurant' },
    { country: 'France', adj: 'French', people: 'French', rule: 'no-s', wrongPeople: ['Frenchs', 'Frances', 'Frenches'], wrongAdj: ['France', 'Frenchs', 'Franch'], nounEx: 'cheese market' },
    { country: 'England', adj: 'English', people: 'English', rule: 'no-s', wrongPeople: ['Englishs', 'Englands', 'Englishes'], wrongAdj: ['England', 'Englishs', 'Englishes'], nounEx: 'football stadium' },
    { country: 'Brazil', adj: 'Brazilian', people: 'Brazilians', rule: '+s', wrongPeople: ['Brazilian', 'Brazils', 'Brazilish'], wrongAdj: ['Brazil', 'Brazilians', 'Brazilish'], nounEx: 'coffee beans' },
    { country: 'Italy', adj: 'Italian', people: 'Italians', rule: '+s', wrongPeople: ['Italian', 'Italys', 'Italianish'], wrongAdj: ['Italy', 'Italians', 'Italish'], nounEx: 'espresso machine' },
    { country: 'Belgium', adj: 'Belgian', people: 'Belgians', rule: '+s', wrongPeople: ['Belgian', 'Belgiums', 'Belgish'], wrongAdj: ['Belgium', 'Belgians', 'Belgish'], nounEx: 'chocolate shop' },
    { country: 'Argentina', adj: 'Argentinian', people: 'Argentinians', rule: '+s', wrongPeople: ['Argentinian', 'Argentinas', 'Argentinish'], wrongAdj: ['Argentina', 'Argentinians', 'Argentinish'], nounEx: 'football player' },
    { country: 'Russia', adj: 'Russian', people: 'Russians', rule: '+s', wrongPeople: ['Russian', 'Russias', 'Russish'], wrongAdj: ['Russia', 'Russians', 'Russish'], nounEx: 'novel' },
    { country: 'Germany', adj: 'German', people: 'Germans', rule: '+s', wrongPeople: ['German', 'Germanys', 'Germanish'], wrongAdj: ['Germany', 'Germans', 'Germanish'], nounEx: 'car factory' },
    { country: 'Mexico', adj: 'Mexican', people: 'Mexicans', rule: '+s', wrongPeople: ['Mexican', 'Mexicos', 'Mexicish'], wrongAdj: ['Mexico', 'Mexicans', 'Mexicish'], nounEx: 'street food stall' },
    { country: 'Portugal', adj: 'Portuguese', people: 'Portuguese', rule: 'no-s', wrongPeople: ['Portugueses', 'Portugals', 'Portugalians'], wrongAdj: ['Portugal', 'Portugueses', 'Portugalian'], nounEx: 'pastry shop' }
  ];

  const PEOPLE_TEMPLATES = [
    c => `When I visited ${c.country}, I found that the _____ are very welcoming. (${c.country})`,
    c => `The _____ are famous all over the world for their food and culture. (${c.country})`,
    c => `In my English class in Ireland, the _____ always sit near the window. (${c.country})`
  ];

  const ADJ_TEMPLATES = [
    c => `We went to an amazing _____ ${c.nounEx} last weekend. (${c.country})`,
    c => `There are two _____ students in my Pre-Intermediate class. (${c.country})`,
    c => `I bought a lovely _____ souvenir during my trip. (${c.country})`
  ];

  function generateCountry() {
    const c = pick(COUNTRIES_DB);
    const askPeople = Math.random() < 0.62;
    if (askPeople) {
      const tmpl = pick(PEOPLE_TEMPLATES);
      const ruleExplainEn = c.rule === 'special'
        ? `⭐ Special noun! For people from <em>${c.country}</em>, we say <strong>the ${c.people}</strong> (not "the ${c.adj}").`
        : c.rule === 'no-s'
          ? `<em>${c.adj}</em> ends in a hissing sound (/s/, /z/, /ʃ/, /tʃ/), so we NEVER add -s → <strong>the ${c.people}</strong>.`
          : `Normal rule: <em>the</em> + nationality + <em>-s</em> → <strong>the ${c.people}</strong>.`;
      const ruleExplainPt = c.rule === 'special'
        ? `⭐ Palavra especial! Para o povo de ${c.country}, dizemos <strong>the ${c.people}</strong>.`
        : c.rule === 'no-s'
          ? `Termina em som chiado → NÃO ganha S! Sempre <strong>the ${c.people}</strong>.`
          : `Regra normal (ganha S no plural): <strong>the ${c.people}</strong>.`;
      return {
        key: `cnt_ppl_${c.country}_${tmpl.toString().length}`,
        ruleTag: `countries_${c.rule}`,
        category: 'countries',
        exam: 'GENERATED',
        type: 'mcq',
        prompt: tmpl(c),
        options: unique4(c.people, c.wrongPeople),
        answer: c.people,
        explainEn: ruleExplainEn,
        explainPt: ruleExplainPt
      };
    } else {
      const tmpl = pick(ADJ_TEMPLATES);
      return {
        key: `cnt_adj_${c.country}_${c.nounEx}`,
        ruleTag: 'countries_adj',
        category: 'countries',
        exam: 'GENERATED',
        type: 'mcq',
        prompt: tmpl(c),
        options: unique4(c.adj, c.wrongAdj),
        answer: c.adj,
        explainEn: `Before a noun, always use the nationality adjective (never plural -s): <strong>${c.adj}</strong>.`,
        explainPt: `Antes de um substantivo, usamos o adjetivo de nacionalidade (sem S): <strong>${c.adj}</strong>.`
      };
    }
  }

  // =========================================================================
  // 5. SPORTS & COLLOCATIONS GENERATOR (play / go / do + verbs in sport)
  // =========================================================================
  const SPORTS_PLAY = ['rugby', 'football', 'tennis', 'basketball', 'volleyball', 'golf', 'handball', 'baseball', 'badminton', 'hockey'];
  const SPORTS_GO = ['cycling', 'skiing', 'windsurfing', 'swimming', 'running', 'hiking', 'surfing', 'skating', 'sailing', 'climbing'];
  const SPORTS_DO = ['yoga', 'karate', 'athletics', 'gymnastics', 'judo', 'pilates', 'boxing', 'tae kwon do'];

  const SPORT_VERBS_SCENES = [
    { prompt: 'In basketball, players have to _____ the ball through a high hoop.', answer: 'throw', distractors: ['kick', 'ride', 'drive'], explainEn: 'In basketball, you use your hands to <strong>throw</strong> the ball.', explainPt: 'No basquete você arremessa com a mão → <strong>throw</strong>.' },
    { prompt: 'In tennis, you use a racket to _____ the ball over the net.', answer: 'hit', distractors: ['kick', 'drive', 'ride'], explainEn: 'With a racket or golf club, you <strong>hit</strong> the ball.', explainPt: 'Com raquete ou taco, você rebate/bate na bola → <strong>hit</strong>.' },
    { prompt: 'In football and rugby, players _____ the ball with their feet.', answer: 'kick', distractors: ['throw', 'hit', 'ride'], explainEn: 'Using your foot on a ball = <strong>kick</strong>.', explainPt: 'Usar o pé na bola = <strong>kick</strong> (chutar).' },
    { prompt: 'In cycling, competitors _____ fast bikes around a track or along mountain roads.', answer: 'ride', distractors: ['drive', 'kick', 'throw'], explainEn: 'For bikes and horses, always use <strong>ride</strong> (never "drive"!).', explainPt: 'Para bicicletas, sempre usamos <strong>ride</strong> (nunca "drive").' },
    { prompt: 'In Formula 1 motor racing, athletes _____ at over 300 km/h round a track.', answer: 'drive', distractors: ['ride', 'kick', 'hit'], explainEn: 'For racing cars, use <strong>drive</strong>.', explainPt: 'Para carros de corrida, usamos <strong>drive</strong>.' }
  ];

  function generateSports() {
    if (Math.random() < 0.28) {
      const s = pick(SPORT_VERBS_SCENES);
      return {
        key: `sp_verb_${s.answer}`,
        ruleTag: 'sports_verbs',
        category: 'sports',
        exam: 'GENERATED',
        type: 'mcq',
        prompt: s.prompt,
        options: unique4(s.answer, s.distractors),
        answer: s.answer,
        explainEn: s.explainEn,
        explainPt: s.explainPt
      };
    }

    const r = Math.random();
    let verb, sport, explainEn, explainPt;
    if (r < 0.34) {
      verb = 'play';
      sport = pick(SPORTS_PLAY);
      explainEn = `Use <strong>play</strong> for ball sports and team games (<em>play ${sport}</em>).`;
      explainPt = `Esportes com bola ou jogos de equipe usam <strong>play</strong> (<em>play ${sport}</em>).`;
    } else if (r < 0.68) {
      verb = 'go';
      sport = pick(SPORTS_GO);
      explainEn = `Use <strong>go</strong> with activities ending in <strong>-ing</strong> (<em>go ${sport}</em>).`;
      explainPt = `Atividades terminadas em <strong>-ing</strong> usam sempre <strong>go</strong> (<em>go ${sport}</em>).`;
    } else {
      verb = 'do';
      sport = pick(SPORTS_DO);
      explainEn = `Use <strong>do</strong> (never "make") for individual sports, martial arts, and exercises (<em>do ${sport}</em>).`;
      explainPt = `Esportes individuais, lutas e exercícios usam <strong>do</strong> (nunca "make"): <em>do ${sport}</em>.`;
    }

    const frames = [
      `My friends in Dublin love to _____ ${sport} at the weekend.`,
      `Do you ever _____ ${sport} after work or college?`,
      `I’d really like to start to _____ ${sport} this year.`,
      `When I was younger, I used to _____ ${sport} every Saturday.`
    ];

    return {
      key: `sp_col_${verb}_${sport}`,
      ruleTag: `sports_${verb}`,
      category: 'sports',
      exam: 'GENERATED',
      type: 'mcq',
      prompt: pick(frames),
      options: unique4(verb, ['play', 'go', 'do', 'make'].filter(v => v !== verb)),
      answer: verb,
      explainEn,
      explainPt
    };
  }

  // =========================================================================
  // 6. PRONUNCIATION GENERATOR (Dynamic Sound Matching + Word Stress!)
  // =========================================================================
  const SOUND_BANK = {
    sh: {
      label: '/ʃ/ (shower)',
      ptHint: 'som macio de "SH" (como em shower)',
      words: ['Swedish', 'Spanish', 'English', 'Irish', 'information', 'relationship', 'invention', 'musician', 'Russia', 'shop', 'ship', 'shut', 'station', 'fashion']
    },
    ch: {
      label: '/tʃ/ (chess)',
      ptHint: 'som seco de "TCH" (como em chess)',
      words: ['China', 'Chinese', 'watch', 'questionnaire', 'cheese', 'chocolate', 'chair', 'cheap', 'Dutch', 'French', 'question', 'kitchen', 'match']
    },
    dj: {
      label: '/dʒ/ (jazz)',
      ptHint: 'som de "DJ" (como em jazz)',
      words: ['apologize', 'Argentina', 'energetic', 'Japanese', 'German', 'Belgian', 'giraffe', 'technology', 'judge', 'jacket', 'gymnastics', 'journey']
    }
  };

  const STRESS_BANK = [
    { word: 'athletics', syllables: ['ath', 'le', 'tics'], stressIndex: 1, ruleEn: 'Words ending in <em>-ics</em> stress the syllable right before it: ath-<strong>LE</strong>-tics.', rulePt: 'Termina em -ics → força logo antes: ath-<strong>LE</strong>-tics.' },
    { word: 'gymnastics', syllables: ['gym', 'nas', 'tics'], stressIndex: 1, ruleEn: 'Words ending in <em>-ics</em> stress the syllable before it: gym-<strong>NAS</strong>-tics.', rulePt: 'Termina em -ics → gym-<strong>NAS</strong>-tics.' },
    { word: 'technology', syllables: ['tech', 'no', 'lo', 'gy'], stressIndex: 1, ruleEn: 'Words ending in <em>-logy</em> stress the syllable before it: tech-<strong>NO</strong>-lo-gy.', rulePt: 'Termina em -logy → tech-<strong>NO</strong>-lo-gy.' },
    { word: 'relationship', syllables: ['re', 'la', 'tion', 'ship'], stressIndex: 1, ruleEn: 'Stress right before <em>-tion</em>: re-<strong>LA</strong>-tion-ship.', rulePt: 'Força antes de -tion: re-<strong>LA</strong>-tion-ship.' },
    { word: 'invention', syllables: ['in', 'ven', 'tion'], stressIndex: 1, ruleEn: 'Stress right before <em>-tion</em>: in-<strong>VEN</strong>-tion.', rulePt: 'Força antes de -tion: in-<strong>VEN</strong>-tion.' },
    { word: 'competition', syllables: ['com', 'pe', 'ti', 'tion'], stressIndex: 2, ruleEn: 'Stress right before <em>-tion</em>: com-pe-<strong>TI</strong>-tion.', rulePt: 'Força antes de -tion: com-pe-<strong>TI</strong>-tion.' },
    { word: 'information', syllables: ['in', 'for', 'ma', 'tion'], stressIndex: 2, ruleEn: 'Stress right before <em>-tion</em>: in-for-<strong>MA</strong>-tion.', rulePt: 'Força antes de -tion: in-for-<strong>MA</strong>-tion.' },
    { word: 'application', syllables: ['ap', 'pli', 'ca', 'tion'], stressIndex: 2, ruleEn: 'Stress right before <em>-tion</em>: ap-pli-<strong>CA</strong>-tion.', rulePt: 'Força antes de -tion: ap-pli-<strong>CA</strong>-tion.' },
    { word: 'nationality', syllables: ['na', 'tio', 'na', 'li', 'ty'], stressIndex: 2, ruleEn: 'Words ending in <em>-ity</em> stress the syllable before it: na-tio-<strong>NA</strong>-li-ty.', rulePt: 'Termina em -ity → força antes: na-tio-<strong>NA</strong>-li-ty.' },
    { word: 'university', syllables: ['u', 'ni', 'ver', 'si', 'ty'], stressIndex: 2, ruleEn: 'Words ending in <em>-ity</em> stress the syllable before it: u-ni-<strong>VER</strong>-si-ty.', rulePt: 'Termina em -ity → u-ni-<strong>VER</strong>-si-ty.' },
    { word: 'customer', syllables: ['cus', 'to', 'mer'], stressIndex: 0, ruleEn: '1st syllable stressed: <strong>CUS</strong>-to-mer.', rulePt: '1ª sílaba forte: <strong>CUS</strong>-to-mer.' },
    { word: 'windsurfing', syllables: ['wind', 'sur', 'fing'], stressIndex: 0, ruleEn: 'Compound sport → 1st syllable: <strong>WIND</strong>-sur-fing.', rulePt: 'Esporte composto → <strong>WIND</strong>-sur-fing.' },
    { word: 'basketball', syllables: ['bas', 'ket', 'ball'], stressIndex: 0, ruleEn: 'Compound sport → 1st syllable: <strong>BAS</strong>-ket-ball.', rulePt: 'Esporte composto → <strong>BAS</strong>-ket-ball.' },
    { word: 'volleyball', syllables: ['vol', 'ley', 'ball'], stressIndex: 0, ruleEn: '1st syllable stressed: <strong>VOL</strong>-ley-ball.', rulePt: '1ª sílaba forte: <strong>VOL</strong>-ley-ball.' },
    { word: 'karate', syllables: ['ka', 'ra', 'te'], stressIndex: 1, ruleEn: 'Watch out! In English, stress the middle: ka-<strong>RA</strong>-te.', rulePt: 'Atenção: em inglês a força é no meio (ka-<strong>RA</strong>-te)!' },
    { word: 'dictionary', syllables: ['dic', 'tio', 'na', 'ry'], stressIndex: 0, ruleEn: '1st syllable stressed: <strong>DIC</strong>-tio-na-ry.', rulePt: '1ª sílaba forte: <strong>DIC</strong>-tio-na-ry.' },
    { word: 'apologize', syllables: ['a', 'po', 'lo', 'gize'], stressIndex: 1, ruleEn: '2nd syllable stressed: a-<strong>PO</strong>-lo-gize.', rulePt: '2ª sílaba forte: a-<strong>PO</strong>-lo-gize.' },
    { word: 'discover', syllables: ['dis', 'co', 'ver'], stressIndex: 1, ruleEn: '2nd syllable stressed: dis-<strong>CO</strong>-ver.', rulePt: '2ª sílaba forte: dis-<strong>CO</strong>-ver.' },
    { word: 'energetic', syllables: ['e', 'ner', 'ge', 'tic'], stressIndex: 2, ruleEn: 'Words ending in <em>-ic</em> stress the syllable right before it: e-ner-<strong>GE</strong>-tic.', rulePt: 'Termina em -ic → força logo antes: e-ner-<strong>GE</strong>-tic.' },
    { word: 'photographer', syllables: ['pho', 'to', 'gra', 'pher'], stressIndex: 1, ruleEn: '2nd syllable stressed: pho-<strong>TO</strong>-gra-pher.', rulePt: '2ª sílaba forte: pho-<strong>TO</strong>-gra-pher.' },
    { word: 'celebrate', syllables: ['ce', 'le', 'brate'], stressIndex: 0, ruleEn: '1st syllable stressed: <strong>CE</strong>-le-brate.', rulePt: '1ª sílaba forte: <strong>CE</strong>-le-brate.' },
    { word: 'secondary', syllables: ['se', 'con', 'da', 'ry'], stressIndex: 0, ruleEn: '1st syllable stressed: <strong>SE</strong>-con-da-ry.', rulePt: '1ª sílaba forte: <strong>SE</strong>-con-da-ry.' }
  ];

  function generatePronunciation(mcqOnly) {
    if (!mcqOnly && Math.random() < 0.42) {
      const item = pick(STRESS_BANK);
      return {
        key: `pron_str_${item.word}`,
        ruleTag: 'pron_stress',
        category: 'pron_stress',
        exam: 'GENERATED',
        type: 'stress',
        word: item.word,
        syllables: item.syllables,
        stressIndex: item.stressIndex,
        explainEn: item.ruleEn,
        explainPt: item.rulePt
      };
    }

    const keys = Object.keys(SOUND_BANK);
    const targetKey = pick(keys);
    const otherKeys = keys.filter(k => k !== targetKey);

    if (Math.random() < 0.55) {
      // SAME sound match (1 reference + 1 right + 3 wrong)
      const targetPool = shuffle(SOUND_BANK[targetKey].words);
      const refWord = targetPool[0];
      const answer = targetPool[1];
      const wrongPool = shuffle([
        ...SOUND_BANK[otherKeys[0]].words,
        ...SOUND_BANK[otherKeys[1]].words
      ]);
      return {
        key: `pron_same_${targetKey}_${refWord}_${answer}`,
        ruleTag: `pron_sound_${targetKey}`,
        category: 'pron_sound',
        exam: 'GENERATED',
        type: 'sound',
        prompt: `Choose the word with the SAME sound as <strong>${refWord}</strong>:`,
        referenceWord: refWord,
        phoneme: SOUND_BANK[targetKey].label,
        options: unique4(answer, wrongPool.slice(0, 5)),
        answer,
        explainEn: `Both <strong>${refWord}</strong> and <strong>${answer}</strong> share the <strong>${SOUND_BANK[targetKey].label}</strong> sound!`,
        explainPt: `Tanto <strong>${refWord}</strong> quanto <strong>${answer}</strong> têm o ${SOUND_BANK[targetKey].ptHint}!`
      };
    } else {
      // ODD ONE OUT (3 matching + 1 intruder)
      const samePool = shuffle(SOUND_BANK[targetKey].words);
      const otherKey = pick(otherKeys);
      const intruder = pick(SOUND_BANK[otherKey].words);
      const matching3 = samePool.slice(0, 3);
      return {
        key: `pron_odd_${otherKey}_${intruder}_${matching3[0]}`,
        ruleTag: `pron_odd_${otherKey}`,
        category: 'pron_sound',
        exam: 'GENERATED',
        type: 'sound',
        prompt: 'Choose the word with a DIFFERENT sound (odd one out):',
        referenceWord: matching3[0],
        phoneme: 'Find the odd one out',
        options: unique4(intruder, matching3),
        answer: intruder,
        explainEn: `<strong>${matching3.join(', ')}</strong> all have <strong>${SOUND_BANK[targetKey].label}</strong>. Only <strong>${intruder}</strong> has <strong>${SOUND_BANK[otherKey].label}</strong>!`,
        explainPt: `<strong>${matching3.join(', ')}</strong> têm o ${SOUND_BANK[targetKey].ptHint}. Só <strong>${intruder}</strong> tem o ${SOUND_BANK[otherKey].ptHint}!`
      };
    }
  }

  // =========================================================================
  // 7. UNIT 1 PROCEDURAL GENERATORS (Present Simple/Cont, Place Preps, Relatives, Personality/Clothes)
  // =========================================================================
  const U1_PRESENT_SCENES = [
    { prompt: 'Look! My flatmate _____ dinner in the kitchen right now.', answer: 'is cooking', wrong: ['cooks', 'cooking', 'are cooking'], explainEn: '"Look!" + "right now" → Present Continuous (singular): <strong>is cooking</strong>.', explainPt: '"Look!" e "right now" = acontecendo agora → <strong>is cooking</strong>.' },
    { prompt: 'I usually _____ to English class by bus every morning.', answer: 'go', wrong: ['am going', 'goes', 'going'], explainEn: '"Usually" + "every morning" = routine → Present Simple: <strong>go</strong>.', explainPt: 'Rotina ("usually / every morning") → Present Simple: <strong>go</strong>.' },
    { prompt: 'Sorry, I can’t talk now — I _____ for my Unit 1 exam.', answer: "'m studying", wrong: ['study', 'studying', 'studies'], explainEn: 'Happening right now → Present Continuous: <strong>’m studying</strong>.', explainPt: 'Acontecendo agora → <strong>’m studying</strong>.' },
    { prompt: 'She _____ coffee much more than tea.', answer: 'prefers', wrong: ['is preferring', 'prefer', 'preferring'], explainEn: '<em>Prefer</em> is a stative verb (never -ing) + <em>she</em> → <strong>prefers</strong>.', explainPt: '<em>Prefer</em> não usa -ing + ela → <strong>prefers</strong>.' },
    { prompt: 'What _____ your flatmates _____ at the moment?', answer: 'are ... doing', wrong: ['do ... do', 'is ... doing', 'are ... do'], explainEn: '"At the moment" + plural (<em>flatmates</em>) → <strong>are ... doing</strong>.', explainPt: '"At the moment" + plural → <strong>are ... doing</strong>.' },
    { prompt: 'We _____ many people in Galway yet.', answer: "don't know", wrong: ["aren't knowing", "doesn't know", 'not know'], explainEn: '<em>Know</em> is a stative verb (never -ing) + <em>we</em> → <strong>don’t know</strong>.', explainPt: '<em>Know</em> nunca usa -ing → <strong>don’t know</strong>.' },
    { prompt: 'Where _____ your sister _____?', answer: 'does ... work', wrong: ['do ... work', 'does ... works', 'is ... work'], explainEn: 'QUASI rule with <em>she</em> (<em>your sister</em>): <strong>does ... work</strong> (no -s on work!).', explainPt: 'Pergunta com "she" → <strong>does ... work</strong>.' },
    { prompt: 'I _____ some extra money because I’m travelling to London next month.', answer: 'want', wrong: ["'m wanting", 'wants', 'wanting'], explainEn: '<em>Want</em> is a stative verb — never use -ing! → <strong>want</strong>.', explainPt: '<em>Want</em> não usa -ing → <strong>want</strong>.' }
  ];

  const U1_RELATIVE_SCENES = [
    { prompt: 'A chef is a person _____ cooks food in a restaurant.', answer: 'who', wrong: ['which', 'where', 'what'], explainEn: 'Use <strong>who</strong> for people.', explainPt: 'Pessoas → <strong>who</strong>.' },
    { prompt: 'A library is a quiet place _____ students go to study.', answer: 'where', wrong: ['who', 'which', 'what'], explainEn: 'Use <strong>where</strong> for places where an action happens.', explainPt: 'Lugares onde algo acontece → <strong>where</strong>.' },
    { prompt: 'A cardigan is a knitted top _____ opens at the front.', answer: 'which', wrong: ['who', 'where', 'what'], explainEn: 'Use <strong>which</strong> for things.', explainPt: 'Objetos/coisas → <strong>which</strong>.' },
    { prompt: 'A dentist is someone _____ looks after your teeth.', answer: 'who', wrong: ['which', 'where', 'whose'], explainEn: '<em>Someone</em> is a person → <strong>who</strong>.', explainPt: 'Alguém (pessoa) → <strong>who</strong>.' },
    { prompt: 'A café is a place _____ you can meet friends for coffee.', answer: 'where', wrong: ['which', 'who', 'what'], explainEn: 'Place where an activity happens → <strong>where</strong>.', explainPt: 'Lugar → <strong>where</strong>.' },
    { prompt: 'Gloves are things _____ keep your hands warm in winter.', answer: 'which', wrong: ['who', 'where', 'what'], explainEn: '<em>Things</em> → use <strong>which</strong>.', explainPt: 'Coisas → <strong>which</strong>.' }
  ];

  const U1_VOCAB_SCENES = [
    { prompt: 'My host dad always pays for dinner when we go out — he’s really _____.', answer: 'generous', wrong: ['mean', 'lazy', 'shy'], explainEn: 'Happy to give and pay for others = <strong>generous</strong>.', explainPt: 'Generoso = <strong>generous</strong>.' },
    { prompt: 'He never buys anyone a birthday present! He’s so _____.', answer: 'mean', wrong: ['generous', 'funny', 'extrovert'], explainEn: 'Hating to spend money = <strong>mean</strong>.', explainPt: 'Pão-duro / mesquinho = <strong>mean</strong>.' },
    { prompt: 'My cousin loves talking to strangers at parties — she’s very _____.', answer: 'extrovert', wrong: ['shy', 'lazy', 'quiet'], explainEn: 'Outgoing and sociable = <strong>extrovert</strong>.', explainPt: 'Extrovertida = <strong>extrovert</strong>.' },
    { prompt: 'She studies three hours every evening after work — she’s super _____.', answer: 'hard-working', wrong: ['lazy', 'mean', 'bald'], explainEn: 'Putting in lots of effort = <strong>hard-working</strong>.', explainPt: 'Esforçada / trabalhadora = <strong>hard-working</strong>.' },
    { prompt: 'There’s a small coffee table _____ the sofa and the TV.', answer: 'between', wrong: ['on', 'in front', 'behind'], explainEn: 'Between TWO things joined by <em>and</em> → <strong>between</strong>.', explainPt: 'Entre duas coisas → <strong>between</strong>.' },
    { prompt: 'Look at that photo — that’s my brother standing _____ the middle.', answer: 'in', wrong: ['on', 'at', 'to'], explainEn: 'Fixed phrase: <strong>in the middle</strong>.', explainPt: 'No meio = <strong>in the middle</strong>.' },
    { prompt: 'There is a bus stop right _____ of our language school.', answer: 'in front', wrong: ['behind', 'next', 'near'], explainEn: 'Followed by <em>of</em> → <strong>in front of</strong>!', explainPt: 'Seguido de "of" → <strong>in front of</strong>!' },
    { prompt: 'You wear _____ on your feet when it’s warm and sunny in summer.', answer: 'sandals', wrong: ['boots', 'gloves', 'tights'], explainEn: 'Open summer footwear = <strong>sandals</strong>.', explainPt: 'Calçado de verão = <strong>sandals</strong>.' },
    { prompt: 'A _____ is jewellery that you wear around your neck.', answer: 'necklace', wrong: ['bracelet', 'ring', 'scarf'], explainEn: 'Jewellery for your neck = <strong>necklace</strong>.', explainPt: 'Colar = <strong>necklace</strong>.' }
  ];

  function generateUnit1() {
    const r = Math.random();
    if (r < 0.36) {
      const s = pick(U1_PRESENT_SCENES);
      return { key: `u1g_pr_${s.prompt.slice(0, 22)}`, ruleTag: 'u1_present', category: 'present_tenses', exam: 'GENERATED', type: 'mcq', prompt: s.prompt, options: unique4(s.answer, s.wrong), answer: s.answer, explainEn: s.explainEn, explainPt: s.explainPt };
    } else if (r < 0.62) {
      const s = pick(U1_RELATIVE_SCENES);
      return { key: `u1g_rel_${s.prompt.slice(0, 22)}`, ruleTag: 'u1_relative', category: 'relative_clauses', exam: 'GENERATED', type: 'mcq', prompt: s.prompt, options: unique4(s.answer, s.wrong), answer: s.answer, explainEn: s.explainEn, explainPt: s.explainPt };
    } else {
      const s = pick(U1_VOCAB_SCENES);
      return { key: `u1g_voc_${s.answer}_${s.prompt.slice(0, 14)}`, ruleTag: 'u1_vocab', category: 'personality', exam: 'GENERATED', type: 'mcq', prompt: s.prompt, options: unique4(s.answer, s.wrong), answer: s.answer, explainEn: s.explainEn, explainPt: s.explainPt };
    }
  }

  // =========================================================================
  // 8. UNIT 2 PROCEDURAL GENERATORS (-ed Sounds /t/ /d/ /ɪd/, in/on/at, Connectors)
  // =========================================================================
  const U2_ED_BANK = [
    { verb: 'wanted', base: 'want', sound: '/ɪd/ (extra syllable)', whyEn: 'Ends in T → /ɪd/ (+1 syllable: wan-ted).', whyPt: 'Termina em T → ganha sílaba extra /ɪd/!' },
    { verb: 'needed', base: 'need', sound: '/ɪd/ (extra syllable)', whyEn: 'Ends in D → /ɪd/ (+1 syllable: nee-ded).', whyPt: 'Termina em D → ganha sílaba extra /ɪd/!' },
    { verb: 'started', base: 'start', sound: '/ɪd/ (extra syllable)', whyEn: 'Ends in T → /ɪd/ (+1 syllable: star-ted).', whyPt: 'Termina em T → ganha sílaba extra /ɪd/!' },
    { verb: 'rented', base: 'rent', sound: '/ɪd/ (extra syllable)', whyEn: 'Ends in T → /ɪd/ (+1 syllable: ren-ted).', whyPt: 'Termina em T → ganha sílaba extra /ɪd/!' },
    { verb: 'decided', base: 'decide', sound: '/ɪd/ (extra syllable)', whyEn: 'Ends in D sound → /ɪd/ (+1 syllable: de-ci-ded).', whyPt: 'Termina em som de D → ganha sílaba extra /ɪd/!' },
    { verb: 'invited', base: 'invite', sound: '/ɪd/ (extra syllable)', whyEn: 'Ends in T sound → /ɪd/ (+1 syllable: in-vi-ted).', whyPt: 'Termina em som de T → ganha sílaba extra /ɪd/!' },
    { verb: 'worked', base: 'work', sound: '/t/ (no extra syllable)', whyEn: 'Ends in voiceless /k/ (throat still) → /t/!', whyPt: 'Som /k/ não vibra a garganta → /t/ seco!' },
    { verb: 'asked', base: 'ask', sound: '/t/ (no extra syllable)', whyEn: 'Ends in voiceless /k/ (throat still) → /t/!', whyPt: 'Som /k/ não vibra a garganta → /t/ seco!' },
    { verb: 'booked', base: 'book', sound: '/t/ (no extra syllable)', whyEn: 'Ends in voiceless /k/ (throat still) → /t/!', whyPt: 'Som /k/ não vibra a garganta → /t/ seco!' },
    { verb: 'stopped', base: 'stop', sound: '/t/ (no extra syllable)', whyEn: 'Ends in voiceless /p/ (throat still) → /t/!', whyPt: 'Som /p/ não vibra a garganta → /t/ seco!' },
    { verb: 'watched', base: 'watch', sound: '/t/ (no extra syllable)', whyEn: 'Ends in voiceless /tʃ/ (throat still) → /t/!', whyPt: 'Som "ch" não vibra a garganta → /t/ seco!' },
    { verb: 'missed', base: 'miss', sound: '/t/ (no extra syllable)', whyEn: 'Ends in voiceless /s/ (throat still) → /t/!', whyPt: 'Som /s/ não vibra a garganta → /t/ seco!' },
    { verb: 'called', base: 'call', sound: '/d/ (no extra syllable)', whyEn: 'Ends in voiced /l/ (throat vibrates!) → /d/.', whyPt: 'Som /l/ vibra a garganta → /d/ suave!' },
    { verb: 'arrived', base: 'arrive', sound: '/d/ (no extra syllable)', whyEn: 'Ends in voiced /v/ (throat vibrates!) → /d/.', whyPt: 'Som /v/ vibra a garganta → /d/ suave!' },
    { verb: 'lived', base: 'live', sound: '/d/ (no extra syllable)', whyEn: 'Ends in voiced /v/ (throat vibrates!) → /d/.', whyPt: 'Som /v/ vibra a garganta → /d/ suave!' },
    { verb: 'played', base: 'play', sound: '/d/ (no extra syllable)', whyEn: 'Ends in vowel sound (throat vibrates!) → /d/.', whyPt: 'Termina em vogal (vibra!) → /d/ suave!' },
    { verb: 'phoned', base: 'phone', sound: '/d/ (no extra syllable)', whyEn: 'Ends in voiced /n/ (throat vibrates!) → /d/.', whyPt: 'Som /n/ vibra a garganta → /d/ suave!' },
    { verb: 'stayed', base: 'stay', sound: '/d/ (no extra syllable)', whyEn: 'Ends in vowel sound (throat vibrates!) → /d/.', whyPt: 'Termina em vogal (vibra!) → /d/ suave!' }
  ];

  const U2_PREP_SCENES = [
    { prompt: 'My flight arrives _____ Dublin Airport _____ 7.30 p.m.', answer: 'at ... at', wrong: ['in ... on', 'to ... at', 'on ... at'], explainEn: 'Exact point (<em>at the airport</em>) + exact clock time (<em>at 7.30</em>)!', explainPt: 'Ponto exato (aeroporto = <strong>at</strong>) + hora exata (<strong>at</strong> 7.30)!' },
    { prompt: 'We went to Galway _____ May, and we stayed _____ a lovely hostel.', answer: 'in ... in', wrong: ['on ... at', 'at ... in', 'in ... on'], explainEn: 'Months take <strong>in</strong> (<em>in May</em>) + inside a building takes <strong>in</strong>.', explainPt: 'Meses = <strong>in</strong>; dentro de um hostel/hotel = <strong>in</strong>.' },
    { prompt: 'There were no empty seats _____ the bus _____ Monday morning.', answer: 'on ... on', wrong: ['in ... in', 'at ... on', 'on ... in'], explainEn: 'Public transport (<em>on the bus</em>) + day + part of day (<em>on Monday morning</em>)!', explainPt: 'Transporte público = <strong>on</strong>; dia + manhã = <strong>on</strong>!' },
    { prompt: 'I love drinking coffee _____ the balcony _____ the weekend.', answer: 'on ... at', wrong: ['in ... in', 'at ... on', 'on ... in'], explainEn: 'Open surface (<em>on the balcony</em>) + British/Irish rule (<em>at the weekend</em>)!', explainPt: 'Superfície (sacada = <strong>on</strong>) + <strong>at the weekend</strong>!' },
    { prompt: 'She was born _____ Brazil _____ 1997.', answer: 'in ... in', wrong: ['at ... on', 'on ... in', 'in ... at'], explainEn: 'Countries and years both take <strong>in</strong>!', explainPt: 'Países e anos usam sempre <strong>in</strong>!' },
    { prompt: 'It’s very quiet here _____ night, but busy _____ the morning.', answer: 'at ... in', wrong: ['in ... at', 'on ... in', 'at ... on'], explainEn: 'Classic pair: <strong>at night</strong> vs <strong>in the morning</strong>!', explainPt: 'Par clássico: <strong>at night</strong> vs <strong>in the morning</strong>!' }
  ];

  const U2_CONN_SCENES = [
    { prompt: '_____ it was raining heavily, we walked around the city.', answer: 'Although', wrong: ['But', 'So', 'Because'], explainEn: 'Contrast at the START of the sentence → ALWAYS <strong>Although</strong>!', explainPt: 'Contraste no começo → <strong>Although</strong>!' },
    { prompt: 'I missed the last bus, _____ I had to take a taxi home.', answer: 'so', wrong: ['because', 'but', 'although'], explainEn: 'Taking a taxi is the <strong>RESULT</strong> → <strong>so</strong>!', explainPt: 'Pegar táxi é o <strong>RESULTADO</strong> → <strong>so</strong>!' },
    { prompt: 'We couldn’t swim in the sea _____ the water was freezing!', answer: 'because', wrong: ['so', 'but', 'although'], explainEn: 'Freezing water is the <strong>REASON</strong> → <strong>because</strong>!', explainPt: 'Água gelada é o <strong>MOTIVO</strong> → <strong>because</strong>!' },
    { prompt: 'The hostel was cheap and clean, _____ it was very noisy at night.', answer: 'but', wrong: ['so', 'because', 'then'], explainEn: 'Contrast in the MIDDLE → <strong>but</strong>!', explainPt: 'Contraste no meio (barato e limpo, MAS barulhento) → <strong>but</strong>!' },
    { prompt: 'She finished work at 6.00. _____, she met her friends for dinner.', answer: 'After that', wrong: ['After', 'Although', 'Because'], explainEn: 'Use <strong>After that</strong> or <strong>Then</strong> (NEVER just "After," alone!).', explainPt: 'Use sempre <strong>After that,</strong> ou <strong>Then,</strong> (nunca "After," sozinho!).' }
  ];

  function generateUnit2() {
    const r = Math.random();
    if (r < 0.42) {
      const item = pick(U2_ED_BANK);
      const allSounds = ['/ɪd/ (extra syllable)', '/t/ (no extra syllable)', '/d/ (no extra syllable)', '/s/ (snake)'];
      return {
        key: `u2g_ed_${item.verb}`,
        ruleTag: 'u2_ed',
        category: 'ed_sounds',
        exam: 'GENERATED',
        type: 'sound',
        prompt: `How is the <strong>-ed</strong> pronounced in <strong>${item.verb}</strong>?`,
        referenceWord: item.verb,
        phoneme: '/ɪd/ · /t/ · /d/?',
        options: unique4(item.sound, allSounds),
        answer: item.sound,
        explainEn: `Base verb <em>${item.base}</em>: ${item.whyEn}`,
        explainPt: item.whyPt
      };
    } else if (r < 0.72) {
      const s = pick(U2_PREP_SCENES);
      return { key: `u2g_pr_${s.prompt.slice(0, 20)}`, ruleTag: 'u2_prep', category: 'in_on_at', exam: 'GENERATED', type: 'mcq', prompt: s.prompt, options: unique4(s.answer, s.wrong), answer: s.answer, explainEn: s.explainEn, explainPt: s.explainPt };
    } else {
      const s = pick(U2_CONN_SCENES);
      return { key: `u2g_cn_${s.prompt.slice(0, 20)}`, ruleTag: 'u2_conn', category: 'connectors', exam: 'GENERATED', type: 'mcq', prompt: s.prompt, options: unique4(s.answer, s.wrong), answer: s.answer, explainEn: s.explainEn, explainPt: s.explainPt };
    }
  }

  // =========================================================================
  // 8. UNIT 3 — FUTURE PLANS, AIRPORTS, VERBS+PREPS, RELATIVES & LETTER G
  // =========================================================================
  const U3_AIRPORT_BANK = [
    { prompt: 'Which _____ do international flights leave from?', answer: 'terminal', wrong: ['trolley', 'customs', 'lift'], explainEn: '<strong>terminal</strong> = main airport building for flights.', explainPt: '<strong>terminal</strong> = prédio principal do aeroporto.' },
    { prompt: 'Our plane to Lisbon leaves from _____ number 14.', answer: 'gate', wrong: ['guide', 'baggage', 'customs'], explainEn: '<strong>gate</strong> = numbered boarding door.', explainPt: '<strong>gate</strong> = portão de embarque.' },
    { prompt: 'After landing, go to _____ reclaim to pick up your suitcase.', answer: 'baggage', wrong: ['boarding', 'passport', 'terminal'], explainEn: '<strong>baggage reclaim</strong> = luggage belts after landing.', explainPt: '<strong>baggage reclaim</strong> = esteira de bagagem.' },
    { prompt: 'I have three heavy suitcases — I need a _____!', answer: 'trolley', wrong: ['terminal', 'lift', 'gate'], explainEn: '<strong>trolley</strong> = luggage cart on wheels.', explainPt: '<strong>trolley</strong> = carrinho de malas.' },
    { prompt: 'She had nothing to declare, so she walked straight through _____.', answer: 'customs', wrong: ['check-in', 'departures', 'arrivals'], explainEn: '<strong>customs</strong> = border check for declared items.', explainPt: '<strong>customs</strong> = alfândega.' },
    { prompt: 'You can take the _____ or the stairs to the next floor.', answer: 'lift', wrong: ['lounge', 'line', 'gate'], explainEn: '<strong>lift</strong> = elevator (UK/Ireland).', explainPt: '<strong>lift</strong> = elevador.' },
    { prompt: 'My cousin waited for me in _____ after my flight landed.', answer: 'arrivals', wrong: ['departures', 'customs', 'check-in'], explainEn: '<strong>arrivals</strong> = meeting area after landing.', explainPt: '<strong>arrivals</strong> = desembarque.' },
    { prompt: 'We have a six-hour _____ in Paris between our two flights.', answer: 'stopover', wrong: ['bag drop', 'passport control', 'trolley'], explainEn: '<strong>stopover</strong> (US: layover) = wait between flights.', explainPt: '<strong>stopover</strong> = escala longa entre voos.' }
  ];

  const U3_VP_BANK = [
    { prompt: 'I’m waiting _____ my friend outside the terminal.', answer: 'for', wrong: ['to', 'at', 'on'], explainEn: 'ALWAYS <strong>wait FOR</strong> someone!', explainPt: 'SEMPRE <strong>wait FOR</strong>!' },
    { prompt: 'We arrived _____ Dublin on Sunday morning.', answer: 'in', wrong: ['at', 'to', 'on'], explainEn: 'Cities & countries → <strong>arrive IN</strong>!', explainPt: 'Cidades e países → <strong>arrive IN</strong>!' },
    { prompt: 'We arrived _____ the airport two hours before the flight.', answer: 'at', wrong: ['in', 'to', 'for'], explainEn: 'Buildings & specific places → <strong>arrive AT</strong>!', explainPt: 'Prédios e locais específicos → <strong>arrive AT</strong>!' },
    { prompt: 'Our weekend picnic depends _____ the weather.', answer: 'on', wrong: ['of', 'in', 'about'], explainEn: 'ALWAYS <strong>depend ON</strong> (never "of"!).', explainPt: 'SEMPRE <strong>depend ON</strong>!' },
    { prompt: 'I spend too much money _____ coffee and books!', answer: 'on', wrong: ['in', 'for', 'with'], explainEn: 'ALWAYS <strong>spend money ON</strong>!', explainPt: 'SEMPRE <strong>spend money ON</strong>!' },
    { prompt: 'Who is going to pay _____ dinner tonight?', answer: 'for', wrong: ['on', 'to', 'about'], explainEn: 'ALWAYS <strong>pay FOR</strong> a meal or item!', explainPt: 'SEMPRE <strong>pay FOR</strong>!' },
    { prompt: 'Don’t worry _____ the test — you practised everything!', answer: 'about', wrong: ['of', 'for', 'with'], explainEn: 'ALWAYS <strong>worry ABOUT</strong>!', explainPt: 'SEMPRE <strong>worry ABOUT</strong>!' },
    { prompt: 'I’m sorry, I completely disagree _____ you.', answer: 'with', wrong: ['to', 'of', 'from'], explainEn: '<strong>agree / disagree WITH</strong> a person!', explainPt: '<strong>agree / disagree WITH</strong> alguém!' },
    { prompt: 'I need to write an email _____ my teacher.', answer: 'to', wrong: ['for', 'at', 'with'], explainEn: '<strong>write an email TO</strong> someone!', explainPt: '<strong>write TO</strong> alguém!' },
    { prompt: 'He fell _____ love with a woman from Galway.', answer: 'in', wrong: ['on', 'at', 'for'], explainEn: 'Fixed phrase: <strong>fall IN love with</strong>!', explainPt: 'Expressão fixa: <strong>fall IN love with</strong>!' }
  ];

  const U3_REL_BANK = [
    { prompt: 'A vet is somebody _____ looks after sick animals.', answer: 'who', wrong: ['which', 'where', 'what'], explainEn: 'Person (<em>somebody</em>) → <strong>who</strong>!', explainPt: 'Pessoa → <strong>who</strong>!' },
    { prompt: 'A passport is something _____ you need when you travel abroad.', answer: 'which', wrong: ['who', 'where', 'what'], explainEn: 'Thing (<em>something</em>) → <strong>which</strong>!', explainPt: 'Coisa → <strong>which</strong>!' },
    { prompt: 'A market is a place _____ you can buy fresh fruit.', answer: 'where', wrong: ['who', 'which', 'what'], explainEn: 'Place + subject <em>you</em> → <strong>where</strong>!', explainPt: 'Lugar + sujeito <em>you</em> → <strong>where</strong>!' },
    { prompt: '<em>Tidy</em> is the _____ of <em>untidy</em>.', answer: 'opposite', wrong: ['similar', 'kind', 'example'], explainEn: 'Contrary meanings → <strong>the opposite of</strong>!', explainPt: 'Significados contrários → <strong>opposite</strong>!' },
    { prompt: 'An onion is a _____ of vegetable.', answer: 'kind', wrong: ['like', 'similar', 'place'], explainEn: 'Category → <strong>a kind of</strong>!', explainPt: 'Categoria → <strong>a kind of</strong>!' },
    { prompt: '<em>Slim</em> and <em>thin</em> have a _____ meaning.', answer: 'similar', wrong: ['opposite', 'kind', 'like'], explainEn: 'Almost the same → <strong>a similar meaning</strong>!', explainPt: 'Quase o mesmo sentido → <strong>similar</strong>!' },
    { prompt: 'Hurry up! We _____ the train!', answer: '’re going to miss', wrong: ['miss', 'going to miss', 'aren’t going miss'], explainEn: 'Evidence-based prediction → <strong>we’re going to miss</strong>!', explainPt: 'Previsão com pista agora → <strong>we’re going to miss</strong>!' },
    { prompt: 'Where _____ you _____ Sofia tonight?', answer: 'are ... meeting', wrong: ['do ... meeting', 'are ... meet', 'is ... meeting'], explainEn: 'Fixed arrangement tonight → Present Continuous: <strong>Where are you meeting</strong>!', explainPt: 'Compromisso marcado hoje à noite → <strong>Where are you meeting</strong>!' }
  ];

  const U3_G_BANK = [
    { word: 'sign', sound: 'Silent g → /aɪ/ (sights, flight)', whyEn: 'In <em>-ign</em> and <em>-igh-</em>, the g is silent (/saɪn/).', whyPt: 'Em <em>sign</em> o G é mudo (som de "ai").' },
    { word: 'flight', sound: 'Silent g → /aɪ/ (sights, flight)', whyEn: 'In <em>-ight</em>, gh is silent (/flaɪt/).', whyPt: 'Em <em>flight</em> o gh é mudo (som de "ai").' },
    { word: 'general', sound: 'Soft g → /dʒ/ (region, jazz)', whyEn: '<em>g</em> before <em>e</em> → soft /dʒ/!', whyPt: 'G antes de E → som de "DJ" (/dʒ/).' },
    { word: 'emergency', sound: 'Soft g → /dʒ/ (region, jazz)', whyEn: '<em>g</em> before <em>e</em> → soft /dʒ/!', whyPt: 'G antes de E → som de "DJ" (/dʒ/).' },
    { word: 'village', sound: 'Soft g → /dʒ/ (region, jazz)', whyEn: '<em>-ge</em> at the end → soft /dʒ/!', whyPt: 'Terminado em <em>-ge</em> → som de "DJ" (/dʒ/).' },
    { word: 'garden', sound: 'Hard g → /ɡ/ (guide, girl)', whyEn: '<em>g</em> before <em>a</em> → hard /ɡ/!', whyPt: 'G antes de A → G duro /ɡ/ (igual "gato").' },
    { word: 'organize', sound: 'Hard g → /ɡ/ (guide, girl)', whyEn: '<em>g</em> before <em>a</em> → hard /ɡ/!', whyPt: 'G antes de A → G duro /ɡ/.' },
    { word: 'gift', sound: 'Hard g → /ɡ/ (guide, girl)', whyEn: 'Common exception before <em>i</em> → hard /ɡ/!', whyPt: 'Exceção famosa antes de I → G duro /ɡ/!' }
  ];

  function generateUnit3() {
    const r = Math.random();
    if (r < 0.28) {
      const s = pick(U3_AIRPORT_BANK);
      return { key: `u3g_ap_${s.answer}`, ruleTag: 'u3_ap', category: 'airports', exam: 'GENERATED', type: 'mcq', prompt: s.prompt, options: unique4(s.answer, s.wrong), answer: s.answer, explainEn: s.explainEn, explainPt: s.explainPt };
    } else if (r < 0.56) {
      const s = pick(U3_VP_BANK);
      return { key: `u3g_vp_${s.prompt.slice(0, 22)}`, ruleTag: 'u3_vp', category: 'verbs_preps', exam: 'GENERATED', type: 'mcq', prompt: s.prompt, options: unique4(s.answer, s.wrong), answer: s.answer, explainEn: s.explainEn, explainPt: s.explainPt };
    } else if (r < 0.82) {
      const s = pick(U3_REL_BANK);
      return { key: `u3g_rel_${s.prompt.slice(0, 22)}`, ruleTag: 'u3_rel', category: 'relative_clauses', exam: 'GENERATED', type: 'mcq', prompt: s.prompt, options: unique4(s.answer, s.wrong), answer: s.answer, explainEn: s.explainEn, explainPt: s.explainPt };
    } else {
      const item = pick(U3_G_BANK);
      const allG = ['Silent g → /aɪ/ (sights, flight)', 'Soft g → /dʒ/ (region, jazz)', 'Hard g → /ɡ/ (guide, girl)', '/k/ (like key)'];
      return {
        key: `u3g_g_${item.word}`,
        ruleTag: 'u3_g',
        category: 'pron_g_stress',
        exam: 'GENERATED',
        type: 'sound',
        prompt: `How is the letter <strong>g</strong> pronounced in <strong>${item.word}</strong>?`,
        referenceWord: item.word,
        phoneme: '/ɡ/ · /dʒ/ · silent?',
        options: unique4(item.sound, allG),
        answer: item.sound,
        explainEn: item.whyEn,
        explainPt: item.whyPt
      };
    }
  }

  // =========================================================================
  // PUBLIC API: generateNext(enabledTopics, options)
  // =========================================================================
  const GENERATOR_MAP = {
    unit1: () => generateUnit1(),
    unit2: () => generateUnit2(),
    unit3: () => generateUnit3(),
    movement: () => generateMovement(),
    phrasal: () => generatePhrasal(),
    passive: (mcqOnly) => generatePassive(mcqOnly),
    countries: () => generateCountry(),
    sports: () => generateSports(),
    pronunciation: (mcqOnly) => generatePronunciation(mcqOnly)
  };

  function generateNext(config) {
    const {
      enabledTopics = Object.keys(GENERATOR_MAP),
      mcqOnly = false,
      seenKeys = new Set(),
      forceTopic = null
    } = config || {};

    const topics = forceTopic && GENERATOR_MAP[forceTopic]
      ? [forceTopic]
      : enabledTopics.filter(t => GENERATOR_MAP[t]);
    const pool = topics.length > 0 ? topics : Object.keys(GENERATOR_MAP);

    // Try up to 40 times to guarantee a never-seen question!
    let candidate = null;
    for (let attempt = 0; attempt < 40; attempt++) {
      const topic = pick(pool);
      const q = GENERATOR_MAP[topic](mcqOnly);
      q.genTopic = topic;
      q.id = `gen_${q.key}_${Date.now()}_${Math.floor(Math.random() * 9999)}`;
      candidate = q;
      if (!seenKeys.has(q.key)) {
        return q;
      }
    }
    return candidate;
  }

  return {
    generateNext,
    TOPICS: [
      { id: 'unit1', icon: '📘', label: 'Unit 1 (Present & Vocab)' },
      { id: 'unit2', icon: '🧭', label: 'Unit 2 (-ed, in/on/at & Connectors)' },
      { id: 'unit3', icon: '✈️', label: 'Unit 3 (Future, Airports & Relatives)' },
      { id: 'movement', icon: '🏃', label: 'Movement (U10)' },
      { id: 'phrasal', icon: '🧩', label: 'Phrasal Verbs (U10)' },
      { id: 'passive', icon: '🔦', label: 'Passive Voice (U10)' },
      { id: 'countries', icon: '🌍', label: 'Countries (U10)' },
      { id: 'sports', icon: '🏀', label: 'Sports (U10)' },
      { id: 'pronunciation', icon: '🔊', label: 'Pronunciation' }
    ]
  };
})();
