/* ==========================================================================
   MOTOR DE ÁUDIO SINTÉTICO (WEB AUDIO API)
   ========================================================================== */
const SoundFX = (() => {
  let ctx = null;
  let enabled = true;

  function init() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
  }

  function tone(freq, dur, type = 'sine', vol = 0.05, slideTo = null) {
    if (!enabled) return;
    init();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + dur);
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur);
    } catch (e) {}
  }

  return {
    toggle() { enabled = !enabled; return enabled; },
    blip(isWitness) { tone(isWitness ? 280 : 440, 0.03, isWitness ? 'sawtooth' : 'triangle', 0.03); },
    clue() {
      tone(523, 0.09, 'triangle', 0.07);
      setTimeout(() => tone(784, 0.16, 'triangle', 0.08), 80);
    },
    holdIt() {
      tone(392, 0.1, 'square', 0.05, 587);
      setTimeout(() => tone(587, 0.18, 'triangle', 0.07), 90);
    },
    protest() {
      tone(140, 0.3, 'sawtooth', 0.11, 65);
      tone(440, 0.22, 'square', 0.06, 660);
      setTimeout(() => tone(880, 0.26, 'triangle', 0.08), 100);
    },
    error() { tone(220, 0.2, 'sawtooth', 0.08, 120); },
    win() {
      [523, 659, 784, 1046].forEach((n, i) => setTimeout(() => tone(n, 0.2, 'triangle', 0.08), i * 100));
    }
  };
})();

/* ==========================================================================
   5 PERSONAGENS EM SVG (COM 4 EXPRESSÕES DINÂMICAS CADA)
   ========================================================================== */
const CHARACTERS = {
  ricardo: { name: 'Ricardo (CEO)', suit: '#1e293b', tie: '#e63946', skin: '#f1c29b', hair: '#475569', glasses: false, mustache: true },
  carla:   { name: 'Carla (Gerente)', suit: '#3b1d5e', tie: '#f5b700', skin: '#e8b48c', hair: '#2b1810', glasses: true, mustache: false },
  bruno:   { name: 'Bruno (Dev)', suit: '#1e3a5f', tie: '#00d2ff', skin: '#f3cfb3', hair: '#1e293b', glasses: true, mustache: false },
  sofia:   { name: 'Sofia (Usuária)', suit: '#14532d', tie: '#fde047', skin: '#d89b72', hair: '#1c1917', glasses: false, mustache: false },
  marcos:  { name: 'Marcos (QA)', suit: '#4a1d1f', tie: '#38bdf8', skin: '#f0c097', hair: '#5c3a21', glasses: true, mustache: true }
};

function renderCharacterSVG(charKey, expr = 'normal') {
  const c = CHARACTERS[charKey] || CHARACTERS.ricardo;
  let face = '';

  if (expr === 'normal') {
    face = `
      <circle cx="136" cy="136" r="5" fill="#111827"/>
      <circle cx="184" cy="136" r="5" fill="#111827"/>
      <line x1="122" y1="120" x2="148" y2="122" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/>
      <line x1="172" y1="122" x2="198" y2="120" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/>
      <line x1="146" y1="176" x2="174" y2="176" stroke="#7c2d12" stroke-width="3.5" stroke-linecap="round"/>
    `;
  } else if (expr === 'confiante') {
    face = `
      <path d="M128 136 Q136 129 144 136" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
      <path d="M176 136 Q184 129 192 136" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
      <line x1="122" y1="118" x2="148" y2="124" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/>
      <line x1="172" y1="124" x2="198" y2="118" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/>
      <path d="M142 172 Q160 188 178 170" fill="none" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/>
    `;
  } else if (expr === 'nervoso') {
    face = `
      <circle cx="136" cy="136" r="5.5" fill="#fff" stroke="#111827" stroke-width="2"/>
      <circle cx="136" cy="136" r="2.2" fill="#111827"/>
      <circle cx="184" cy="136" r="5.5" fill="#fff" stroke="#111827" stroke-width="2"/>
      <circle cx="184" cy="136" r="2.2" fill="#111827"/>
      <line x1="122" y1="126" x2="148" y2="118" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/>
      <line x1="172" y1="118" x2="198" y2="126" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/>
      <path d="M144 178 Q152 172 160 178 Q168 184 176 176" fill="none" stroke="#7c2d12" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M222 104 C216 118, 228 118, 222 104 Z" fill="#00d2ff"/>
      <path d="M234 126 C228 140, 240 140, 234 126 Z" fill="#00d2ff"/>
    `;
  } else if (expr === 'chocado') {
    face = `
      <circle cx="136" cy="136" r="8" fill="#fff" stroke="#111827" stroke-width="2.5"/>
      <circle cx="136" cy="136" r="2.5" fill="#111827"/>
      <circle cx="184" cy="136" r="8" fill="#fff" stroke="#111827" stroke-width="2.5"/>
      <circle cx="184" cy="136" r="2.5" fill="#111827"/>
      <path d="M120 116 Q136 104 150 116" fill="none" stroke="#1f2937" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M170 116 Q184 104 200 116" fill="none" stroke="#1f2937" stroke-width="4.5" stroke-linecap="round"/>
      <ellipse cx="160" cy="178" rx="12" ry="14" fill="#7f1d1d" stroke="#450a0a" stroke-width="2.5"/>
      <path d="M84 95 L100 108 M236 95 L220 108 M80 130 L96 132 M240 130 L224 132" stroke="#ffe066" stroke-width="4" stroke-linecap="round"/>
    `;
  }

  const glasses = c.glasses
    ? `<rect x="118" y="125" width="36" height="22" rx="5" fill="rgba(255,255,255,0.15)" stroke="#0f172a" stroke-width="3"/>
       <rect x="166" y="125" width="36" height="22" rx="5" fill="rgba(255,255,255,0.15)" stroke="#0f172a" stroke-width="3"/>
       <line x1="154" y1="135" x2="166" y2="135" stroke="#0f172a" stroke-width="3"/>`
    : '';

  const mustache = c.mustache
    ? `<path d="M140 162 Q160 153 180 162 Q160 167 140 162 Z" fill="${c.hair}"/>`
    : '';

  document.getElementById('char-svg').innerHTML = `
    <path d="M40 360 L68 248 C84 224, 120 218, 160 218 C200 218, 236 224, 252 248 L280 360 Z" fill="${c.suit}" stroke="#0b1120" stroke-width="5"/>
    <polygon points="128,220 192,220 160,298" fill="#f8fafc"/>
    <polygon points="152,226 168,226 173,290 160,306 147,290" fill="${c.tie}"/>
    <rect x="142" y="186" width="36" height="38" rx="10" fill="${c.skin}"/>
    <ellipse cx="160" cy="138" rx="56" ry="64" fill="${c.skin}" stroke="#b8835e" stroke-width="3"/>
    <path d="M102 132 C98 68, 222 68, 218 132 C206 96, 184 88, 160 92 C136 88, 114 96, 102 132 Z" fill="${c.hair}"/>
    ${mustache}
    ${face}
    ${glasses}
  `;
}

/* ==========================================================================
   4 CENÁRIOS TEMÁTICOS EM SVG (UM POR ARCO)
   ========================================================================== */
function renderSceneBackground(arcIndex) {
  const themes = [
    // Arco 1: Escritório Corporativo
    `<rect width="1200" height="440" fill="#182b54"/>
     <rect y="440" width="1200" height="198" fill="#1f1c2c"/>
     <rect x="70" y="70" width="240" height="160" rx="8" fill="#0d1b38" stroke="#3b5b99" stroke-width="5"/>
     <rect x="890" y="70" width="240" height="160" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="5"/>
     <rect x="160" y="470" width="880" height="168" rx="10" fill="#5c3d2e" stroke="#3b241a" stroke-width="5"/>`,
    // Arco 2: Sala de Reunião
    `<rect width="1200" height="440" fill="#1b3545"/>
     <rect y="440" width="1200" height="198" fill="#14222c"/>
     <rect x="350" y="55" width="500" height="190" rx="8" fill="#0f202e" stroke="#00d2ff" stroke-width="4"/>
     <ellipse cx="600" cy="560" rx="460" ry="95" fill="#4e342e" stroke="#2c1b18" stroke-width="5"/>`,
    // Arco 3: Laboratório de UX / Análise
    `<rect width="1200" height="440" fill="#231942"/>
     <rect y="440" width="1200" height="198" fill="#151029"/>
     <line x1="0" y1="120" x2="1200" y2="120" stroke="#5e548e" stroke-width="2" stroke-dasharray="10,10"/>
     <line x1="0" y1="260" x2="1200" y2="260" stroke="#5e548e" stroke-width="2" stroke-dasharray="10,10"/>
     <rect x="120" y="485" width="960" height="153" rx="12" fill="#2b2d42" stroke="#9f86c0" stroke-width="4"/>`,
    // Arco 4: Tribunal Corporativo
    `<rect width="1200" height="638" fill="#0d1b3d"/>
     <line x1="0" y1="100" x2="1200" y2="100" stroke="#00d2ff" stroke-width="3" opacity="0.28" stroke-dasharray="120,60"/>
     <line x1="0" y1="220" x2="1200" y2="220" stroke="#ffe066" stroke-width="2" opacity="0.25" stroke-dasharray="90,80"/>
     <line x1="0" y1="340" x2="1200" y2="340" stroke="#00d2ff" stroke-width="3" opacity="0.28" stroke-dasharray="140,70"/>
     <rect x="0" y="510" width="1200" height="128" fill="#4a2c1d" stroke="#29160d" stroke-width="6"/>
     <line x1="0" y1="528" x2="1200" y2="528" stroke="#f5b700" stroke-width="3" opacity="0.7"/>`
  ];
  document.getElementById('scene-svg').innerHTML = themes[arcIndex] || themes[0];
}

/* ==========================================================================
   ESTADO GLOBAL E PERSISTÊNCIA (LOCALSTORAGE)
   ========================================================================== */
const STORAGE_KEY = 'ace_analyst_20_save_v1';
const save = loadSave();

function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return { completed: [], score: 0, unlockedAll: false };
}

function persistSave() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(save)); } catch (e) {}
}

const state = {
  caseIdx: 0,
  step: 'investigate', // 'investigate' | 'confronto'
  currentScreen: 'title', // 'title' | 'map' | 'investigate' | 'confronto'
  history: [],
  collected: [false, false, false],
  selectedClue: null,
  credibility: 5,
  queue: [],
  isTyping: false,
  fullText: '',
  timer: null,
  onDone: null
};

/* ==========================================================================
   MOTOR DE DIÁLOGOS
   ========================================================================== */
const speakerTag = document.getElementById('speaker-tag');
const dialogText = document.getElementById('dialog-text');
const dialogNext = document.getElementById('dialog-next');

function say(lines, onDone = null) {
  state.queue = [...lines];
  state.onDone = onDone;
  nextLine();
}

function nextLine() {
  if (state.queue.length === 0) {
    dialogNext.classList.remove('visible');
    if (state.onDone) {
      const fn = state.onDone;
      state.onDone = null;
      fn();
    }
    return;
  }

  const line = state.queue.shift();
  speakerTag.textContent = line.speaker;
  speakerTag.className = line.type || '';
  if (line.expr) renderCharacterSVG(CASES[state.caseIdx].char, line.expr);

  state.fullText = line.text;
  state.isTyping = true;
  dialogText.textContent = '';
  dialogNext.classList.remove('visible');

  let i = 0;
  clearInterval(state.timer);
  state.timer = setInterval(() => {
    i++;
    dialogText.textContent = state.fullText.slice(0, i);
    if (i % 3 === 0) SoundFX.blip(line.type === 'witness');
    if (i >= state.fullText.length) {
      clearInterval(state.timer);
      state.isTyping = false;
      dialogNext.classList.add('visible');
    }
  }, 18);
}

function advanceDialog() {
  if (state.isTyping) {
    clearInterval(state.timer);
    dialogText.textContent = state.fullText;
    state.isTyping = false;
    dialogNext.classList.add('visible');
  } else if (state.queue.length > 0 || state.onDone) {
    nextLine();
  }
}

/* ==========================================================================
   EFEITOS DRAMÁTICOS
   ========================================================================== */
function triggerSplash(text, cls, sfx) {
  if (sfx === 'protest') SoundFX.protest();
  else if (sfx === 'hold') SoundFX.holdIt();
  else SoundFX.error();

  const flash = document.getElementById('flash-overlay');
  const banner = document.getElementById('splash-banner');
  const badge = document.getElementById('splash-text');
  const stage = document.getElementById('stage-wrapper');

  badge.textContent = text;
  badge.className = `splash-badge ${cls}`;

  flash.classList.remove('flash-anim');
  stage.classList.remove('shake-anim');
  banner.classList.remove('show');
  void flash.offsetWidth;

  flash.classList.add('flash-anim');
  stage.classList.add('shake-anim');
  banner.classList.add('show');
}

/* ==========================================================================
   CARREGAMENTO E FLUXO DA FASE
   ========================================================================== */
function startCase(index, saveHistory = true) {
  navigateTo('investigate', saveHistory);
  state.caseIdx = index;
  state.step = 'investigate';
  state.collected = [false, false, false];
  state.selectedClue = null;
  state.credibility = 5;

  closeAllOverlays();
  const c = CASES[index];
  renderSceneBackground(c.arc);
  updateHUD();
  renderStage();
  renderBottomPanel();

  say([
    { speaker: `Caso ${c.id}: ${c.title}`, type: 'system', text: c.intro }
  ]);
}

function updateHUD() {
  const c = CASES[state.caseIdx];
  document.getElementById('hud-case-pill').textContent = `Caso ${c.id}/20 • ${c.title}`;
  const bars = document.querySelectorAll('#cred-bars .cred-bar');
  bars.forEach((b, i) => b.classList.toggle('lost', i >= state.credibility));
}

function renderStage() {
  const c = CASES[state.caseIdx];
  const banner = document.getElementById('stage-banner');
  const hotspots = document.getElementById('hotspots-layer');
  const charLayer = document.getElementById('character-layer');

  if (state.step === 'investigate') {
    const count = state.collected.filter(Boolean).length;
    banner.textContent = `🔍 ETAPA 1: Investigue a cena (${count}/3 pistas coletadas)`;
    banner.className = '';
    hotspots.classList.remove('hidden');
    charLayer.classList.remove('visible');

    hotspots.innerHTML = '';
    c.clues.forEach((clue, idx) => {
      const el = document.createElement('button');
      el.type = 'button';
      el.className = `clue-hotspot ${state.collected[idx] ? 'collected' : ''}`;
      el.innerHTML = `
        <span class="collected-badge">✓ Coletado</span>
        <span class="clue-hotspot-icon">${clue.icon}</span>
        <span class="clue-hotspot-name">${clue.name}</span>
      `;
      el.onclick = () => collectClue(idx);
      hotspots.appendChild(el);
    });
  } else {
    banner.textContent = `⚖️ ETAPA 2: Selecione a pista certa abaixo e clique em PROTESTO!`;
    banner.className = 'confronto';
    hotspots.classList.add('hidden');
    charLayer.classList.add('visible');
    renderCharacterSVG(c.char, 'confiante');
  }
}

function collectClue(idx) {
  const c = CASES[state.caseIdx];
  const clue = c.clues[idx];
  const isNew = !state.collected[idx];
  state.collected[idx] = true;

  if (isNew) SoundFX.clue();
  renderStage();
  renderBottomPanel();

  const allFound = state.collected.every(Boolean);
  const lines = [
    { speaker: 'Analista', text: `🔎 [${clue.name}]: ${clue.desc}` }
  ];
  if (isNew && allFound) {
    lines.push({ speaker: 'Sistema', type: 'system', text: 'Todas as 3 pistas foram coletadas! Iniciando o Confronto!' });
    say(lines, () => enterConfronto(true));
  } else {
    say(lines);
  }
}

function enterConfronto(saveHistory = true) {
  navigateTo('confronto', saveHistory);
  state.step = 'confronto';
  state.selectedClue = null;
  const c = CASES[state.caseIdx];
  const ch = CHARACTERS[c.char];
  renderStage();
  renderBottomPanel();

  say([
    { speaker: ch.name, type: 'witness', expr: 'confiante', text: `"${c.statement}"` }
  ]);
}

function renderBottomPanel() {
  const c = CASES[state.caseIdx];
  const strip = document.getElementById('dossier-strip');
  const controls = document.getElementById('controls-row');

  strip.innerHTML = '';
  c.clues.forEach((clue, idx) => {
    const unlocked = state.collected[idx];
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `dossier-chip ${!unlocked ? 'locked' : ''} ${state.selectedClue === idx ? 'selected' : ''}`;
    btn.innerHTML = unlocked
      ? `<span class="chip-icon">${clue.icon}</span><div class="chip-info"><div class="chip-title">${clue.name}</div><div class="chip-sub">${clue.desc}</div></div>`
      : `<span class="chip-icon">❓</span><div class="chip-info"><div class="chip-title">Pista não coletada</div><div class="chip-sub">Clique no objeto na cena</div></div>`;

    if (unlocked) {
      btn.onclick = () => {
        state.selectedClue = idx;
        renderBottomPanel();
        if (state.step === 'investigate') {
          say([{ speaker: 'Dossiê', type: 'system', text: `${clue.name}: ${clue.desc}` }]);
        }
      };
    }
    strip.appendChild(btn);
  });

  controls.innerHTML = '';
  if (state.step === 'investigate') {
    const anyFound = state.collected.some(Boolean);
    const btnGo = document.createElement('button');
    btnGo.type = 'button';
    btnGo.className = 'btn-action btn-gold';
    btnGo.textContent = '⚖️ Ir para Confronto';
    btnGo.disabled = !anyFound;
    btnGo.onclick = () => enterConfronto(true);
    controls.appendChild(btnGo);
  } else {
    const btnHold = document.createElement('button');
    btnHold.type = 'button';
    btnHold.className = 'btn-action btn-blue';
    btnHold.textContent = '✋ Um Momento! (Dica)';
    btnHold.onclick = handleHoldIt;

    const btnProtest = document.createElement('button');
    btnProtest.type = 'button';
    btnProtest.className = 'btn-action btn-red';
    btnProtest.textContent = '👉 PROTESTO!';
    btnProtest.disabled = state.selectedClue === null;
    btnProtest.onclick = handleProtest;

    controls.appendChild(btnHold);
    controls.appendChild(btnProtest);
  }
}

function handleHoldIt() {
  const c = CASES[state.caseIdx];
  triggerSplash('UM MOMENTO!', 'momento', 'hold');
  say([
    { speaker: 'Analista', expr: 'nervoso', text: 'UM MOMENTO! Vamos analisar essa afirmação com calma...' },
    { speaker: 'Dica', type: 'system', expr: 'nervoso', text: `💡 ${c.holdIt}` }
  ]);
}

function handleProtest() {
  const c = CASES[state.caseIdx];
  const ch = CHARACTERS[c.char];

  if (state.selectedClue === c.correctClue) {
    triggerSplash('PROTESTO!', 'protesto', 'protest');
    say([
      { speaker: 'Analista', expr: 'chocado', text: c.protestLine },
      { speaker: ch.name, type: 'witness', expr: 'chocado', text: c.shockLine }
    ], handleCaseSolved);
  } else {
    state.credibility = Math.max(0, state.credibility - 1);
    updateHUD();
    triggerSplash('ERRO!', 'erro', 'error');

    if (state.credibility <= 0) {
      say([
        { speaker: ch.name, type: 'witness', expr: 'confiante', text: 'Essa pista não contradiz nada do que eu falei! Reunião encerrada!' }
      ], () => document.getElementById('gameover-overlay').classList.add('open'));
    } else {
      say([
        { speaker: ch.name, type: 'witness', expr: 'confiante', text: 'Haha! Essa pista não refuta o meu depoimento!' },
        { speaker: 'Sistema', type: 'system', expr: 'confiante', text: '⚠️ Pista incorreta (-1 Credibilidade). Dica: use "UM MOMENTO!" se precisar de ajuda.' }
      ]);
    }
  }
}

function handleCaseSolved() {
  SoundFX.win();
  const c = CASES[state.caseIdx];
  if (!save.completed.includes(c.id)) {
    save.completed.push(c.id);
    save.score += state.credibility * 20;
    persistSave();
  }

  if (c.id === 20) {
    document.getElementById('diploma-stats').textContent = `Casos Concluídos: ${save.completed.length}/20 • Pontuação Total: ${save.score} pts`;
    document.getElementById('diploma-overlay').classList.add('open');
  } else {
    document.getElementById('solved-title').textContent = `Caso ${c.id}: ${c.title} — ${c.concept}`;
    document.getElementById('solved-lesson').innerHTML = c.lesson;
    document.getElementById('solved-overlay').classList.add('open');
  }
}

/* ==========================================================================
   MAPA DOS 20 CASOS
   ========================================================================== */
function openMap(saveHistory = true) {
  navigateTo('map', saveHistory);
  closeAllOverlays();

  const container = document.getElementById('map-arcs-container');
  container.innerHTML = '';
  document.getElementById('map-progress-text').textContent = `${save.completed.length}/20 concluídos • ${save.score} pontos`;
  document.getElementById('btn-unlock-all').textContent = save.unlockedAll ? '✅ Modo Livre Ativo' : '🔓 Desbloquear Todas (Modo Livre)';

  const highestDone = save.completed.length ? Math.max(...save.completed) : 0;

  ARCS.forEach((arcName, arcIdx) => {
    const sec = document.createElement('div');
    sec.className = 'arc-section';
    sec.innerHTML = `<div class="arc-title">${arcName}</div>`;
    const grid = document.createElement('div');
    grid.className = 'cases-grid';

    CASES.filter(c => c.arc === arcIdx).forEach(c => {
      const isDone = save.completed.includes(c.id);
      const isUnlocked = save.unlockedAll || c.id <= highestDone + 1;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `case-card ${isDone ? 'done' : ''} ${!isUnlocked ? 'locked' : ''}`;
      card.innerHTML = `
        <div class="case-num"><span>CASO ${c.id}</span><span>${isDone ? '✓' : (isUnlocked ? '▶' : '🔒')}</span></div>
        <div class="case-name">${c.title}</div>
        <div class="case-concept">${c.concept}</div>
      `;
      if (isUnlocked) card.onclick = () => startCase(c.id - 1);
      grid.appendChild(card);
    });

    sec.appendChild(grid);
    container.appendChild(sec);
  });

  document.getElementById('map-overlay').classList.add('open');
}

function closeAllOverlays() {
  document.querySelectorAll('.overlay').forEach(el => el.classList.remove('open'));
}

/* ==========================================================================
   NAVEGAÇÃO E BOTÃO VOLTAR
   ========================================================================== */
function updateBackButton() {
  const btn = document.getElementById('btn-back-hud');
  if (btn) btn.disabled = state.history.length === 0;
}

function navigateTo(screen, saveHistory = true) {
  if (saveHistory && state.currentScreen && state.currentScreen !== screen) {
    state.history.push(state.currentScreen);
  }
  state.currentScreen = screen;
  updateBackButton();
}

function goBack() {
  if (state.history.length === 0) return;

  const prev = state.history.pop();
  state.currentScreen = prev;
  updateBackButton();
  closeAllOverlays();

  if (prev === 'title') {
    document.getElementById('title-overlay').classList.add('open');
  } else if (prev === 'map') {
    openMap(false);
  } else if (prev === 'investigate') {
    state.step = 'investigate';
    state.selectedClue = null;
    renderStage();
    renderBottomPanel();
    const c = CASES[state.caseIdx];
    say([{ speaker: 'Sistema', type: 'system', text: `De volta à cena de investigação do Caso ${c.id}.` }]);
  } else if (prev === 'confronto') {
    state.step = 'confronto';
    renderStage();
    renderBottomPanel();
    const c = CASES[state.caseIdx];
    const ch = CHARACTERS[c.char];
    say([{ speaker: ch.name, type: 'witness', expr: 'confiante', text: `"${c.statement}"` }]);
  }
}

/* ==========================================================================
   EVENTOS GLOBAIS
   ========================================================================== */
document.getElementById('dialog-container').addEventListener('click', advanceDialog);

document.getElementById('btn-audio').addEventListener('click', (e) => {
  const on = SoundFX.toggle();
  e.currentTarget.textContent = on ? '🔊 Som: ON' : '🔇 Som: OFF';
});

document.getElementById('btn-back-hud').addEventListener('click', goBack);

document.getElementById('btn-start-play').addEventListener('click', () => {
  const nextId = save.completed.length < 20 ? (save.completed.length ? Math.min(20, Math.max(...save.completed) + 1) : 1) : 1;
  startCase(nextId - 1);
});

document.getElementById('btn-open-map').addEventListener('click', () => openMap(true));
document.getElementById('btn-map-hud').addEventListener('click', () => openMap(true));
document.getElementById('btn-solved-map').addEventListener('click', () => openMap(true));
document.getElementById('btn-diploma-map').addEventListener('click', () => openMap(true));

document.getElementById('btn-close-map').addEventListener('click', goBack);

document.getElementById('btn-unlock-all').addEventListener('click', () => {
  save.unlockedAll = true;
  persistSave();
  openMap(false);
});

document.getElementById('btn-next-case').addEventListener('click', () => {
  startCase(Math.min(CASES.length - 1, state.caseIdx + 1), false);
});

document.getElementById('btn-retry-case').addEventListener('click', () => {
  startCase(state.caseIdx, false);
});

updateBackButton();