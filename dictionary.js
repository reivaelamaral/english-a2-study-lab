// Smart Inline Vocabulary Dictionary for Unit 10 Study Lab
// Underlines helpful Pre-Intermediate words & expressions with a subtle dotted line;
// clicking shows simple English meaning + Portuguese translation + audio!
window.UNIT10_DICTIONARY = (function () {
  'use strict';

  const ENTRIES = {
    // Multi-word expressions (matched first!)
    'pouring with rain': { en: 'raining very heavily', pt: 'chovendo muito forte (caindo um toró)' },
    'washing up': { en: 'washing the dirty dishes after a meal', pt: 'lavar a louça' },
    'pedestrian crossing': { en: 'striped part of the road where people cross safely', pt: 'faixa de pedestres' },
    'application form': { en: 'official paper/page you fill in to apply for a job or course', pt: 'formulário de inscrição / candidatura' },
    'host family': { en: 'a local family you stay with during an exchange programme', pt: 'família anfitriã (casa de família no intercâmbio)' },
    'easy-going': { en: 'relaxed, friendly, and not easily upset', pt: 'tranquilo(a), de boa, fácil de lidar' },
    'in a hurry': { en: 'needing to do something quickly because you have little time', pt: 'com pressa' },
    'corner shop': { en: 'a small local shop selling daily essentials (very common in Ireland/UK)', pt: 'mercadinho de esquina / conveniência' },
    'ground floor': { en: 'the bottom floor of a building, level with the street', pt: 'térreo' },
    'top floor': { en: 'the highest floor of a building', pt: 'último andar' },
    'board game': { en: 'a game played on a flat board, like chess or Scrabble', pt: 'jogo de tabuleiro' },
    'postage stamp': { en: 'small sticky paper you put on a letter to pay for posting it', pt: 'selo postal (de carta)' },
    'wedding dress': { en: 'special dress worn by a bride when she gets married', pt: 'vestido de noiva' },
    'art gallery': { en: 'a building where paintings and sculptures are shown', pt: 'galeria de arte' },
    'river bank': { en: 'the land along the side of a river', pt: 'margem do rio' },
    'warm up': { en: 'do light exercise before playing a sport', pt: 'fazer aquecimento (antes de treinar)' },
    'odd one out': { en: 'the one item that is different from all the others', pt: 'o intruso / o único diferente' },
    'true story': { en: 'a story based on real events that actually happened', pt: 'história real' },
    'leap card': { en: 'Ireland’s rechargeable public transport card (bus, Luas, DART)', pt: 'cartão de transporte público da Irlanda' },
    'olive oil': { en: 'cooking oil made from olives', pt: 'azeite de oliva' },
    'fire alarm': { en: 'loud bell that warns people there might be a fire', pt: 'alarme de incêndio' },
    'finish line': { en: 'the line marking the end of a race', pt: 'linha de chegada' },
    'bus stop': { en: 'the place on the street where buses stop for passengers', pt: 'ponto de ônibus' },
    'post office': { en: 'place where you send letters and parcels', pt: 'correios' },
    'street food': { en: 'ready-to-eat food sold at outdoor stalls', pt: 'comida de rua' },
    'fast food': { en: 'quick restaurant food like burgers and chips', pt: 'fast food / comida rápida' },
    'full circle': { en: 'going all the way round back to the starting point', pt: 'uma volta completa' },
    'without stopping': { en: 'continuously, without taking a break', pt: 'sem parar' },
    'without noticing': { en: 'not seeing or realizing something', pt: 'sem perceber / sem notar' },
    'stay in touch': { en: 'keep talking or messaging someone regularly', pt: 'manter contato' },
    'on time': { en: 'at the exact planned time, not late', pt: 'na hora certa / pontualmente' },

    // Single words (British / Irish / Pre-Intermediate vocabulary)
    'lift': { en: 'a machine that carries people up and down floors (elevator)', pt: 'elevador (inglês britânico/irlandês)' },
    'stairs': { en: 'a set of steps inside a building going up or down', pt: 'escadas' },
    'steps': { en: 'stairs, especially outside a building', pt: 'degraus / escadaria' },
    'rubbish': { en: 'things you throw away (trash / garbage)', pt: 'lixo (inglês britânico/irlandês)' },
    'pollutes': { en: 'makes water, air, or land dirty and harmful', pt: 'polui' },
    'flatmate': { en: 'a person you share a flat (apartment) with', pt: 'colega de apartamento (quem divide casa)' },
    'flat': { en: 'an apartment (British/Irish English)', pt: 'apartamento' },
    'landlord': { en: 'the owner of a house or flat that you rent', pt: 'proprietário / senhorio (dono do imóvel)' },
    'voicemail': { en: 'a recorded phone message someone leaves when you don’t answer', pt: 'mensagem de voz / caixa postal' },
    'steep': { en: 'rising or falling very sharply (a hill or stairs)', pt: 'íngreme (subida ou descida bem inclinada)' },
    'roundabout': { en: 'a circular road junction where traffic goes round in a circle', pt: 'rotatória' },
    'argue': { en: 'speak angrily with someone because you disagree', pt: 'discutir / brigar (verbalmente)' },
    'mess': { en: 'a dirty or very untidy state', pt: 'bagunça / desordem' },
    'petrol': { en: 'fuel used in cars (gasoline)', pt: 'gasolina (inglês britânico/irlandês)' },
    'heating': { en: 'the system that keeps a house or room warm', pt: 'aquecimento / aquecedor' },
    'hoop': { en: 'the metal ring with a net in basketball', pt: 'aro / cesta (de basquete)' },
    'track': { en: 'a circular path for running, cycling, or racing', pt: 'pista (de corrida / atletismo)' },
    'board': { en: 'a long flat piece of wood/plastic used on water (surfing/windsurfing)', pt: 'prancha (ou quadro da sala)' },
    'jumper': { en: 'a warm knitted sweater (British/Irish English)', pt: 'suéter / blusa de frio de tricô' },
    'trainers': { en: 'sports shoes / sneakers (British/Irish English)', pt: 'tênis (calçado esportivo)' },
    'kettle': { en: 'electric pot used to boil water for tea or coffee', pt: 'chaleira elétrica' },
    'receipt': { en: 'the paper you get after paying in a shop', pt: 'recibo / nota fiscal' },
    'flu': { en: 'a common illness with fever, cough, and body aches', pt: 'gripe forte' },
    'nephew': { en: 'the son of your brother or sister', pt: 'sobrinho' },
    'welcoming': { en: 'friendly and making guests feel comfortable', pt: 'acolhedor(a) / receptivo(a)' },
    'corridor': { en: 'a long narrow hallway inside a building', pt: 'corredor (de prédio/escola)' },
    'fence': { en: 'a wooden or metal barrier around a garden or field', pt: 'cerca' },
    'wooden': { en: 'made of wood', pt: 'de madeira' },
    'stream': { en: 'a small, narrow river', pt: 'riacho / córrego' },
    'arch': { en: 'a curved structure supporting a bridge or doorway', pt: 'arco (de pedra/ponte)' },
    'tunnel': { en: 'an underground passage through a hill or under a road', pt: 'túnel' },
    'crowd': { en: 'a large group of people together in one place', pt: 'multidão' },
    'pitch': { en: 'a sports field for football or rugby (British/Irish English)', pt: 'campo (de futebol ou rugby)' },
    'muddy': { en: 'covered in wet dirt/mud', pt: 'cheio de lama / enlameado' },
    'carpet': { en: 'soft thick floor covering in a room', pt: 'carpete / tapete' },
    'scarf': { en: 'a long piece of cloth worn round your neck for warmth', pt: 'cachecol' },
    'lent': { en: 'past of "lend" — gave something to someone for a short time', pt: 'emprestou (passado de lend)' },
    'ancient': { en: 'very, very old (from thousands of years ago)', pt: 'antigo / milenar' },
    'brew': { en: 'make beer (or tea) by boiling and fermenting/infusing', pt: 'fabricar (cerveja) / preparar (chá)' },
    'hanger': { en: 'curved hook you hang clothes on in a shop or wardrobe', pt: 'cabide' },
    'souvenir': { en: 'something you buy on holiday to remember a place', pt: 'lembrancinha de viagem' },
    'pastry': { en: 'sweet baked food like a croissant or tart', pt: 'massa folhada / doce de padaria' },
    'stall': { en: 'a small outdoor stand or booth selling food or goods', pt: 'barraquinha (de feira/rua)' },
    'hurried': { en: 'moved very quickly because you were in a rush', pt: 'apressou-se / foi correndo' },
    'exhausted': { en: 'extremely tired', pt: 'exausto(a) / muito cansado(a)' },
    'complaining': { en: 'saying you are unhappy or annoyed about something', pt: 'reclamando' },
    'narrow': { en: 'having a small distance from side to side (opposite of wide)', pt: 'estreito(a)' },
    'wide': { en: 'having a large distance from side to side (opposite of narrow)', pt: 'largo(a)' },
    'turning': { en: 'a side road where you can turn left or right', pt: 'entrada / curva / rua lateral' },
    'carrying': { en: 'holding something while moving from place to place', pt: 'carregando' },
    'heavy': { en: 'weighing a lot; hard to lift', pt: 'pesado(a)' },
    'unless': { en: 'except if / if not', pt: 'a menos que / a não ser que' },
    'grab': { en: 'quickly take or get something (informal: grab a coffee)', pt: 'pegar rapidinho (ex: tomar um café)' },
    'currently': { en: 'at the present time / right now', pt: 'atualmente / no momento' },
    'freezing': { en: 'extremely cold (below 0°C)', pt: 'congelando / muito frio' },
    'heavily': { en: 'a lot / very strongly (e.g. raining heavily)', pt: 'fortemente / pesadamente' },
    'windy': { en: 'with a lot of strong wind', pt: 'ventando muito' },
    'snowy': { en: 'covered in snow', pt: 'nevado / com neve' },
    'icy': { en: 'covered with slippery ice', pt: 'congelado / com gelo escorregadio' },
    'bottom': { en: 'the lowest part of something', pt: 'parte de baixo / fundo / base' },
    'entrance': { en: 'the door or gate where you go into a place', pt: 'entrada' },
    'exit': { en: 'the door or way out of a place', pt: 'saída' },
    'platform': { en: 'the raised area in a station where you wait for a train', pt: 'plataforma (de trem)' },
    'goalkeeper': { en: 'the player who guards the goal in football', pt: 'goleiro(a)' },
    'competitors': { en: 'people taking part in a race or competition', pt: 'competidores' },
    'racket': { en: 'sports equipment with strings used to hit a tennis ball', pt: 'raquete' },
    'century': { en: 'a period of 100 years', pt: 'século (100 anos)' },
    'decorated': { en: 'painted or made a room look nicer', pt: 'decorou / pintou e arrumou' },
    'realize': { en: 'suddenly understand or become aware of a fact', pt: 'perceber / dar-se conta' },
    'accents': { en: 'the different ways people from different regions pronounce words', pt: 'sotaques' },
    'refer': { en: 'mention or talk about someone/something', pt: 'referir-se' },
    'towel': { en: 'piece of cloth used to dry yourself after a shower', pt: 'toalha' },
    'lying': { en: 'resting flat on a surface (like a floor or bed)', pt: 'jogado(a) / deitado(a) sobre algo' },
    'dropped': { en: 'accidentally let something fall to the ground', pt: 'deixou cair' },
    'hostel': { en: 'a budget place for travellers and students to stay', pt: 'albergue / hostel' },
    'neighbour': { en: 'a person living next door or very close to you', pt: 'vizinho(a)' },
    'neighbours': { en: 'people living next door or very close to you', pt: 'vizinhos' },
    'sailed': { en: 'travelled across water in a boat with sails', pt: 'velejou / navegou' },
    'climbed': { en: 'went up something steep using hands and feet', pt: 'subiu / escalou' },
    'hiking': { en: 'going for long walks in the mountains or countryside', pt: 'trilha / caminhada na natureza' },
    'sailing': { en: 'travelling across water in a sailing boat', pt: 'vela (esporte náutico)' },
    'climbing': { en: 'going up rocks, walls, or mountains as a sport', pt: 'escalada' },
    'skating': { en: 'moving on ice or wheels wearing skates', pt: 'patinação' },
    'scared': { en: 'feeling frightened or afraid', pt: 'assustado(a) / com medo' },
    'boring': { en: 'not interesting; making you feel tired or uninterested', pt: 'entediante / chato' },
    'loud': { en: 'making a lot of noise (high volume)', pt: 'alto (barulhento)' },
    'rang': { en: 'past of "ring" — called on the phone or made a bell sound', pt: 'ligou / tocou (passado de ring)' },
    'fit': { en: 'be the right size and shape for someone (clothes/shoes)', pt: 'servir / caber (roupa/calçado)' },
    'temple': { en: 'a building used for religious worship', pt: 'templo' },
    'enough': { en: 'as much as you need', pt: 'suficiente' },
    'inventor': { en: 'a person who creates something completely new', pt: 'inventor(a)' },
    'scientist': { en: 'a person who studies or works in science', pt: 'cientista' },
    'businessman': { en: 'a man who works in business or owns a company', pt: 'empresário / homem de negócios' },
    'novel': { en: 'a long printed story book (fiction)', pt: 'romance (livro de história)' },
    'sunflowers': { en: 'tall yellow flowers that turn towards the sun (Van Gogh painting)', pt: 'girassóis' },
    'pyramids': { en: 'huge ancient triangular stone buildings in Egypt', pt: 'pirâmides' },
    'stole': { en: 'past of "steal" — took something without permission', pt: 'roubou (passado de steal)' },
    'stolen': { en: '3rd form of "steal" — taken illegally', pt: 'roubado(a)' },
    'grown': { en: '3rd form of "grow" — planted and cultivated (crops/plants)', pt: 'cultivado(a) / crescido(a)' },
    'flown': { en: '3rd form of "fly" — travelled through the air', pt: 'voado / pilotado' },
    'brewed': { en: '3rd form of "brew" — made (beer or tea)', pt: 'fabricada (cerveja) / preparado (chá)' },
    'served': { en: '3rd form of "serve" — given food or drink to customers', pt: 'servido(a)' },
    'questionnaire': { en: 'a written list of questions to collect people’s opinions', pt: 'questionário' },
    'apologize': { en: 'say you are sorry for a mistake', pt: 'pedir desculpas' },
    'energetic': { en: 'full of energy and enthusiasm', pt: 'cheio(a) de energia / animado(a)' },
    'retire': { en: 'stop working permanently, usually because of age', pt: 'aposentar-se' },
    'twice': { en: 'two times', pt: 'duas vezes' },
    'missed': { en: 'failed to catch a bus/train or failed to take a turning', pt: 'perdeu (ônibus / entrada)' },
    'suddenly': { en: 'happening very quickly and unexpectedly', pt: 'de repente' },
    'immediately': { en: 'right away, without waiting at all', pt: 'imediatamente / na hora' },
    'quickest': { en: 'the fastest way', pt: 'mais rápido(a)' },
    'lovely': { en: 'very nice, pleasant, or enjoyable (super common in Ireland!)', pt: 'adorável / muito bom / ótimo' },
    'agency': { en: 'a company that helps people find jobs, flats, or trips', pt: 'agência (de emprego/viagem)' },
    'immigration': { en: 'the official government office for visas and residency', pt: 'imigração' },
    'visa': { en: 'official permission in your passport to live/study in a country', pt: 'visto' },
    'headphones': { en: 'earpieces you wear to listen to music or audio', pt: 'fones de ouvido' },
    'plants': { en: 'living green things like flowers and houseplants', pt: 'plantas' },
    'bell': { en: 'a ringing sound at a school, door, or bike', pt: 'sino / sinal / campainha' },
    'gate': { en: 'a door in a fence or wall outside', pt: 'portão' },
    'square': { en: 'an open public area in a town surrounded by buildings', pt: 'praça' },
    'bakery': { en: 'a shop that makes and sells bread and cakes', pt: 'padaria' },
    'canal': { en: 'a man-made waterway for boats (very famous in Dublin!)', pt: 'canal (de água)' },
    'port': { en: 'a town or harbour where ships arrive and leave', pt: 'porto' },
    'railway': { en: 'the metal tracks that trains run on', pt: 'ferrovia / linha de trem' },
    'view': { en: 'what you can see from a high or scenic place', pt: 'vista / paisagem' },
    'cheap': { en: 'costing very little money (not expensive)', pt: 'barato(a)' },
    'shut': { en: 'close a door, window, or shop', pt: 'fechar' },
    'ship': { en: 'a very large boat that travels across the sea', pt: 'navio' },
    'musician': { en: 'a person who plays a musical instrument or writes music', pt: 'músico / musicista' },
    'luxury': { en: 'very expensive, comfortable, and high-quality', pt: 'de luxo' },
    'dynamite': { en: 'a powerful explosive invented by Alfred Nobel', pt: 'dinamite' },
    'prize': { en: 'an award given to someone who wins or achieves something great', pt: 'prêmio' },
    'wallet': { en: 'a small folding case for carrying money and cards', pt: 'carteira' },
    'coat': { en: 'a warm outer jacket worn in cold weather', pt: 'casaco / sobretudo' },
    'boots': { en: 'strong shoes that cover your ankles', pt: 'botas' },
    'glasses': { en: 'two lenses in a frame worn to help you see clearly', pt: 'óculos' },
    'sunglasses': { en: 'dark glasses worn to protect your eyes from the sun', pt: 'óculos de sol' },
    'keys': { en: 'small metal tools used to open doors or start a car', pt: 'chaves' },
    'hole': { en: 'an empty space or opening in the ground', pt: 'buraco' },
    'ring': { en: 'a circular object (like the hoop in basketball)', pt: 'aro / anel' },
    'net': { en: 'material made of string with holes, used in tennis and football', pt: 'rede' },
    'field': { en: 'an open area of grass used for sports or farming', pt: 'campo' },
    'hill': { en: 'an area of land higher than the land around it (smaller than a mountain)', pt: 'morro / colina' },
    'bridge': { en: 'a structure built over a river, road, or railway', pt: 'ponte' },
    'forest': { en: 'a large area covered with many trees', pt: 'floresta' },
    'lake': { en: 'a large area of water surrounded by land', pt: 'lago' },
    'beach': { en: 'an area of sand or stones beside the sea', pt: 'praia' },
    'island': { en: 'a piece of land completely surrounded by water', pt: 'ilha' },
    'weather': { en: 'the state of the sky and air (rain, sun, wind, cold)', pt: 'tempo / clima' },
    'cool': { en: 'slightly cold in a pleasant way (weather)', pt: 'fresquinho / friozinho' },
    'warm': { en: 'pleasantly hot, not cold', pt: 'quentinho / agradável' },
    'dark': { en: 'with little or no light', pt: 'escuro(a)' },
    'loud': { en: 'having a high volume; noisy', pt: 'alto (volume)' },
    'angry': { en: 'feeling mad or very upset', pt: 'bravo(a) / com raiva' },
    'worried': { en: 'feeling nervous or anxious about a problem', pt: 'preocupado(a)' },
    'tired': { en: 'needing rest or sleep', pt: 'cansado(a)' },
    'signal': { en: 'connection bars on your mobile phone', pt: 'sinal (de celular)' },
    'fall': { en: 'drop down accidentally to the ground', pt: 'cair' },
    'catch': { en: 'get on a bus/train in time, or grab a moving ball', pt: 'pegar (ônibus/trem/bola)' },
    'reach': { en: 'arrive at a place', pt: 'chegar a / alcançar' },
    'wearing': { en: 'having clothes or shoes on your body', pt: 'usando / vestindo' },
    'prefer': { en: 'like one thing more than another', pt: 'preferir' },
    'believe': { en: 'think that something is true', pt: 'acreditar' },
    'remember': { en: 'keep something in your mind; not forget', pt: 'lembrar' },
    'forget': { en: 'not remember something', pt: 'esquecer' },
    'forgot': { en: 'past of "forget"', pt: 'esqueceu' },
    'anymore': { en: 'no longer / not now (used in negatives)', pt: 'mais (em frases negativas: não... mais)' },
    'anyone': { en: 'any person', pt: 'qualquer pessoa / alguém' },
    'anybody': { en: 'any person', pt: 'qualquer pessoa / ninguém (em negativas)' },
    'anywhere': { en: 'in any place', pt: 'em qualquer lugar / lugar nenhum' },
    'nobody': { en: 'no person at all', pt: 'ninguém' },
    'everyone': { en: 'all the people', pt: 'todo mundo / todos' },
    'both': { en: 'the two of them together', pt: 'ambos / os dois' },
    'neither': { en: 'not one and not the other of two things', pt: 'nenhum dos dois' },
    'during': { en: 'throughout a period of time', pt: 'durante' },
    'while': { en: 'at the same time as', pt: 'enquanto' },
    'until': { en: 'up to the time when', pt: 'até (que)' },
    'still': { en: 'continuing to happen up to now', pt: 'ainda' },
    'soon': { en: 'in a short time from now', pt: 'em breve / logo' },
    'earlier': { en: 'before the present time / some time ago today', pt: 'mais cedo / antes' },
    'later': { en: 'after this time', pt: 'mais tarde / depois' },
    'currently': { en: 'right now / at the moment', pt: 'atualmente / no momento' },
    'outside': { en: 'not inside a building; outdoors', pt: 'lá fora / do lado de fora' },
    'inside': { en: 'in the inner part of a building or place', pt: 'lá dentro / por dentro' },
    'indoors': { en: 'inside a building', pt: 'dentro de casa / em ambiente fechado' }
  };

  // Pre-compile regex sorted by phrase length descending (rebuilt when custom words are added)
  let MATCH_RE = null;

  function rebuildRegex() {
    const sorted = Object.keys(ENTRIES).sort((a, b) => b.length - a.length);
    const pattern = sorted.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    MATCH_RE = new RegExp(`\\b(${pattern})\\b`, 'gi');
  }
  rebuildRegex();

  function addEntries(map) {
    if (!map || typeof map !== 'object') return;
    let changed = false;
    for (const [rawKey, val] of Object.entries(map)) {
      const k = String(rawKey || '').trim().toLowerCase();
      if (!k || !val) continue;
      const en = typeof val === 'string' ? val : (val.en || '');
      const pt = typeof val === 'string' ? val : (val.pt || en);
      if (en || pt) {
        ENTRIES[k] = { en: en || pt, pt: pt || en };
        changed = true;
      }
    }
    if (changed) rebuildRegex();
  }

  function buildExcludeSet(excludeWords) {
    const set = new Set();
    if (!excludeWords) return set;
    for (const item of excludeWords) {
      const str = String(item || '').toLowerCase();
      set.add(str.trim());
      for (const tok of str.split(/[^a-z'-]+/)) {
        if (tok) set.add(tok);
      }
    }
    return set;
  }

  // Safely annotate HTML string without breaking tags (splits by HTML tags)
  function annotateHtml(html, excludeWords) {
    if (!html) return '';
    const exclude = buildExcludeSet(excludeWords);
    const parts = String(html).split(/(<[^>]+>)/g);
    let insideTagDepth = 0;

    return parts.map(part => {
      if (part.startsWith('<')) {
        // Avoid annotating inside <u> (phoneme highlight) or <button>
        if (/^<(u|button)\b/i.test(part)) insideTagDepth++;
        else if (/^<\/(u|button)>/i.test(part)) insideTagDepth = Math.max(0, insideTagDepth - 1);
        return part;
      }
      if (insideTagDepth > 0) return part;

      return part.replace(MATCH_RE, (match) => {
        const key = match.toLowerCase();
        if (exclude.has(key)) return match;
        // Also skip if any individual word of a multi-word match is directly excluded as an answer option
        if (!ENTRIES[key]) return match;
        return `<button type="button" class="vocab-tip" data-vocab-key="${key}">${match}</button>`;
      });
    }).join('');
  }

  function lookup(key) {
    return ENTRIES[String(key || '').toLowerCase()] || null;
  }

  return {
    ENTRIES,
    annotateHtml,
    lookup,
    addEntries
  };
})();
