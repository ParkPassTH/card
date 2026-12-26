/* ==========================================================================
   ไพ่โดเรม่อน — 52-Card Deck Engine, Thai Ruleset, K1-K4 & Circle Rules
   ========================================================================== */

const STORAGE_KEYS = {
  GAME: 'doraemon_card_game_state_v1',
  RULES: 'doraemon_card_custom_rules_v1',
};

const SUITS = [
  { id: 'spade', name: 'โพดำ', color: 'black', symbol: '#suit-spade' },
  { id: 'heart', name: 'โพแดง', color: 'red', symbol: '#suit-heart' },
  { id: 'diamond', name: 'ข้าวหลามตัด', color: 'red', symbol: '#suit-diamond' },
  { id: 'club', name: 'ดอกจิก', color: 'black', symbol: '#suit-club' },
];

const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

const DEFAULT_RULES = {
  A: {
    title: 'โดนคนเดียว',
    description: 'ผู้ที่จั่วได้ไพ่ใบนี้ต้องดื่มเอง 1–2 อึก หรือตามปริมาณที่วงตกลงกันไว้',
  },
  '2': {
    title: 'ดูโอ้',
    description: 'เลือกเพื่อนในวง 1 คนมาร่วมดื่มเป็นเพื่อนกันในตานี้',
  },
  '3': {
    title: 'ทรีโอ้',
    description: 'เลือกเพื่อนในวงอีก 2 คนมาร่วมชะตากรรมดื่มพร้อมกันรวมเป็น 3 คน',
  },
  '4': {
    title: 'เพื่อนฝั่งซ้ายโดน',
    description: 'คนที่นั่งถัดไปทางด้านซ้ายมือของคนจั่วไพ่ต้องเป็นคนดื่ม',
  },
  '5': {
    title: 'เฮฮา โดนทุกคน',
    description: 'ชนแก้วและยกดื่มพร้อมกันทุกคนทั้งวง ไม่มีข้อยกเว้น',
  },
  '6': {
    title: 'เพื่อนฝั่งขวาโดน',
    description: 'คนที่นั่งถัดไปทางด้านขวามือของคนจั่วไพ่ต้องเป็นคนดื่ม',
  },
  '7': {
    title: 'เกมเลข 7',
    description: 'วนกันนับเลขทีละคน ห้ามพูดเลขที่ลงท้ายด้วย 7 หรือเลขที่ 7 หารลงตัว (7, 14, 17, 21...) ใครช้าหรือพลาดต้องดื่ม (หรือเปลี่ยนเป็นดวลปอดลากเสียง)',
  },
  '8': {
    title: 'รีแลกซ์ / บัตรผ่านเข้าห้องน้ำ',
    description: 'พักผ่อนรอดตัวในตานี้ และเก็บสิทธิ์ไว้เป็นบัตรผ่านสำหรับลุกไปเข้าห้องน้ำได้ 1 ครั้ง',
  },
  '9': {
    title: 'มินิเกม',
    description: 'คนจั่วตั้งเกมสั้นๆ ขึ้นมาทันที เช่น เกมหมวดหมู่ (จังหวัด, แบรนด์รถ, ผลไม้) หรือเกมปรบมือ ใครตอบไม่ได้หรือซ้ำต้องดื่ม',
  },
  '10': {
    title: 'ทาแป้ง / บัดดี้',
    description: 'รับบทลงโทษพิเศษตามที่วงตกลง (เช่น ทาแป้งที่หน้า) หรือเลือกจับคู่บัดดี้ 1 คน ถ้าอีกฝ่ายโดนดื่มต้องดื่มตามด้วย',
  },
  J: {
    title: 'เกมจับหน้า',
    description: 'ผู้ถือไพ่ J สามารถแอบทำท่าจับหน้าหรือจับคางเมื่อไหร่ก็ได้ คนอื่นต้องรีบทำตาม คนที่ทำตามเป็นคนสุดท้ายต้องดื่ม',
  },
  Q: {
    title: 'แหม่มเพื่อนไม่คบ',
    description: 'ห้ามใครในวงพูดคุยหรือตอบคำถามกับคนที่ถือไพ่ Q เด็ดขาด หากใครเผลอคุยหรือตอบกลับต้องดื่มทันที',
  },
  K: {
    title: 'กฎเหล็กประจำวง',
    description: 'K ใบที่ 1–3 ให้ตั้งกฎประจำวงขึ้นมาใหม่ 1 ข้อ ส่วนผู้ที่จั่วได้ K ใบที่ 4 (ใบสุดท้าย) ต้องดื่มหมดแก้วทันที',
  },
};

const PRESET_CIRCLE_RULES = [
  'ห้ามพูดคำว่า ครับ / ค่ะ',
  'ต้องหยิบแก้วด้วยมือซ้ายเท่านั้น',
  'ห้ามเรียกชื่อเล่นกันในวง',
  'ห้ามพูดภาษาอังกฤษ',
  'ห้ามถามคำถาม ใครถามดื่ม',
  'ก่อนดื่มต้องสบตาเพื่อนฝั่งตรงข้าม',
];

/* Authentic traditional French-deck pip coordinates [x%, y%, inverted?] */
const PIP_LAYOUTS = {
  '2': [
    [50, 16, false],
    [50, 84, true],
  ],
  '3': [
    [50, 15, false],
    [50, 50, false],
    [50, 85, true],
  ],
  '4': [
    [28, 16, false],
    [72, 16, false],
    [28, 84, true],
    [72, 84, true],
  ],
  '5': [
    [28, 16, false],
    [72, 16, false],
    [50, 50, false],
    [28, 84, true],
    [72, 84, true],
  ],
  '6': [
    [28, 16, false],
    [72, 16, false],
    [28, 50, false],
    [72, 50, false],
    [28, 84, true],
    [72, 84, true],
  ],
  '7': [
    [28, 16, false],
    [72, 16, false],
    [50, 33, false],
    [28, 50, false],
    [72, 50, false],
    [28, 84, true],
    [72, 84, true],
  ],
  '8': [
    [28, 16, false],
    [72, 16, false],
    [50, 33, false],
    [28, 50, false],
    [72, 50, false],
    [50, 67, true],
    [28, 84, true],
    [72, 84, true],
  ],
  '9': [
    [28, 14, false],
    [72, 14, false],
    [28, 38, false],
    [72, 38, false],
    [50, 50, false],
    [28, 62, true],
    [72, 62, true],
    [28, 86, true],
    [72, 86, true],
  ],
  '10': [
    [28, 13, false],
    [72, 13, false],
    [50, 26, false],
    [28, 38, false],
    [72, 38, false],
    [28, 62, true],
    [72, 62, true],
    [50, 74, true],
    [28, 87, true],
    [72, 87, true],
  ],
};

/* ==========================================================================
   State Management
   ========================================================================== */

let rules = loadRules();
let state = loadGameState();
let isEditingRules = false;
let isAnimatingDraw = false;
let toastTimer = null;

function createShuffledDeck() {
  const deck = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({
        id: `${rank}-${suit.id}`,
        rank,
        suitId: suit.id,
        tilt: Number(((Math.random() - 0.5) * 2.4).toFixed(2)),
      });
    }
  }
  // Fisher-Yates shuffle
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function createInitialState(keepCircleRules = false, existingCircleRules = null) {
  return {
    deck: createShuffledDeck(),
    drawn: [],
    noPointingActive: true,
    circleRules: keepCircleRules && Array.isArray(existingCircleRules) ? existingCircleRules : [],
  };
}

function loadRules() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RULES);
    if (!raw) return structuredClone(DEFAULT_RULES);
    const parsed = JSON.parse(raw);
    const merged = structuredClone(DEFAULT_RULES);
    for (const rank of RANKS) {
      if (parsed[rank] && typeof parsed[rank].title === 'string' && typeof parsed[rank].description === 'string') {
        merged[rank] = {
          title: parsed[rank].title.trim() || DEFAULT_RULES[rank].title,
          description: parsed[rank].description.trim() || DEFAULT_RULES[rank].description,
        };
      }
    }
    return merged;
  } catch {
    return structuredClone(DEFAULT_RULES);
  }
}

function saveRules() {
  try {
    localStorage.setItem(STORAGE_KEYS.RULES, JSON.stringify(rules));
  } catch {
    // Ignore storage quota errors
  }
}

function loadGameState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.GAME);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed.deck) || !Array.isArray(parsed.drawn)) {
      return createInitialState();
    }
    if (parsed.deck.length + parsed.drawn.length !== 52) {
      return createInitialState();
    }
    return {
      deck: parsed.deck,
      drawn: parsed.drawn,
      noPointingActive: parsed.noPointingActive !== false,
      circleRules: Array.isArray(parsed.circleRules) ? parsed.circleRules : [],
    };
  } catch {
    return createInitialState();
  }
}

function saveGameState() {
  try {
    localStorage.setItem(STORAGE_KEYS.GAME, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

function getSuit(suitId) {
  return SUITS.find((s) => s.id === suitId) || SUITS[0];
}

function getCurrentCard() {
  return state.drawn.length > 0 ? state.drawn[state.drawn.length - 1] : null;
}

function getKingCount() {
  return state.drawn.filter((card) => card.rank === 'K').length;
}

/* ==========================================================================
   DOM References
   ========================================================================== */

const el = {
  remainingCount: document.getElementById('remainingCount'),
  historyCountBadge: document.getElementById('historyCountBadge'),
  cardStage: document.getElementById('cardStage'),
  cardStackWrap: document.getElementById('cardStackWrap'),
  cardScene: document.getElementById('cardScene'),
  activeCard: document.getElementById('activeCard'),
  cardFrontFace: document.getElementById('cardFrontFace'),
  deckEmptyCard: document.getElementById('deckEmptyCard'),
  emptyReshuffleBtn: document.getElementById('emptyReshuffleBtn'),
  drawBtn: document.getElementById('drawBtn'),
  drawBtnLabel: document.getElementById('drawBtnLabel'),
  drawBtnMeta: document.getElementById('drawBtnMeta'),
  reshuffleBtn: document.getElementById('reshuffleBtn'),

  rulePanel: document.getElementById('rulePanel'),
  ruleCardBadge: document.getElementById('ruleCardBadge'),
  ruleBadgeRank: document.getElementById('ruleBadgeRank'),
  ruleBadgeSuit: document.getElementById('ruleBadgeSuit'),
  ruleTitle: document.getElementById('ruleTitle'),
  ruleDrawIndex: document.getElementById('ruleDrawIndex'),
  ruleDescription: document.getElementById('ruleDescription'),
  ruleKingCallout: document.getElementById('ruleKingCallout'),
  kingCalloutText: document.getElementById('kingCalloutText'),
  quickAddKingRuleBtn: document.getElementById('quickAddKingRuleBtn'),

  mobileCircleRuleSummary: document.getElementById('mobileCircleRuleSummary'),
  kingStatusText: document.getElementById('kingStatusText'),
  kingSlotsNote: document.getElementById('kingSlotsNote'),
  tabletCircleCount: document.getElementById('tabletCircleCount'),
  tabletCircleRulesList: document.getElementById('tabletCircleRulesList'),
  tabletAddRuleForm: document.getElementById('tabletAddRuleForm'),
  tabletRuleInput: document.getElementById('tabletRuleInput'),

  drawerBackdrop: document.getElementById('drawerBackdrop'),
  historyDrawer: document.getElementById('historyDrawer'),
  rulesDrawer: document.getElementById('rulesDrawer'),
  circleRulesDrawer: document.getElementById('circleRulesDrawer'),
  openHistoryBtn: document.getElementById('openHistoryBtn'),
  openRulesBtn: document.getElementById('openRulesBtn'),
  openCircleRulesBtn: document.getElementById('openCircleRulesBtn'),

  historyRemainingMeta: document.getElementById('historyRemainingMeta'),
  historyDrawnMeta: document.getElementById('historyDrawnMeta'),
  rankRemainingGrid: document.getElementById('rankRemainingGrid'),
  historyList: document.getElementById('historyList'),

  toggleEditRulesBtn: document.getElementById('toggleEditRulesBtn'),
  toggleEditRulesLabel: document.getElementById('toggleEditRulesLabel'),
  rulesEditNotice: document.getElementById('rulesEditNotice'),
  resetDefaultRulesBtn: document.getElementById('resetDefaultRulesBtn'),
  allRulesList: document.getElementById('allRulesList'),

  mobileCircleRulesList: document.getElementById('mobileCircleRulesList'),
  mobileAddRuleForm: document.getElementById('mobileAddRuleForm'),
  mobileRuleInput: document.getElementById('mobileRuleInput'),
  presetChips: document.getElementById('presetChips'),

  reshuffleModal: document.getElementById('reshuffleModal'),
  clearRulesOptionRow: document.getElementById('clearRulesOptionRow'),
  clearCustomRulesCheckbox: document.getElementById('clearCustomRulesCheckbox'),
  cancelReshuffleBtn: document.getElementById('cancelReshuffleBtn'),
  confirmReshuffleBtn: document.getElementById('confirmReshuffleBtn'),

  toast: document.getElementById('toast'),
};

/* ==========================================================================
   Playing Card SVG Rendering (Authentic Pips + Custom Geometric Court Art)
   ========================================================================== */

function buildCourtMedallionSVG(rank, suit) {
  const accentGold = '#B68A42';

  if (rank === 'K') {
    return `
      <svg class="court-medallion" viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="52" fill="none" stroke="${accentGold}" stroke-width="1.2" stroke-opacity="0.7"/>
        <circle cx="60" cy="60" r="44" fill="none" stroke="currentColor" stroke-width="1" stroke-opacity="0.22" stroke-dasharray="3 3"/>
        <path d="M28 74h64l5-34-18 14L60 30 41 54 23 40l5 34z" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
        <line x1="30" y1="84" x2="90" y2="84" stroke="${accentGold}" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="60" cy="24" r="3.4" fill="${accentGold}"/>
        <circle cx="23" cy="34" r="2.8" fill="${accentGold}"/>
        <circle cx="97" cy="34" r="2.8" fill="${accentGold}"/>
        <use href="${suit.symbol}" x="49" y="53" width="22" height="22"/>
      </svg>
    `;
  }

  if (rank === 'Q') {
    return `
      <svg class="court-medallion" viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="52" fill="none" stroke="${accentGold}" stroke-width="1.2" stroke-opacity="0.7"/>
        <polygon points="60,14 98,60 60,106 22,60" fill="none" stroke="${accentGold}" stroke-width="1.1" stroke-opacity="0.55"/>
        <path d="M35 76h50l3-24-13 9-15-21-15 21-13-9 3 24z" fill="currentColor" fill-opacity="0.09" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
        <circle cx="60" cy="34" r="3" fill="${accentGold}"/>
        <line x1="40" y1="84" x2="80" y2="84" stroke="${accentGold}" stroke-width="2" stroke-linecap="round"/>
        <use href="${suit.symbol}" x="50" y="54" width="20" height="20"/>
      </svg>
    `;
  }

  // Jack (J) — Geometric heraldic diamond shield & twin blades
  return `
    <svg class="court-medallion" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="52" fill="none" stroke="${accentGold}" stroke-width="1.2" stroke-opacity="0.7"/>
      <path d="M60 18 L92 38 L86 80 L60 102 L34 80 L28 38 Z" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M60 28 L82 42 L77 74 L60 91 L43 74 L38 42 Z" fill="none" stroke="${accentGold}" stroke-width="1.1" stroke-opacity="0.65"/>
      <use href="${suit.symbol}" x="45" y="45" width="30" height="30"/>
    </svg>
  `;
}

function buildCenterArtHTML(rank, suit) {
  if (rank === 'A') {
    return `
      <div class="ace-center">
        <span class="ace-frame" aria-hidden="true"></span>
        <svg class="ace-pip" viewBox="0 0 24 24" aria-hidden="true"><use href="${suit.symbol}"/></svg>
      </div>
    `;
  }

  if (rank === 'J' || rank === 'Q' || rank === 'K') {
    const labelMap = { J: 'Jack', Q: 'Queen', K: 'King' };
    return `
      <div class="court-frame">
        ${buildCourtMedallionSVG(rank, suit)}
        <span class="court-label">${labelMap[rank]}</span>
      </div>
    `;
  }

  const coords = PIP_LAYOUTS[rank] || [];
  const pipsHTML = coords
    .map(
      ([x, y, flipped]) => `
        <span class="pip ${flipped ? 'is-flipped' : ''}" style="left:${x}%;top:${y}%;">
          <svg viewBox="0 0 24 24" aria-hidden="true"><use href="${suit.symbol}"/></svg>
        </span>
      `
    )
    .join('');

  return `<div class="pip-grid">${pipsHTML}</div>`;
}

function renderCardFront(card) {
  const suit = getSuit(card.suitId);
  const isRed = suit.color === 'red';
  const isFinalKing = card.rank === 'K' && getKingCount() === 4;

  el.cardFrontFace.className = `card-face card-front${isRed ? ' is-red' : ''}${isFinalKing ? ' is-king-final' : ''}`;
  el.cardFrontFace.innerHTML = `
    <div class="card-corner">
      <span class="corner-rank">${card.rank}</span>
      <svg class="corner-suit" viewBox="0 0 24 24" aria-hidden="true"><use href="${suit.symbol}"/></svg>
    </div>
    <div class="card-center-art">
      ${buildCenterArtHTML(card.rank, suit)}
    </div>
    <div class="card-corner card-corner-bottom" aria-hidden="true">
      <span class="corner-rank">${card.rank}</span>
      <svg class="corner-suit" viewBox="0 0 24 24"><use href="${suit.symbol}"/></svg>
    </div>
  `;
}

/* ==========================================================================
   Rendering UI State
   ========================================================================== */

function renderDeckEdgeThickness() {
  const remaining = state.deck.length;
  const visibleLayers = remaining === 0 ? 0 : Math.min(5, Math.ceil(remaining / 10));
  const layers = el.cardStackWrap.querySelectorAll('.edge-layer');
  layers.forEach((layer, idx) => {
    // DOM order is edge-5 (bottom) -> edge-1 (top), so invert index
    const layerRank = layers.length - idx;
    layer.classList.toggle('is-hidden', layerRank > visibleLayers);
  });
}

function renderKingTrackers() {
  const kingCount = getKingCount();
  const containers = document.querySelectorAll('[data-king-seals]');

  containers.forEach((container) => {
    const isTabletGrid = container.classList.contains('king-slots-grid');
    let html = '';
    for (let i = 1; i <= 4; i += 1) {
      const drawn = i <= kingCount;
      const isFinal = drawn && i === 4;
      const cls = `king-seal${drawn ? ' is-drawn' : ''}${isFinal ? ' is-final' : ''}`;
      const iconId = drawn ? '#icon-crown-solid' : '#icon-crown';
      html += `
        <span class="${cls}" title="ไพ่ K ใบที่ ${i}${drawn ? ' (ออกแล้ว)' : ' (ยังไม่ออก)'}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><use href="${iconId}"/></svg>
          ${isTabletGrid ? `<span>K${i}</span>` : ''}
        </span>
      `;
    }
    container.innerHTML = html;
  });

  if (kingCount === 0) {
    el.kingStatusText.textContent = 'ยังไม่ออก · เหลือ 4 ใบ';
    el.kingSlotsNote.textContent = 'K ใบที่ 1–3 ตั้งกฎประจำวง · K ใบที่ 4 ดื่มหมดแก้วทันที';
  } else if (kingCount < 4) {
    el.kingStatusText.textContent = `ออกแล้ว ${kingCount} / 4 ใบ`;
    el.kingSlotsNote.textContent = `เหลือ K อีก ${4 - kingCount} ใบก่อนถึง K ใบสุดท้าย (ดื่มหมดแก้ว)`;
  } else {
    el.kingStatusText.textContent = 'ครบทั้ง 4 ใบแล้ว';
    el.kingSlotsNote.textContent = 'K ใบที่ 4 ออกแล้วในสำรับนี้';
  }
}

function renderCircleRules() {
  const activeCount = (state.noPointingActive ? 1 : 0) + state.circleRules.length;
  el.tabletCircleCount.textContent = `ใช้งาน ${activeCount} กฎ`;

  if (state.circleRules.length === 0) {
    el.mobileCircleRuleSummary.textContent = state.noPointingActive
      ? 'กฎประจำวง · ห้ามชี้นิ้ว'
      : 'กฎประจำวง · ยังไม่ตั้งกฎ';
  } else {
    el.mobileCircleRuleSummary.textContent = `กฎประจำวง · ${activeCount} ข้อ`;
  }

  const buildListHTML = () => {
    const standingHTML = `
      <div class="circle-rule-item is-standing ${state.noPointingActive ? '' : 'is-disabled'}">
        <div class="circle-rule-main">
          <svg class="icon icon-sm circle-rule-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-ban"/></svg>
          <span class="circle-rule-text">ห้ามชี้นิ้วเด็ดขาด ใครเผลอชี้นิ้วใส่เพื่อนดื่มทันที</span>
        </div>
        <button type="button" class="circle-rule-tag" data-toggle-nopoint>
          ${state.noPointingActive ? 'เปิดอยู่' : 'ปิดไว้'}
        </button>
      </div>
    `;

    const customHTML = state.circleRules
      .map(
        (rule, idx) => `
          <div class="circle-rule-item">
            <div class="circle-rule-main">
              <svg class="icon icon-sm circle-rule-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-crown"/></svg>
              <span class="circle-rule-text">${escapeHTML(rule.text)}</span>
            </div>
            <button type="button" class="rule-item-btn" data-delete-circle-rule="${idx}" aria-label="ลบกฎข้อนี้">
              <svg class="icon icon-sm" viewBox="0 0 24 24"><use href="#icon-trash"/></svg>
            </button>
          </div>
        `
      )
      .join('');

    return standingHTML + customHTML;
  };

  const html = buildListHTML();
  el.tabletCircleRulesList.innerHTML = html;
  el.mobileCircleRulesList.innerHTML = html;
}

function renderRulePanel() {
  const current = getCurrentCard();
  const drawnCount = state.drawn.length;

  el.rulePanel.classList.remove('is-king-final', 'is-relax');
  el.ruleKingCallout.hidden = true;

  if (!current) {
    el.ruleCardBadge.hidden = true;
    el.ruleTitle.textContent = 'พร้อมเปิดไพ่ในวง';
    el.ruleDrawIndex.textContent = 'ใบที่ 0 / 52';
    el.ruleDescription.textContent =
      'แตะที่กองไพ่หรือกดปุ่มด้านล่างเพื่อจั่วไพ่ทีละใบ พร้อมกฎเหล็กประจำวง “ห้ามชี้นิ้วเด็ดขาด” ใครเผลอชี้นิ้วใส่เพื่อนปรับดื่มทันที';
    return;
  }

  const suit = getSuit(current.suitId);
  const rankRule = rules[current.rank] || DEFAULT_RULES[current.rank];

  el.ruleCardBadge.hidden = false;
  el.ruleCardBadge.classList.toggle('is-red', suit.color === 'red');
  el.ruleBadgeRank.textContent = current.rank;
  el.ruleBadgeSuit.innerHTML = `<use href="${suit.symbol}"/>`;

  el.ruleDrawIndex.textContent = `ใบที่ ${drawnCount} / 52`;
  el.ruleTitle.textContent = rankRule.title;
  el.ruleDescription.textContent = rankRule.description;

  if (current.rank === '8') {
    el.rulePanel.classList.add('is-relax');
  }

  if (current.rank === 'K') {
    const kingNum = getKingCount();
    el.ruleKingCallout.hidden = false;
    if (kingNum < 4) {
      el.kingCalloutText.textContent = `ไพ่ K ใบที่ ${kingNum} จาก 4 · ตั้งกฎใหม่ให้วงได้เลย`;
      el.quickAddKingRuleBtn.hidden = false;
    } else {
      el.rulePanel.classList.add('is-king-final');
      el.kingCalloutText.textContent = 'ไพ่ K ใบที่ 4 (ใบสุดท้าย) · ผู้จั่วดื่มหมดแก้วทันที';
      el.quickAddKingRuleBtn.hidden = true;
    }
  }
}

function renderStageAndButtons() {
  const remaining = state.deck.length;
  const drawnCount = state.drawn.length;
  const current = getCurrentCard();
  const isEmpty = remaining === 0 && drawnCount === 52;

  el.remainingCount.textContent = String(remaining);

  if (drawnCount > 0) {
    el.historyCountBadge.hidden = false;
    el.historyCountBadge.textContent = String(drawnCount);
  } else {
    el.historyCountBadge.hidden = true;
  }

  renderDeckEdgeThickness();

  if (isEmpty && !el.deckEmptyCard.hidden) {
    // Already showing empty overlay after final card dismissed
    el.drawBtnLabel.textContent = 'สับสำรับใหม่';
    el.drawBtnMeta.textContent = 'ครบ 52 ใบ';
    el.cardStackWrap.classList.add('is-empty');
    return;
  }

  el.cardStackWrap.classList.remove('is-empty');

  if (!current) {
    el.deckEmptyCard.hidden = true;
    el.activeCard.classList.remove('is-revealed', 'is-dealing');
    el.activeCard.style.setProperty('--card-tilt', '0deg');
    el.drawBtnLabel.textContent = 'จั่วใบแรก';
    el.drawBtnMeta.textContent = '52 ใบ';
    el.cardStage.setAttribute('aria-label', 'แตะเพื่อจั่วไพ่ใบแรก');
  } else {
    renderCardFront(current);
    el.activeCard.style.setProperty('--card-tilt', `${current.tilt}deg`);
    el.activeCard.classList.add('is-revealed');

    if (remaining === 0) {
      el.drawBtnLabel.textContent = 'จบสำรับนี้ · สับใหม่';
      el.drawBtnMeta.textContent = 'ใบสุดท้าย';
      el.cardStage.setAttribute('aria-label', 'ไพ่ใบสุดท้ายของสำรับ แตะเพื่อจบสำรับและสับใหม่');
    } else {
      el.drawBtnLabel.textContent = 'จั่วไพ่ใบถัดไป';
      el.drawBtnMeta.textContent = `เหลือ ${remaining} ใบ`;
      el.cardStage.setAttribute('aria-label', `ไพ่ปัจจุบัน ${current.rank} ${getSuit(current.suitId).name} แตะเพื่อจั่วใบถัดไป`);
    }
  }
}

function renderHistoryDrawer() {
  const remaining = state.deck.length;
  const drawnCount = state.drawn.length;

  el.historyRemainingMeta.textContent = `เหลือ ${remaining} / 52 ใบ`;
  el.historyDrawnMeta.textContent = `${drawnCount} ใบ`;

  // Remaining count by rank
  const remainingByRank = {};
  for (const rank of RANKS) remainingByRank[rank] = 0;
  for (const card of state.deck) {
    remainingByRank[card.rank] += 1;
  }

  el.rankRemainingGrid.innerHTML = RANKS.map((rank) => {
    const left = remainingByRank[rank];
    let dots = '';
    for (let i = 0; i < 4; i += 1) {
      dots += `<span class="rank-pip-dot ${i >= left ? 'is-spent' : ''}"></span>`;
    }
    return `
      <div class="rank-cell ${left === 0 ? 'is-empty' : ''}" title="ไพ่ ${rank} เหลือ ${left} จาก 4 ใบ">
        <span class="rank-cell-label">${rank}</span>
        <div class="rank-pips-row">${dots}</div>
      </div>
    `;
  }).join('');

  if (drawnCount === 0) {
    el.historyList.innerHTML = `<div class="history-empty">ยังไม่ได้จั่วไพ่ในสำรับนี้</div>`;
    return;
  }

  el.historyList.innerHTML = state.drawn
    .slice()
    .reverse()
    .map((card, revIdx) => {
      const orderNum = drawnCount - revIdx;
      const suit = getSuit(card.suitId);
      const isRed = suit.color === 'red';
      const ruleTitle = (rules[card.rank] || DEFAULT_RULES[card.rank]).title;
      return `
        <div class="history-row">
          <span class="history-num">#${orderNum}</span>
          <span class="mini-card-chip ${isRed ? 'is-red' : ''}">
            <span>${card.rank}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><use href="${suit.symbol}"/></svg>
          </span>
          <span class="history-rule-name">${escapeHTML(ruleTitle)}</span>
        </div>
      `;
    })
    .join('');
}

function renderRulesDrawer() {
  const current = getCurrentCard();
  el.toggleEditRulesBtn.classList.toggle('is-active', isEditingRules);
  el.toggleEditRulesLabel.textContent = isEditingRules ? 'เสร็จสิ้น' : 'แก้ไขกติกา';
  el.rulesEditNotice.hidden = !isEditingRules;

  el.allRulesList.innerHTML = RANKS.map((rank) => {
    const rule = rules[rank] || DEFAULT_RULES[rank];
    const isCurrent = current && current.rank === rank;
    const isAccent = rank === 'A' || rank === 'K' || rank === 'Q';

    if (isEditingRules) {
      return `
        <div class="rule-ref-item ${isCurrent ? 'is-current' : ''}">
          <div class="rule-ref-rank ${isAccent ? 'is-accent' : ''}">${rank}</div>
          <div class="rule-ref-content">
            <input
              type="text"
              class="rule-edit-title"
              data-edit-rank="${rank}"
              data-edit-field="title"
              value="${escapeAttr(rule.title)}"
              maxlength="48"
              aria-label="ชื่อกติกาของไพ่ ${rank}"
            >
            <textarea
              class="rule-edit-desc"
              data-edit-rank="${rank}"
              data-edit-field="description"
              maxlength="240"
              aria-label="รายละเอียดกติกาของไพ่ ${rank}"
            >${escapeHTML(rule.description)}</textarea>
          </div>
        </div>
      `;
    }

    return `
      <div class="rule-ref-item ${isCurrent ? 'is-current' : ''}">
        <div class="rule-ref-rank ${isAccent ? 'is-accent' : ''}">${rank}</div>
        <div class="rule-ref-content">
          <h4 class="rule-ref-title">${escapeHTML(rule.title)}</h4>
          <p class="rule-ref-desc">${escapeHTML(rule.description)}</p>
        </div>
      </div>
    `;
  }).join('');
}

function renderPresetChips() {
  el.presetChips.innerHTML = PRESET_CIRCLE_RULES.map(
    (text) => `<button type="button" class="preset-chip" data-preset-rule="${escapeAttr(text)}">+ ${escapeHTML(text)}</button>`
  ).join('');
}

function renderAll() {
  renderStageAndButtons();
  renderRulePanel();
  renderKingTrackers();
  renderCircleRules();
}

/* ==========================================================================
   Core Gameplay Actions
   ========================================================================== */

function drawNextCard() {
  if (isAnimatingDraw) return;

  // If all 52 cards were drawn
  if (state.deck.length === 0) {
    if (el.deckEmptyCard.hidden) {
      el.deckEmptyCard.hidden = false;
      el.cardStackWrap.classList.add('is-empty');
      el.drawBtnLabel.textContent = 'สับสำรับใหม่';
      el.drawBtnMeta.textContent = 'ครบ 52 ใบ';
    } else {
      openReshuffleModal();
    }
    return;
  }

  const nextCard = state.deck.pop();
  const isFirstCard = state.drawn.length === 0;
  state.drawn.push(nextCard);
  saveGameState();

  isAnimatingDraw = true;
  el.deckEmptyCard.hidden = true;

  if (isFirstCard) {
    renderAll();
    window.setTimeout(() => {
      isAnimatingDraw = false;
    }, 340);
  } else {
    el.activeCard.classList.remove('is-dealing');
    renderAll();
    // Force reflow to replay crisp deal animation
    void el.activeCard.offsetWidth;
    el.activeCard.classList.add('is-dealing');
    window.setTimeout(() => {
      isAnimatingDraw = false;
    }, 280);
  }

  if (!el.historyDrawer.hidden) {
    renderHistoryDrawer();
  }
}

function performReshuffle(clearCustomCircleRules) {
  state = createInitialState(!clearCustomCircleRules, state.circleRules);
  saveGameState();
  el.deckEmptyCard.hidden = true;
  renderAll();
  closeReshuffleModal();
  showToast('สับสำรับใหม่ครบ 52 ใบเรียบร้อย');
}

function addCircleRule(text) {
  const cleaned = text.trim();
  if (!cleaned) return;
  state.circleRules.unshift({ id: Date.now(), text: cleaned });
  saveGameState();
  renderCircleRules();
  showToast('เพิ่มกฎประจำวงแล้ว');
}

function deleteCircleRule(index) {
  if (index < 0 || index >= state.circleRules.length) return;
  state.circleRules.splice(index, 1);
  saveGameState();
  renderCircleRules();
}

function toggleNoPointingRule() {
  state.noPointingActive = !state.noPointingActive;
  saveGameState();
  renderCircleRules();
}

/* ==========================================================================
   Drawers, Modals & Toast Helpers
   ========================================================================== */

let activeDrawer = null;

function openDrawer(drawerEl) {
  if (activeDrawer && activeDrawer !== drawerEl) {
    activeDrawer.classList.remove('is-open');
    activeDrawer.hidden = true;
  }

  activeDrawer = drawerEl;

  if (drawerEl === el.historyDrawer) renderHistoryDrawer();
  if (drawerEl === el.rulesDrawer) renderRulesDrawer();
  if (drawerEl === el.circleRulesDrawer) {
    renderKingTrackers();
    renderCircleRules();
  }

  el.drawerBackdrop.hidden = false;
  drawerEl.hidden = false;

  requestAnimationFrame(() => {
    el.drawerBackdrop.classList.add('is-open');
    drawerEl.classList.add('is-open');
  });
}

function closeAllDrawers() {
  if (!activeDrawer) return;
  const closing = activeDrawer;
  activeDrawer = null;
  el.drawerBackdrop.classList.remove('is-open');
  closing.classList.remove('is-open');

  window.setTimeout(() => {
    if (!activeDrawer) {
      el.drawerBackdrop.hidden = true;
    }
    closing.hidden = true;
  }, 260);
}

function openReshuffleModal() {
  // If no cards drawn yet, reshuffle immediately without interrupting
  if (state.drawn.length === 0) {
    performReshuffle(false);
    return;
  }
  el.clearRulesOptionRow.hidden = state.circleRules.length === 0;
  el.clearCustomRulesCheckbox.checked = state.circleRules.length > 0;
  el.reshuffleModal.hidden = false;
  el.confirmReshuffleBtn.focus();
}

function closeReshuffleModal() {
  el.reshuffleModal.hidden = true;
}

function showToast(message) {
  el.toast.textContent = message;
  el.toast.hidden = false;
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    el.toast.hidden = true;
  }, 2100);
}

function escapeHTML(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeAttr(str) {
  return escapeHTML(str);
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */

el.cardStage.addEventListener('click', (e) => {
  if (e.target.closest('button')) return;
  drawNextCard();
});

el.cardStage.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    drawNextCard();
  }
});

el.drawBtn.addEventListener('click', () => drawNextCard());
el.reshuffleBtn.addEventListener('click', () => openReshuffleModal());
el.emptyReshuffleBtn.addEventListener('click', () => openReshuffleModal());

el.openHistoryBtn.addEventListener('click', () => openDrawer(el.historyDrawer));
el.openRulesBtn.addEventListener('click', () => openDrawer(el.rulesDrawer));
el.openCircleRulesBtn.addEventListener('click', () => openDrawer(el.circleRulesDrawer));

el.quickAddKingRuleBtn.addEventListener('click', () => {
  if (window.matchMedia('(min-width: 768px)').matches) {
    el.tabletRuleInput.focus();
    el.tabletRuleInput.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  } else {
    openDrawer(el.circleRulesDrawer);
    window.setTimeout(() => el.mobileRuleInput.focus(), 280);
  }
});

// Close drawers
el.drawerBackdrop.addEventListener('click', closeAllDrawers);
document.querySelectorAll('[data-close-drawer]').forEach((btn) => {
  btn.addEventListener('click', closeAllDrawers);
});

// Reshuffle modal
el.cancelReshuffleBtn.addEventListener('click', closeReshuffleModal);
el.reshuffleModal.addEventListener('click', (e) => {
  if (e.target === el.reshuffleModal) closeReshuffleModal();
});
el.confirmReshuffleBtn.addEventListener('click', () => {
  const shouldClearRules = state.circleRules.length > 0 && el.clearCustomRulesCheckbox.checked;
  performReshuffle(shouldClearRules);
});

// Circle rules forms
el.tabletAddRuleForm.addEventListener('submit', (e) => {
  e.preventDefault();
  addCircleRule(el.tabletRuleInput.value);
  el.tabletRuleInput.value = '';
});

el.mobileAddRuleForm.addEventListener('submit', (e) => {
  e.preventDefault();
  addCircleRule(el.mobileRuleInput.value);
  el.mobileRuleInput.value = '';
});

// Delegate circle-rule actions (delete / toggle no-pointing)
[el.tabletCircleRulesList, el.mobileCircleRulesList].forEach((listEl) => {
  listEl.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('[data-toggle-nopoint]');
    if (toggleBtn) {
      toggleNoPointingRule();
      return;
    }
    const delBtn = e.target.closest('[data-delete-circle-rule]');
    if (delBtn) {
      deleteCircleRule(Number(delBtn.dataset.deleteCircleRule));
    }
  });
});

// Preset circle rules
el.presetChips.addEventListener('click', (e) => {
  const chip = e.target.closest('[data-preset-rule]');
  if (!chip) return;
  addCircleRule(chip.dataset.presetRule);
});

// Rules editor toggle & live save
el.toggleEditRulesBtn.addEventListener('click', () => {
  isEditingRules = !isEditingRules;
  renderRulesDrawer();
  if (!isEditingRules) {
    renderRulePanel();
    showToast('บันทึกกติกาเรียบร้อย');
  }
});

el.allRulesList.addEventListener('input', (e) => {
  const target = e.target;
  const rank = target.dataset.editRank;
  const field = target.dataset.editField;
  if (!rank || !field || !rules[rank]) return;
  rules[rank][field] = target.value;
  saveRules();
  renderRulePanel();
});

el.resetDefaultRulesBtn.addEventListener('click', () => {
  rules = structuredClone(DEFAULT_RULES);
  saveRules();
  renderRulesDrawer();
  renderRulePanel();
  showToast('คืนค่ากติกาเริ่มต้นครบทั้ง 13 ใบแล้ว');
});

// Keyboard shortcuts for iPad keyboard / desktop
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea')) return;

  if (e.key === 'Escape') {
    if (!el.reshuffleModal.hidden) closeReshuffleModal();
    else closeAllDrawers();
    return;
  }

  if (!el.reshuffleModal.hidden || activeDrawer) return;

  if (e.code === 'Space') {
    e.preventDefault();
    drawNextCard();
  } else if (e.key.toLowerCase() === 'h') {
    openDrawer(el.historyDrawer);
  } else if (e.key.toLowerCase() === 'g') {
    openDrawer(el.rulesDrawer);
  } else if (e.key.toLowerCase() === 'r') {
    openReshuffleModal();
  }
});

/* ==========================================================================
   Init
   ========================================================================== */

renderPresetChips();
renderAll();
