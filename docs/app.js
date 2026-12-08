/* ==========================================================================
   =LOVE RPG Watchface v1.0.0 — 1:1 Pure-DOM 480x480 Real Asset Simulator
   ZERO hand-drawn Canvas sprites: 100% real PNGs from public/assets/
   placed at the EXACT (x, y, w, h) coordinates from watchface/index.js
   ========================================================================== */

(function () {
  'use strict';

  const ASSET = './public/assets';

  // --------------------------------------------------------------------------
  // 1. OFFICIAL 10 =LOVE MEMBERS (1:1 synced with src/game-core.js)
  // --------------------------------------------------------------------------
  const MEMBERS = [
    {
      id: 'shoko', code: '0709', name: 'SHOKO', jp: '瀧脇笙古',
      className: 'ATHLETE CHEF', critShout: 'MARATHON BUFF!',
      shortWeapon: 'HAMMER/PIPE', color: '#facc15',
      hairLabel: '亮金橘棕', hairHex: '#B5743B',
      stats: { atk: 200, def: 400, spd: 700, sta: 900, bres: 350 },
    },
    {
      id: 'maika', code: '0121', name: 'MAIKA', jp: '佐々木舞香',
      className: 'ENERGY-SAVING LEGEND STAR', critShout: 'AWAKEN!',
      shortWeapon: 'WHITE BEAR', color: '#e2e8f0',
      hairLabel: '純黑盤髮', hairHex: '#1D1E24',
      stats: { atk: 800, def: 300, spd: 700, sta: 400, bres: 350 },
    },
    {
      id: 'iori', code: '0426', name: 'IORI', jp: '野口衣織',
      className: '2D BRAIN & SUMMONER', critShout: 'TRUE POWER!!',
      shortWeapon: 'CHAINSAW', color: '#c084fc',
      hairLabel: '冷調純黑高馬尾', hairHex: '#181920',
      stats: { atk: 800, def: 300, spd: 700, sta: 400, bres: 350 },
    },
    {
      id: 'emiri', code: '0315', name: 'EMIRI', jp: '大谷映美里',
      className: 'BEAUTY BERSERKER', critShout: 'RAMEN HEAL!',
      shortWeapon: 'GIANT HAMMER', color: '#f9a8d4',
      hairLabel: '焦糖奶茶棕', hairHex: '#A86E42',
      stats: { atk: 300, def: 700, spd: 500, sta: 450, bres: 600 },
    },
    {
      id: 'hitomi', code: '0119', name: 'HITOMI', jp: '髙松瞳',
      className: 'SUNSHINE LEADER', critShout: 'SPOTLIGHT ON!',
      shortWeapon: 'BOW & ARROW', color: '#f87171',
      hairLabel: '深紅栗棕', hairHex: '#6B2D1F',
      stats: { atk: 800, def: 400, spd: 600, sta: 400, bres: 350 },
    },
    {
      id: 'hana', code: '0204', name: 'HANA', jp: '大場花菜',
      className: 'SNIPER ILLUSTRATOR', critShout: 'KAWAII!',
      shortWeapon: 'RIFLE', color: '#fb923c',
      hairLabel: '亮赤銅紅棕', hairHex: '#823B24',
      stats: { atk: 700, def: 250, spd: 500, sta: 550, bres: 550 },
    },
    {
      id: 'kiara', code: '1126', name: 'KIARA', jp: '齋藤樹愛羅',
      className: 'GAMER BABY', critShout: 'BARRIER!',
      shortWeapon: 'WHITE BOUQUET', color: '#f472b6',
      hairLabel: '櫻花粉螺旋雙馬尾', hairHex: '#EA8CA8',
      stats: { atk: 1200, def: 150, spd: 500, sta: 450, bres: 250 },
    },
    {
      id: 'sana', code: '0803', name: 'SANA', jp: '諸橋沙夏',
      className: 'DRAMATIC DIVA', critShout: 'DIVA BUFF!',
      shortWeapon: 'GIANT HAMMER', color: '#4ade80',
      hairLabel: '深可可長捲髮', hairHex: '#4A3126',
      stats: { atk: 650, def: 650, spd: 400, sta: 300, bres: 550 },
    },
    {
      id: 'anna', code: '1130', name: 'ANNA', jp: '山本杏奈',
      className: 'SMALL COMMANDER', critShout: 'LIVE REPORT!',
      shortWeapon: 'MEGAPHONE', color: '#60a5fa',
      hairLabel: '極深胡桃棕', hairHex: '#3B261E',
      stats: { atk: 150, def: 750, spd: 800, sta: 500, bres: 250 },
    },
    {
      id: 'risa', code: '0811', name: 'RISA', jp: '音嶋莉沙',
      className: 'OJOU-SAMA DETECTIVE', critShout: 'INTEL LOCK!',
      shortWeapon: 'WHITE BEAR', color: '#67e8f9',
      hairLabel: '深巧克力棕', hairHex: '#47271E',
      stats: { atk: 250, def: 950, spd: 250, sta: 250, bres: 850 },
    },
  ];

  const DEX_CATALOG = [
    ...MEMBERS.map((m, i) => ({ num: i + 1, icon: `${ASSET}/weapons/w16_${m.id}.png`, label: `${m.name} ${m.shortWeapon}`, hint: 'HINT: DAILY MILESTONE DROP' })),
    { num: 11, icon: `${ASSET}/dex/dex_11.png`, label: 'WHITE BEAR', hint: 'HINT: DEFEAT S1-S5 BEAR' },
    { num: 12, icon: `${ASSET}/dex/dex_12.png`, label: 'RAGE BEAR', hint: 'HINT: EX-RAGE (6000+ STEPS)' },
    { num: 13, icon: `${ASSET}/dex/dex_13.png`, label: 'CHARM BEAR', hint: 'HINT: EX-CHARM (NIGHT / STRESS)' },
    { num: 14, icon: `${ASSET}/dex/dex_14.png`, label: 'KING BEAR', hint: 'HINT: DEFEAT #10 EX-KING' },
    { num: 15, icon: `${ASSET}/dex/dex_15.png`, label: 'PEACE BEAR', hint: 'HINT: REACH 15 KILLS (PEACE)' },
    { num: 16, icon: `${ASSET}/dex/dex_16.png`, label: 'WHITE FLAG', hint: 'HINT: MV SECRET PROP DROP' },
    { num: 17, icon: `${ASSET}/dex/dex_17.png`, label: 'SAILOR BOW', hint: 'HINT: MV SECRET PROP DROP' },
    { num: 18, icon: `${ASSET}/dex/dex_18.png`, label: 'CLOUD TEACUP', hint: 'HINT: MV SECRET PROP DROP' },
    { num: 19, icon: `${ASSET}/dex/dex_19.png`, label: 'BEAR CANNON', hint: 'HINT: MV SECRET PROP DROP' },
    { num: 20, icon: `${ASSET}/dex/dex_20.png`, label: 'PINK TORCH', hint: 'HINT: MV SECRET PROP DROP' },
  ];

  // Exact constants from watchface/index.js
  const MEMBER_BASE_X = 201;
  const MEMBER_LUNGE_X = 229;
  const MEMBER_RECOIL_X = 195;
  const BOSS_BASE_X = 319;
  const BOSS_LUNGE_X = 299;
  const CARRIAGE_BASE_Y = 336;
  const SHIFT_3X3 = [
    [-6, -6], [0, -6], [6, -6],
    [-6, 0],  [0, 0],  [6, 0],
    [-6, 6],  [0, 6],  [6, 6],
  ];

  // --------------------------------------------------------------------------
  // 2. SIMULATOR STATE
  // --------------------------------------------------------------------------
  const state = {
    memberIdx: 0,
    autoDeploy: false,
    scene: 'day', // 'day' | 'night' | 'ending'
    outfit: 'white', // 'white' | 'sailor' | 'stage'
    steps: 6420,
    score: 82,
    hr: 96,
    bat: 84,
    hrv: 66,
    bossHp: 100,
    chargeStacks: 5,
    defeatedBosses: 3,
    stageNum: 4,
    isExMode: false,
    forceLateNightCharm: false,
    milestone10kTriggered: false,
    peaceChallengeOverride: false,
    peaceTreatyTriggeredToday: false,
    lastHpBoxClickMs: 0,
    highestClassRankToday: 3,
    collectedSet: new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]),
    pendingEndingBg: false,
    lowBattery: false,
    aodMode: false,
    aodShiftIdx: 4,
    memberFrame: 0,
    bossFrame: 0,
    lastMemberClickMs: 0,
    lastCardClickMs: 0,
    timers: {},
  };

  function schedule(key, fn, ms) {
    if (state.timers[key]) clearTimeout(state.timers[key]);
    state.timers[key] = setTimeout(() => {
      state.timers[key] = null;
      fn();
    }, ms);
  }

  function getDisplayedMember() {
    return state.lowBattery ? MEMBERS[1] : MEMBERS[state.memberIdx];
  }

  function evaluateClassRank() {
    const isEx = state.isExMode || state.defeatedBosses >= 5;
    const hasFullDex = state.collectedSet.size >= 20;
    if (state.steps >= 10000 && (state.score >= 80 || isEx)) {
      return { rank: 5, tag: '★MAX', color: '#ffd54f', mult: 2.0, isGoldDmg: true };
    }
    if (state.steps >= 10000 || isEx) {
      return { rank: 4, tag: 'Lv.4', color: '#c77dff', mult: 1.5, isGoldDmg: false };
    }
    if (state.steps >= 6000 || state.defeatedBosses >= 3) {
      return { rank: 3, tag: 'Lv.3', color: '#ff7eb3', mult: 1.3, isGoldDmg: false };
    }
    if (state.steps >= 3000 || state.defeatedBosses >= 1 || hasFullDex) {
      return { rank: 2, tag: 'Lv.2', color: '#69f0ae', mult: 1.15, isGoldDmg: false };
    }
    return { rank: 1, tag: 'Lv.1', color: '#7cc4ff', mult: 1.0, isGoldDmg: false };
  }

  function resolveBearBranch() {
    const defeated = state.defeatedBosses;
    const currentNum = defeated + 1;
    if (defeated >= 15 && !state.peaceChallengeOverride) {
      return { mode: 'peace', spritePrefix: 'bear_peace', currentNum, title: 'PEACE ♥', hudTag: `♥${defeated}`, borderHex: '#ff7eb3', critBonus: 1.0, counterType: null, isKing: false, isPeace: true };
    }
    if (currentNum >= 10 && currentNum % 10 === 0) {
      return { mode: 'king', spritePrefix: 'bear_king', currentNum, title: `KING #${currentNum}`, hudTag: `K${currentNum}`, borderHex: '#ffd54f', critBonus: 1.0, counterType: 'counter', isKing: true, isPeace: false };
    }
    if (currentNum > 5) {
      const isLateNight = state.forceLateNightCharm || state.scene === 'night';
      const isRage = !isLateNight && (state.steps >= 6000 || state.hr >= 100);
      if (isRage) {
        return { mode: 'rage', spritePrefix: 'bear_rage', currentNum, title: `EX-RAGE #${currentNum}`, hudTag: `#${currentNum}`, borderHex: '#ff5252', critBonus: 1.2, counterType: 'counter', isKing: false, isPeace: false };
      }
      return { mode: 'charm', spritePrefix: 'bear_charm', currentNum, title: `EX-CHARM #${currentNum}`, hudTag: `#${currentNum}`, borderHex: '#d580ff', critBonus: 1.0, counterType: 'charm', isKing: false, isPeace: false };
    }
    return { mode: 'normal', spritePrefix: 'bear', currentNum, title: 'HP', hudTag: `S${currentNum}`, borderHex: '#b4b0d4', critBonus: 1.0, counterType: 'counter', isKing: false, isPeace: false };
  }

  // --------------------------------------------------------------------------
  // 3. DOM BUILDER HELPERS (1:1 absolute pixel positioning inside 480x480)
  // --------------------------------------------------------------------------
  const wfRoot = document.getElementById('wfRoot');
  const screenWrap = document.getElementById('watchScreenWrap');

  function elImg(parent, src, x, y, w, h, clickable) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    img.draggable = false;
    img.className = clickable ? 'wf-img wf-clickable' : 'wf-img';
    img.style.left = `${x}px`;
    img.style.top = `${y}px`;
    if (w !== undefined) img.style.width = `${w}px`;
    if (h !== undefined) img.style.height = `${h}px`;
    parent.appendChild(img);
    return img;
  }

  function elBox(parent, x, y, w, h, radius, bgColor, clickable) {
    const d = document.createElement('div');
    d.className = clickable ? 'wf-abs wf-clickable' : 'wf-abs';
    d.style.left = `${x}px`;
    d.style.top = `${y}px`;
    d.style.width = `${w}px`;
    d.style.height = `${h}px`;
    if (radius) d.style.borderRadius = `${radius}px`;
    if (bgColor) d.style.backgroundColor = bgColor;
    parent.appendChild(d);
    return d;
  }

  function elText(parent, x, y, w, h, size, color, alignH, text, clickable) {
    const d = document.createElement('div');
    d.className = `wf-text wf-text--${alignH || 'center'}${clickable ? ' wf-clickable' : ''}`;
    d.style.left = `${x}px`;
    d.style.top = `${y}px`;
    d.style.width = `${w}px`;
    d.style.height = `${h}px`;
    d.style.fontSize = `${size}px`;
    d.style.color = color;
    d.textContent = text || '';
    parent.appendChild(d);
    return d;
  }

  function createDiscreteBarDOM(parent, x0, y0, count, blockW, blockH, gap, onColor, offColor, clickable) {
    const blocks = [];
    for (let i = 0; i < count; i += 1) {
      const bx = x0 + i * (blockW + gap);
      const b = elBox(parent, bx, y0, blockW, blockH, 2, offColor, clickable);
      blocks.push(b);
    }
    return {
      blocks,
      setFilled(n) {
        const clamped = Math.max(0, Math.min(count, n));
        for (let i = 0; i < count; i += 1) {
          blocks[i].style.backgroundColor = i < clamped ? onColor : offColor;
        }
      },
    };
  }

  // Responsive 1:1 concentric scaling for mobile/tablet so 480x480 fills the circle edge-to-edge
  function updateWatchScale() {
    if (!screenWrap || !wfRoot) return;
    const size = screenWrap.clientWidth;
    if (size > 0) {
      wfRoot.style.transform = `scale(${size / 480})`;
    }
  }
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(updateWatchScale).observe(screenWrap);
  }
  window.addEventListener('resize', updateWatchScale);
  requestAnimationFrame(updateWatchScale);

  // Desktop / Mobile View Mode Switcher (auto-detect on first visit, persists in localStorage)
  const VIEW_MODE_KEY = 'equal_love_view_mode';
  const btnViewMode = document.getElementById('btnViewMode');

  function applyViewMode(mode, persist) {
    const normalized = mode === 'mobile' ? 'mobile' : 'desktop';
    document.body.classList.remove('view-desktop', 'view-mobile');
    document.body.classList.add(normalized === 'mobile' ? 'view-mobile' : 'view-desktop');
    if (btnViewMode) {
      btnViewMode.textContent = normalized === 'mobile' ? '💻 切換電腦版' : '📱 切換手機版';
      btnViewMode.setAttribute('data-mode', normalized);
    }
    if (persist) {
      try { localStorage.setItem(VIEW_MODE_KEY, normalized); } catch (_e) {}
    }
    // Immediately recalculate concentric .wf-root scale after class/layout change!
    updateWatchScale();
    requestAnimationFrame(() => {
      updateWatchScale();
      setTimeout(updateWatchScale, 60);
    });
  }

  let initialViewMode = window.innerWidth <= 768 ? 'mobile' : 'desktop';
  try {
    const savedMode = localStorage.getItem(VIEW_MODE_KEY);
    if (savedMode === 'mobile' || savedMode === 'desktop') initialViewMode = savedMode;
  } catch (_e) {}
  applyViewMode(initialViewMode, false);

  if (btnViewMode) {
    btnViewMode.addEventListener('click', () => {
      const nextMode = document.body.classList.contains('view-mobile') ? 'desktop' : 'mobile';
      applyViewMode(nextMode, true);
    });
  }

  // --------------------------------------------------------------------------
  // 4. MOUNT 1:1 WATCHFACE DOM LAYERS (Exact coordinates from watchface/index.js)
  // --------------------------------------------------------------------------
  // 0. Real 480x480 Castle Background PNG
  const bgImg = elImg(wfRoot, `${ASSET}/bg/stage_day.png`, 0, 0, 480, 480);

  // 1. Top Date + Real Pixel Clock Digits (HH:MM:SS)
  const dateEl = elText(wfRoot, 156, 30, 168, 22, 16, '#ffffff', 'center', '---- -- -- ---');
  const clockX0 = 124;
  const clockY0 = 60;
  const hmImgs = [
    elImg(wfRoot, `${ASSET}/digits/big_0.png`, clockX0, clockY0),
    elImg(wfRoot, `${ASSET}/digits/big_0.png`, clockX0 + 40, clockY0),
    elImg(wfRoot, `${ASSET}/digits/big_colon.png`, clockX0 + 80, clockY0),
    elImg(wfRoot, `${ASSET}/digits/big_0.png`, clockX0 + 106, clockY0),
    elImg(wfRoot, `${ASSET}/digits/big_0.png`, clockX0 + 146, clockY0),
  ];
  const secX0 = clockX0 + 189;
  const secY0 = 86;
  elImg(wfRoot, `${ASSET}/digits/sec_colon.png`, secX0, secY0);
  const secImgs = [
    elImg(wfRoot, `${ASSET}/digits/sec_0.png`, secX0 + 12, secY0),
    elImg(wfRoot, `${ASSET}/digits/sec_0.png`, secX0 + 30, secY0),
  ];

  // 2. Left SCORE Card
  const scoreEl = elText(wfRoot, 68, 127, 124, 20, 14, '#fef08a', 'center', 'SCORE 82/100');
  const buffEl = elText(wfRoot, 68, 148, 124, 18, 13, '#7cc4ff', 'center', 'ATK +50%');

  // Center Real =LOVE Pixel Heart Logo (clickable -> cycle 3 MV outfits)
  const heartLogoImg = elImg(wfRoot, `${ASSET}/logo/equal_love_pixel.png`, 208, 122, 64, 52, true);

  // 3. Right MEMBER Card (clickable -> toggle AUTO / double-click 0709 SHOKO)
  const memberCodeEl = elText(wfRoot, 293, 127, 80, 18, 12, '#7cc4ff', 'left', 'MEMBER 0709', true);
  const memberNameEl = elText(wfRoot, 293, 147, 80, 18, 14, '#facc15', 'left', 'SHOKO', true);
  const memberBadgeImg = elImg(wfRoot, `${ASSET}/items/bg_shoko.png`, 374, 130, 36, 36, true);

  // 4. Central RPG Skill Banner
  const bannerBorder = elBox(wfRoot, 56, 176, 368, 30, 8, '#475569');
  elBox(wfRoot, 59, 179, 362, 24, 6, '#000000');
  const skillIconImg = elImg(wfRoot, `${ASSET}/icons/ic_step.png`, 68, 185, 12, 12);
  const skillBannerEl = elText(wfRoot, 86, 180, 328, 22, 15, '#ffffff', 'center', 'ATHLETE CHEF');

  // 5. Real 96x96 Member Sprite (clickable: single=5-stat popup, double=cycle 10 members)
  const memberImg = elImg(wfRoot, `${ASSET}/members/shoko_white_0.png`, MEMBER_BASE_X, 236, 96, 96, true);
  const memberHitVfxImg = elImg(wfRoot, `${ASSET}/vfx/bear_claw.png`, 228, 262);
  memberHitVfxImg.classList.add('wf-hidden');
  const memberReactEl = elText(wfRoot, 162, 218, 140, 22, 15, '#f472b6', 'center', '');
  memberReactEl.classList.add('wf-hidden');

  // 6. Right BOSS HP Panel (Dynamic Branch Border + 10 discrete pink blocks) + 64x72 White Bear Boss
  const bossHpBorderEl = elBox(wfRoot, 288, 212, 148, 48, 6, '#b4b0d4', true);
  const bossHpInnerEl = elBox(wfRoot, 291, 215, 142, 42, 4, '#000000', true);
  const bossStatusEl = elText(wfRoot, 292, 216, 140, 20, 13, '#ffffff', 'center', 'HP 100% x5', true);
  const bossHpBar = createDiscreteBarDOM(wfRoot, 296, 242, 10, 11, 10, 2, '#f472b6', '#3b1838', true);
  const bossImg = elImg(wfRoot, `${ASSET}/boss/bear_0.png`, BOSS_BASE_X, 268, 64, 72, true);
  const bossHitImg = elImg(wfRoot, `${ASSET}/boss/bear_hit.png`, BOSS_BASE_X, 268, 64, 72);
  bossHitImg.classList.add('wf-hidden');
  const hitVfxImg = elImg(wfRoot, `${ASSET}/vfx/hit_shoko.png`, 284, 266);
  hitVfxImg.classList.add('wf-hidden');
  const floatDmgEl = elText(wfRoot, 236, 240, 140, 24, 17, '#facc15', 'center', '');
  floatDmgEl.classList.add('wf-hidden');

  // 7. Timed Pop-up Left 5-Stat Panel (x=41, y=212, w=146, h=132)
  const popupLayer = elBox(wfRoot, 0, 0, 480, 480, 0, 'transparent');
  popupLayer.style.pointerEvents = 'none';
  popupLayer.classList.add('wf-hidden');
  elBox(popupLayer, 41, 212, 146, 132, 8, '#8fa8c8');
  elBox(popupLayer, 44, 215, 140, 126, 6, '#000000');
  const popWepImg = elImg(popupLayer, `${ASSET}/weapons/w16_shoko.png`, 48, 219, 16, 16);
  const popHeaderEl = elText(popupLayer, 68, 218, 112, 18, 12, '#facc15', 'left', 'HAMMER/PIPE');

  const STAT_DEFS = [
    { key: 'atk', label: 'ATK', color: '#f87171', y: 240 },
    { key: 'def', label: 'DEF', color: '#60a5fa', y: 260 },
    { key: 'spd', label: 'SPD', color: '#34d399', y: 280 },
    { key: 'sta', label: 'STA', color: '#facc15', y: 300 },
    { key: 'bres', label: 'B-RES', color: '#f472b6', y: 320 },
  ];
  const statRows = {};
  STAT_DEFS.forEach((sd) => {
    const txt = elText(popupLayer, 48, sd.y, 96, 16, 11, '#ffffff', 'left', `${sd.label} ---`);
    const bar = createDiscreteBarDOM(popupLayer, 146, sd.y + 5, 5, 5, 6, 2, sd.color, '#334155', false);
    statRows[sd.key] = { label: sd.label, txt, bar };
  });

  // 8. Mini White Bear Carriage on Castle Battlements (y=336) + 10,000-step Gold Star
  const carriageImg = elImg(wfRoot, `${ASSET}/icons/bear_carriage.png`, 152, CARRIAGE_BASE_Y, 24, 16);
  const carriageStarImg = elImg(wfRoot, `${ASSET}/icons/carriage_star.png`, 308, CARRIAGE_BASE_Y - 12, 12, 12);
  carriageStarImg.classList.add('wf-hidden');

  // Bottom HUD Row 1: Tri-Color 3-Icon Layout
  elImg(wfRoot, `${ASSET}/icons/hud_shoe.png`, 112, 363, 10, 10);
  const hudStepEl = elText(wfRoot, 125, 358, 66, 20, 14, '#ffffff', 'left', '6420');
  elText(wfRoot, 193, 358, 8, 20, 14, '#5a6b82', 'center', '|');
  elImg(wfRoot, `${ASSET}/icons/hud_bear.png`, 207, 363, 10, 10);
  const hudStageEl = elText(wfRoot, 221, 358, 52, 20, 14, '#ff7eb3', 'left', 'S4');
  elText(wfRoot, 275, 358, 8, 20, 14, '#5a6b82', 'center', '|');
  const hudBookImg = elImg(wfRoot, `${ASSET}/icons/hud_book.png`, 290, 363, 10, 10, true);
  const hudDexEl = elText(wfRoot, 304, 358, 64, 20, 14, '#ffd54f', 'left', '12/20', true);

  // Bottom HUD Row 2: STEP 10-Block Blue Bar
  elText(wfRoot, 113, 379, 36, 16, 12, '#7cc4ff', 'left', 'STEP');
  const stepBar = createDiscreteBarDOM(wfRoot, 151, 383, 10, 13, 8, 3, '#7cc4ff', '#334155', false);
  const stepPctEl = elText(wfRoot, 316, 379, 50, 16, 12, '#7cc4ff', 'right', '64%');

  // Bottom HUD Row 3: BAT | HR | HRV + Real 10x14 hud_0..9.png digits
  const statsEl = elText(wfRoot, 108, 400, 196, 22, 15, '#ffffff', 'right', 'BAT 84% | HR 96 | HRV');
  const hrvImgs = [
    elImg(wfRoot, `${ASSET}/digits/hud_6.png`, 312, 403, 10, 14),
    elImg(wfRoot, `${ASSET}/digits/hud_6.png`, 325, 403, 10, 14),
  ];

  // Dedicated high-priority clickable hotspot for Bottom-Right [📖] x/20 (z-index: 40)
  const dexHotspot = document.createElement('div');
  dexHotspot.className = 'wf-dex-hotspot';
  dexHotspot.title = '開啟 5×4 MV COLLECTION 圖鑑牆';
  wfRoot.appendChild(dexHotspot);

  // 9. Pop-up 350x310 Big 5x4 Gold-Bordered MV COLLECTION Wall (x=65, y=85, 01-20 numbers, 44px bottom detail bar, 8s auto-hide)
  const dexLayer = document.createElement('div');
  dexLayer.className = 'wf-dex-modal wf-hidden';
  wfRoot.appendChild(dexLayer);
  const dexTitleEl = elText(dexLayer, 8, 6, 328, 24, 15, '#ffd54f', 'center', 'MV COLLECTION 12/20', true);
  dexTitleEl.title = '點擊標題關閉圖鑑牆';
  dexTitleEl.addEventListener('click', () => {
    if (state.timers.dex) { clearTimeout(state.timers.dex); state.timers.dex = null; }
    dexLayer.classList.add('wf-hidden');
  });

  const dexGridEl = document.createElement('div');
  dexGridEl.className = 'wf-dex-grid';
  dexLayer.appendChild(dexGridEl);

  const dexDetailEl = document.createElement('div');
  dexDetailEl.className = 'wf-dex-detail';
  const dexDetailTitleEl = document.createElement('div');
  dexDetailTitleEl.className = 'wf-dex-detail-title';
  dexDetailTitleEl.textContent = 'TAP ICON FOR DETAILS';
  const dexDetailSubEl = document.createElement('div');
  dexDetailSubEl.className = 'wf-dex-detail-sub';
  dexDetailSubEl.textContent = '20/20 UNLOCKS GOLDEN CASTLE';
  dexDetailEl.appendChild(dexDetailTitleEl);
  dexDetailEl.appendChild(dexDetailSubEl);
  dexLayer.appendChild(dexDetailEl);

  const dexCells = [];
  const dexSlotImgs = [];
  const dexNumEls = [];
  for (let i = 0; i < 20; i += 1) {
    const cell = document.createElement('div');
    cell.className = 'wf-dex-cell';
    const slotImg = document.createElement('img');
    slotImg.src = `${ASSET}/dex/locked.png`;
    slotImg.alt = '';
    slotImg.draggable = false;
    slotImg.className = 'wf-dex-slot';
    const numEl = document.createElement('span');
    numEl.className = 'wf-dex-num';
    numEl.textContent = String(i + 1).padStart(2, '0');
    cell.appendChild(slotImg);
    cell.appendChild(numEl);
    cell.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const entry = DEX_CATALOG[i];
      const unlocked = state.collectedSet.has(entry.num);
      const numStr = String(entry.num).padStart(2, '0');
      dexCells.forEach((c, ci) => c.classList.toggle('is-active', ci === i));
      if (unlocked) {
        dexDetailTitleEl.textContent = `#${numStr} ${entry.label}`;
        dexDetailSubEl.textContent = entry.num <= 10 ? 'MEMBER SIGNATURE WEAPON' : entry.num <= 15 ? 'WHITE BEAR ARMY BOSS' : 'MV SECRET STORY PROP';
      } else {
        dexDetailTitleEl.textContent = `#${numStr} ??? (LOCKED)`;
        dexDetailSubEl.textContent = entry.hint || 'MILESTONES / EX-KING DROP';
      }
      schedule('dex', () => dexLayer.classList.add('wf-hidden'), 8000);
    });
    dexGridEl.appendChild(cell);
    dexCells.push(cell);
    dexSlotImgs.push(slotImg);
    dexNumEls.push(numEl);
  }

  // 10. Pre-created '★ NEW DEX ★' First-Time Unlock Celebration Modal (x=96, y=186, w=288, h=78, z-index=70)
  const newDexModal = document.createElement('div');
  newDexModal.className = 'wf-newdex-modal wf-hidden';
  newDexModal.title = '點擊立即關閉慶祝視窗';
  wfRoot.appendChild(newDexModal);
  const newDexIconImg = elImg(newDexModal, `${ASSET}/dex/dex_17.png`, 18, 25, 24, 24);
  const newDexSparkle1 = elImg(newDexModal, `${ASSET}/vfx/sparkle_1.png`, 14, 21, 32, 32);
  const newDexSparkle2 = elImg(newDexModal, `${ASSET}/vfx/sparkle_2.png`, 14, 21, 32, 32);
  newDexSparkle2.classList.add('wf-hidden');
  const newDexTitleEl = elText(newDexModal, 54, 13, 222, 22, 14, '#ffd54f', 'left', '★ NEW DEX #17 ★');
  const newDexNameEl = elText(newDexModal, 54, 39, 222, 22, 15, '#ffffff', 'left', 'SAILOR BOW');

  function hideNewDexModal() {
    if (state.timers.newDexHide) { clearTimeout(state.timers.newDexHide); state.timers.newDexHide = null; }
    if (state.timers.newDexSparkle) { clearTimeout(state.timers.newDexSparkle); state.timers.newDexSparkle = null; }
    newDexModal.classList.add('wf-hidden');
    if (state.pendingEndingBg) {
      state.pendingEndingBg = false;
      state.scene = 'ending';
      document.querySelectorAll('#sceneButtons button').forEach((b) => b.classList.toggle('is-active', b.dataset.scene === 'ending'));
      if (sceneLabel) sceneLabel.textContent = 'ENDING';
      refreshWatchface();
      logStatus('🏆 20/20 全圖鑑制霸！已自動切換為通關金色晨光城堡背景！');
    }
  }
  newDexModal.addEventListener('click', hideNewDexModal);

  function flashHudDexCount() {
    const seq = ['#ffffff', '#ffd54f', '#ffffff', '#ffd54f'];
    let step = 0;
    const tick = () => {
      hudDexEl.style.color = seq[step];
      step += 1;
      if (step < seq.length) schedule('hudDexFlash', tick, 220);
    };
    tick();
  }

  function showNewDexCelebration(item, isComplete) {
    popupLayer.classList.add('wf-hidden');
    dexLayer.classList.add('wf-hidden');
    const numStr = String(item.num).padStart(2, '0');
    newDexIconImg.src = item.icon;
    newDexTitleEl.textContent = isComplete ? '★ COMPLETE 20/20! ★' : `★ NEW DEX #${numStr} ★`;
    newDexNameEl.textContent = item.label;
    state.pendingEndingBg = Boolean(isComplete);
    newDexModal.classList.remove('wf-hidden');

    let spFrame = 0;
    const tickSparkle = () => {
      newDexSparkle1.classList.toggle('wf-hidden', spFrame !== 0);
      newDexSparkle2.classList.toggle('wf-hidden', spFrame !== 1);
      spFrame = spFrame === 0 ? 1 : 0;
      schedule('newDexSparkle', tickSparkle, 250);
    };
    tickSparkle();
    schedule('newDexHide', hideNewDexModal, 2500);
    flashHudDexCount();
  }

  // 10. AOD Anti-Burn-In Full Black Overlay (Real aod_0..9.png + Real equal_love_aod.png!)
  const aodLayer = document.createElement('div');
  aodLayer.className = 'wf-aod-overlay wf-hidden';
  wfRoot.appendChild(aodLayer);
  const aodBaseOffsets = [0, 46, 92, 122, 168];
  const aodDigitImgs = [
    elImg(aodLayer, `${ASSET}/digits/aod_0.png`, 136 + aodBaseOffsets[0], 138),
    elImg(aodLayer, `${ASSET}/digits/aod_0.png`, 136 + aodBaseOffsets[1], 138),
    elImg(aodLayer, `${ASSET}/digits/aod_colon.png`, 136 + aodBaseOffsets[2], 138),
    elImg(aodLayer, `${ASSET}/digits/aod_0.png`, 136 + aodBaseOffsets[3], 138),
    elImg(aodLayer, `${ASSET}/digits/aod_0.png`, 136 + aodBaseOffsets[4], 138),
  ];
  const aodLogoImg = elImg(aodLayer, `${ASSET}/logo/equal_love_aod.png`, 200, 244, 84, 72);
  const aodShiftLabel = elText(aodLayer, 100, 356, 280, 20, 11, '#52525b', 'center', 'PIXEL SHIFT (+0px, +0px)');

  // --------------------------------------------------------------------------
  // 5. LIVE UI SYNC FUNCTIONS
  // --------------------------------------------------------------------------
  const consoleLogEl = document.getElementById('consoleLog');
  const consoleMemberTag = document.getElementById('consoleMemberTag');
  let bannerOverrideActive = false;

  function logStatus(msg) {
    if (consoleLogEl) consoleLogEl.innerHTML = `<span>▶ ${msg}</span>`;
  }

  function updateClock() {
    const dt = new Date();
    const hh = String(dt.getHours()).padStart(2, '0');
    const mm = String(dt.getMinutes()).padStart(2, '0');
    const ss = String(dt.getSeconds()).padStart(2, '0');
    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    dateEl.textContent = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')} ${days[dt.getDay()]}`;

    hmImgs[0].src = `${ASSET}/digits/big_${hh[0]}.png`;
    hmImgs[1].src = `${ASSET}/digits/big_${hh[1]}.png`;
    hmImgs[3].src = `${ASSET}/digits/big_${mm[0]}.png`;
    hmImgs[4].src = `${ASSET}/digits/big_${mm[1]}.png`;
    secImgs[0].src = `${ASSET}/digits/sec_${ss[0]}.png`;
    secImgs[1].src = `${ASSET}/digits/sec_${ss[1]}.png`;

    aodDigitImgs[0].src = `${ASSET}/digits/aod_${hh[0]}.png`;
    aodDigitImgs[1].src = `${ASSET}/digits/aod_${hh[1]}.png`;
    aodDigitImgs[3].src = `${ASSET}/digits/aod_${mm[0]}.png`;
    aodDigitImgs[4].src = `${ASSET}/digits/aod_${mm[1]}.png`;
  }

  function updateAodShift() {
    const [dx, dy] = SHIFT_3X3[state.aodShiftIdx % 9];
    for (let i = 0; i < aodDigitImgs.length; i += 1) {
      aodDigitImgs[i].style.left = `${136 + aodBaseOffsets[i] + dx}px`;
      aodDigitImgs[i].style.top = `${138 + dy}px`;
    }
    aodLogoImg.style.left = `${200 + dx}px`;
    aodLogoImg.style.top = `${244 + dy}px`;
    aodShiftLabel.textContent = `PIXEL SHIFT (${dx >= 0 ? '+' : ''}${dx}px, ${dy >= 0 ? '+' : ''}${dy}px)`;
  }

  function flashBannerTemp(text, borderCol, durationMs) {
    bannerOverrideActive = true;
    bannerBorder.style.backgroundColor = borderCol;
    skillBannerEl.style.color = borderCol;
    skillBannerEl.textContent = text;
    schedule('banner', () => {
      bannerOverrideActive = false;
      refreshWatchface();
    }, durationMs);
  }

  function refreshWatchface() {
    const m = getDisplayedMember();
    if (consoleMemberTag) consoleMemberTag.textContent = `${m.code} ${m.name}`;
    document.querySelectorAll('.member-card').forEach((card, idx) => {
      card.classList.toggle('is-selected', idx === state.memberIdx && !state.lowBattery);
    });

    // AOD Toggle
    aodLayer.classList.toggle('wf-hidden', !state.aodMode);
    if (state.aodMode) {
      updateAodShift();
      return;
    }

    // Background
    bgImg.src = state.scene === 'ending'
      ? `${ASSET}/bg/stage_ending.png`
      : state.scene === 'night'
        ? `${ASSET}/bg/stage_night.png`
        : `${ASSET}/bg/stage_day.png`;

    // Member & Boss sprites (live branch boss variant!)
    const outfitKey = state.lowBattery ? 'white' : state.outfit;
    const mFrame = state.lowBattery ? 0 : state.memberFrame;
    const brNow = resolveBearBranch();
    memberImg.src = `${ASSET}/members/${m.id}_${outfitKey}_${mFrame}.png`;
    bossImg.src = `${ASSET}/boss/${brNow.spritePrefix}_${state.lowBattery ? 0 : state.bossFrame}.png`;

    // Member Card
    memberCodeEl.textContent = `${state.autoDeploy ? 'AUTO ' : 'MEMBER '}${m.code}`;
    memberNameEl.textContent = m.name;
    memberNameEl.style.color = m.color;
    memberBadgeImg.src = `${ASSET}/items/bg_${m.id}.png`;

    // SCORE & Buff
    const isGold = state.score >= 85;
    scoreEl.textContent = `SCORE ${state.score}/100`;
    buffEl.textContent = isGold ? 'ATK +80% *' : state.score >= 70 ? 'ATK +50%' : state.score >= 40 ? 'ATK +30%' : 'ATK +10%';
    buffEl.style.color = isGold ? '#facc15' : '#7cc4ff';

    // Central Banner (5-Tier Class System + CLASS UP! flash)
    const rankInfo = evaluateClassRank();
    const classRankBadge = document.getElementById('classRankBadge');
    if (classRankBadge) {
      classRankBadge.textContent = `${rankInfo.tag} (×${rankInfo.mult.toFixed(2)})`;
      classRankBadge.style.color = rankInfo.color;
    }
    document.querySelectorAll('#classRankButtons button').forEach((b) => {
      b.classList.toggle('is-active', Number(b.dataset.rank) === rankInfo.rank);
    });

    if (state.lowBattery) {
      skillIconImg.src = `${ASSET}/icons/ic_sleep.png`;
      bannerBorder.style.backgroundColor = '#475569';
      skillBannerEl.style.color = '#94a3b8';
      skillBannerEl.style.fontSize = '14px';
      skillBannerEl.textContent = 'MAIKA · ZZZ (LOW BAT)';
    } else if (rankInfo.rank > state.highestClassRankToday) {
      state.highestClassRankToday = rankInfo.rank;
      const upTxt = rankInfo.rank === 5 ? '★ CLASS MAX! ★' : `★ CLASS UP! ${rankInfo.tag} ★`;
      flashBannerTemp(upTxt, '#ffd54f', 1500);
      logStatus(`🎖 ${upTxt} 攻擊倍率提升至 ×${rankInfo.mult.toFixed(2)}！`);
    } else if (!bannerOverrideActive) {
      const bText = `${m.className} · ${rankInfo.tag}`;
      skillIconImg.src = `${ASSET}/icons/ic_step.png`;
      bannerBorder.style.backgroundColor = rankInfo.color;
      skillBannerEl.style.color = rankInfo.color;
      skillBannerEl.style.fontSize = bText.length > 28 ? '11px' : bText.length > 24 ? '12px' : bText.length > 19 ? '13px' : '14px';
      skillBannerEl.textContent = bText;
    }

    // Pop-up 5-Stat Panel Data
    popWepImg.src = `${ASSET}/weapons/w16_${m.id}.png`;
    popHeaderEl.textContent = m.shortWeapon;
    const bonuses = {
      atk: Math.round(m.stats.atk * 0.15),
      def: 84,
      spd: Math.round((state.steps / 10000) * 180),
      sta: 112,
      bres: 83,
    };
    STAT_DEFS.forEach((sd) => {
      const base = m.stats[sd.key];
      const bon = bonuses[sd.key];
      const total = base + bon;
      const dots = Math.max(1, Math.min(5, Math.round((total / 1200) * 5)));
      statRows[sd.key].txt.textContent = `${sd.label} ${base}+${bon}`;
      statRows[sd.key].bar.setFilled(dots);
    });

    // Boss HP Panel + 4-Stage Branch Visuals
    const br = resolveBearBranch();
    bossHpBorderEl.style.backgroundColor = br.borderHex;
    const bearBranchBadge = document.getElementById('bearBranchBadge');
    if (bearBranchBadge) {
      bearBranchBadge.textContent = br.mode === 'normal' ? `${br.hudTag} 主線` : br.title;
      bearBranchBadge.style.color = br.borderHex;
    }
    if (br.isPeace) {
      bossStatusEl.textContent = 'PEACE ♥';
      bossHpBar.setFilled(10);
    } else {
      const chargeLabel = state.chargeStacks > 0 ? ` x${state.chargeStacks}` : '';
      const hpHead = br.mode === 'normal' ? `HP ${state.bossHp}%` : `${br.title} ${state.bossHp}%`;
      bossStatusEl.textContent = `${hpHead}${chargeLabel}`;
      const hpBlocks = state.bossHp <= 0 ? 0 : Math.max(1, Math.ceil(state.bossHp / 10));
      bossHpBar.setFilled(hpBlocks);
    }

    // Bottom HUD & Carriage
    const stepBlocks = Math.min(10, Math.floor(state.steps / 1000));
    const stepPct = Math.min(100, Math.round((state.steps / 10000) * 100));
    hudStepEl.textContent = `${state.steps}`;
    hudStageEl.textContent = br.hudTag;
    hudDexEl.textContent = `${state.collectedSet.size}/20`;
    stepBar.setFilled(stepBlocks);
    stepPctEl.textContent = `${stepPct}%`;

    const carriageX = 152 + stepBlocks * 15;
    carriageImg.style.left = `${carriageX}px`;
    if (stepBlocks >= 10) {
      carriageStarImg.style.left = `${carriageX + 6}px`;
      carriageStarImg.classList.remove('wf-hidden');
    } else {
      carriageStarImg.classList.add('wf-hidden');
    }

    const batDisp = state.lowBattery ? 12 : state.bat;
    statsEl.textContent = `BAT ${batDisp}% | HR ${state.hr} | HRV`;
    const hrvStr = String(state.hrv);
    hrvImgs[0].src = `${ASSET}/digits/hud_${hrvStr[0] || '6'}.png`;
    hrvImgs[1].src = `${ASSET}/digits/hud_${hrvStr[1] || '6'}.png`;
  }

  function showStatPopupBriefly() {
    dexLayer.classList.add('wf-hidden');
    popupLayer.classList.remove('wf-hidden');
    schedule('popup', () => popupLayer.classList.add('wf-hidden'), 4500);
  }

  function showDexWallBriefly() {
    popupLayer.classList.add('wf-hidden');
    dexTitleEl.textContent = `MV COLLECTION ${state.collectedSet.size}/20`;
    dexDetailTitleEl.textContent = 'TAP ICON FOR DETAILS';
    dexDetailSubEl.textContent = state.collectedSet.size >= 20 ? '★ 20/20 COMPLETE! GOLDEN CASTLE ★' : '20/20 UNLOCKS GOLDEN CASTLE';
    for (let i = 0; i < 20; i += 1) {
      const entry = DEX_CATALOG[i];
      const unlocked = state.collectedSet.has(entry.num);
      dexSlotImgs[i].src = unlocked ? entry.icon : `${ASSET}/dex/locked.png`;
      dexNumEls[i].classList.toggle('is-unlocked', unlocked);
      dexCells[i].classList.remove('is-active');
    }
    dexLayer.classList.remove('wf-hidden');
    schedule('dex', () => dexLayer.classList.add('wf-hidden'), 8000);
  }

  // --------------------------------------------------------------------------
  // 6. BATTLE ACTIONS & DIRECT HOTSPOT EVENTS
  // --------------------------------------------------------------------------
  function triggerAttack(mode) {
    if (state.aodMode) {
      state.aodMode = false;
      document.getElementById('btnAod').classList.remove('is-active');
    }
    if (state.lowBattery) {
      logStatus('低電量 ≤15% 省電模式中！MAIKA ZZZ 鎖定互動與動畫。');
      return;
    }
    const m = getDisplayedMember();
    const br = resolveBearBranch();

    // PEACE Mode: pet White Bear for pink hearts & +LOVE (no damage, no counter-attack!)
    if (br.isPeace && mode !== 'cannon') {
      hitVfxImg.src = `${ASSET}/vfx/bear_charm.png`;
      hitVfxImg.classList.remove('wf-hidden');
      schedule('vfx', () => hitVfxImg.classList.add('wf-hidden'), 500);
      floatDmgEl.style.color = '#ff7eb3';
      floatDmgEl.textContent = '+LOVE ♥';
      floatDmgEl.classList.remove('wf-hidden');
      schedule('dmg', () => floatDmgEl.classList.add('wf-hidden'), 800);
      logStatus('💖 PEACE 模式：摸摸白熊頭冒出粉紅愛心 (+LOVE ♥)！雙擊血條框可切回 EX 挑戰。');
      return;
    }

    const isCannon = mode === 'cannon';
    const isCrit = mode === 'crit' || (mode === 'normal' && state.chargeStacks > 0);

    // Member +28px lunge
    memberImg.style.left = `${MEMBER_LUNGE_X}px`;
    schedule('memberLunge', () => { memberImg.style.left = `${MEMBER_BASE_X}px`; }, 200);

    // Boss hit dizzy flash (0.15s)
    bossHitImg.classList.remove('wf-hidden');
    schedule('bossFlash', () => bossHitImg.classList.add('wf-hidden'), 150);

    // Real Weapon / EX Cannon VFX (0.3s)
    hitVfxImg.src = isCannon ? `${ASSET}/vfx/hit_cannon.png` : `${ASSET}/vfx/hit_${m.id}.png`;
    hitVfxImg.classList.remove('wf-hidden');
    schedule('vfx', () => hitVfxImg.classList.add('wf-hidden'), 300);

    const rankInfo = evaluateClassRank();
    let dmg = Math.round(220 * rankInfo.mult);
    floatDmgEl.style.color = (isCrit || isCannon || rankInfo.isGoldDmg) ? '#ffd54f' : '#ffffff';
    if (isCannon) {
      dmg = Math.round(1100 * rankInfo.mult);
      state.isExMode = true;
      floatDmgEl.textContent = `CANNON -${dmg}!`;
      flashBannerTemp(`★ ${m.critShout} ★`, '#facc15', 1200);
      state.bossHp = Math.max(0, state.bossHp - 55);
      logStatus(`💥 ${m.name} 發射 EX 白熊大砲光束！造成巨額傷害 -${dmg}！`);
    } else if (isCrit) {
      dmg = Math.round(520 * rankInfo.mult * br.critBonus);
      if (state.chargeStacks > 0) state.chargeStacks -= 1;
      floatDmgEl.textContent = `-${dmg} CRIT!`;
      flashBannerTemp(`★ ${m.critShout} ★`, '#facc15', 800);
      state.bossHp = Math.max(0, state.bossHp - 25);
      const rageNote = br.mode === 'rage' ? ' +20% RAGE' : '';
      logStatus(`⚡ ${m.name} 消耗步數充能爆擊（${rankInfo.tag} ×${rankInfo.mult.toFixed(2)}${rageNote}）！喊出「${m.critShout}」(-${dmg} CRIT!)`);
    } else {
      floatDmgEl.textContent = rankInfo.isGoldDmg ? `★-${dmg}` : `-${dmg}`;
      state.bossHp = Math.max(0, state.bossHp - 10);
      logStatus(`⚔ ${m.name} 向前突進 28px 揮出 ${m.shortWeapon}（${rankInfo.tag} ×${rankInfo.mult.toFixed(2)}）！(-${dmg})`);
    }
    floatDmgEl.classList.remove('wf-hidden');
    schedule('dmg', () => floatDmgEl.classList.add('wf-hidden'), 800);

    if (state.bossHp <= 0) {
      const wasKing = br.isKing;
      state.defeatedBosses += 1;
      state.stageNum += 1;
      if (state.defeatedBosses >= 5) state.isExMode = true;
      state.bossHp = 100;
      state.chargeStacks = 5;
      if (wasKing) {
        const remaining = DEX_CATALOG.filter((d) => !state.collectedSet.has(d.num));
        if (remaining.length > 0) {
          const picked = remaining[0];
          state.collectedSet.add(picked.num);
          showNewDexCelebration(picked, state.collectedSet.size >= 20);
        }
      }
      if (state.defeatedBosses >= 15 && !state.peaceTreatyTriggeredToday) {
        state.peaceTreatyTriggeredToday = true;
        flashBannerTemp('★ PEACE TREATY! ★', '#ffd54f', 2000);
        logStatus('🕊️ 單日擊倒達 15 隻！觸發隱藏和平分支 ★ PEACE TREATY! ★');
      } else {
        logStatus(`🎉 成功打倒白熊（今日第 ${state.defeatedBosses} 隻）！${wasKing ? '👑 擊破 EX-KING 保底解鎖新圖鑑！' : ''}`);
      }
    }
    refreshWatchface();
  }

  function triggerBearCounter() {
    if (state.aodMode) {
      state.aodMode = false;
      document.getElementById('btnAod').classList.remove('is-active');
    }
    if (state.lowBattery) {
      logStatus('低電量 ≤15% 省電模式中，白熊也陪 MAIKA 一起休息！');
      return;
    }
    const m = getDisplayedMember();
    bossImg.style.left = `${BOSS_LUNGE_X}px`;
    schedule('bossLunge', () => { bossImg.style.left = `${BOSS_BASE_X}px`; }, 180);

    let react = 'CHARMED!';
    let recoil = true;
    let vfx = 'bear_charm';
    if (m.id === 'anna') { react = 'MISS!'; recoil = false; vfx = 'bear_claw'; }
    else if (m.id === 'kiara') { react = 'BARRIER!'; recoil = false; vfx = 'bear_claw'; }
    else if (m.id === 'risa' || m.stats.bres >= 600) { react = 'RESIST!'; recoil = false; }
    else if (m.id === 'maika') { react = 'ZZZ...'; recoil = false; }

    if (recoil) {
      memberImg.style.left = `${MEMBER_RECOIL_X}px`;
      schedule('recoil', () => { memberImg.style.left = `${MEMBER_BASE_X}px`; }, 150);
    }

    memberHitVfxImg.src = `${ASSET}/vfx/${vfx}.png`;
    memberHitVfxImg.classList.remove('wf-hidden');
    memberReactEl.textContent = react;
    memberReactEl.classList.remove('wf-hidden');
    schedule('memberVfx', () => {
      memberHitVfxImg.classList.add('wf-hidden');
      memberReactEl.classList.add('wf-hidden');
    }, 800);

    flashBannerTemp('CHARM WAVE! WALK 100', '#e11d48', 1500);
    logStatus(`🐻 白熊發動魅惑波！${m.name} 觸發專屬人設接招：${react}`);
  }

  // Direct DOM Hotspot Listeners (1:1 matching watchface/index.js)
  heartLogoImg.addEventListener('click', () => {
    if (state.lowBattery) return;
    const order = ['white', 'sailor', 'stage'];
    state.outfit = order[(order.indexOf(state.outfit) + 1) % order.length];
    syncOutfitButtons();
    flashBannerTemp(`OUTFIT: ${state.outfit.toUpperCase()}`, '#f472b6', 1500);
    logStatus(`👗 點擊愛心 Logo 試穿：${state.outfit.toUpperCase()} 服裝！`);
    refreshWatchface();
  });

  memberImg.addEventListener('click', () => {
    if (state.lowBattery) return;
    const now = Date.now();
    if (now - state.lastMemberClickMs <= 650) {
      state.lastMemberClickMs = 0;
      state.autoDeploy = false;
      state.memberIdx = (state.memberIdx + 1) % MEMBERS.length;
      logStatus(`🔄 雙擊成員：切換為 ${MEMBERS[state.memberIdx].code} ${MEMBERS[state.memberIdx].name}！`);
    } else {
      state.lastMemberClickMs = now;
      logStatus(`📊 展開 ${getDisplayedMember().name} 五維武器面板（4.5 秒自動收起）`);
    }
    refreshWatchface();
    showStatPopupBriefly();
  });

  const onMemberCardTap = () => {
    if (state.lowBattery) return;
    const now = Date.now();
    if (now - state.lastCardClickMs <= 650) {
      state.lastCardClickMs = 0;
      state.autoDeploy = false;
      state.memberIdx = 0;
      logStatus('🌟 雙擊右上卡片：一鍵回歸首推 0709 SHOKO！');
    } else {
      state.lastCardClickMs = now;
      state.autoDeploy = !state.autoDeploy;
      logStatus(`🔁 已切換為：${state.autoDeploy ? 'AUTO 自動派兵' : 'MEMBER 手動模式'}`);
    }
    refreshWatchface();
    showStatPopupBriefly();
  };
  memberCodeEl.addEventListener('click', onMemberCardTap);
  memberNameEl.addEventListener('click', onMemberCardTap);
  memberBadgeImg.addEventListener('click', onMemberCardTap);

  const onDexTap = () => {
    if (state.aodMode) {
      state.aodMode = false;
      document.getElementById('btnAod').classList.remove('is-active');
      refreshWatchface();
    }
    showDexWallBriefly();
    logStatus(`📖 開啟 350×310 大圖鑑牆（${state.collectedSet.size}/20，點圖示查看 01–20 說明，8 秒自動關閉）`);
  };
  dexHotspot.addEventListener('click', onDexTap);
  hudBookImg.addEventListener('click', onDexTap);
  hudDexEl.addEventListener('click', onDexTap);

  const onBossTap = () => triggerAttack('normal');
  const onHpBoxTap = () => {
    if (state.lowBattery) return;
    const now = Date.now();
    if (state.defeatedBosses >= 15 && now - state.lastHpBoxClickMs <= 650) {
      state.lastHpBoxClickMs = 0;
      state.peaceChallengeOverride = !state.peaceChallengeOverride;
      flashBannerTemp(state.peaceChallengeOverride ? 'EX CHALLENGE RESUMED!' : '★ PEACE MODE ON ★', state.peaceChallengeOverride ? '#ff5252' : '#ff7eb3', 1500);
      refreshWatchface();
      logStatus(state.peaceChallengeOverride ? '🔥 雙擊血條框：已切換回 EX 無限挑戰模式！' : '💖 雙擊血條框：已切回 PEACE 和平摸頭模式！');
      return;
    }
    state.lastHpBoxClickMs = now;
    onBossTap();
  };
  bossImg.addEventListener('click', onBossTap);
  bossHpBorderEl.addEventListener('click', onHpBoxTap);
  bossHpInnerEl.addEventListener('click', onHpBoxTap);
  bossStatusEl.addEventListener('click', onHpBoxTap);
  bossHpBar.blocks.forEach((b) => b.addEventListener('click', onHpBoxTap));

  aodLayer.addEventListener('click', () => {
    state.aodMode = false;
    document.getElementById('btnAod').classList.remove('is-active');
    refreshWatchface();
    logStatus('☀ 已喚醒螢幕，返回正常彩色錶面。');
  });

  // --------------------------------------------------------------------------
  // 7. CONSOLE CONTROLS WIRING
  // --------------------------------------------------------------------------
  const sceneLabel = document.getElementById('sceneLabel');
  const outfitLabel = document.getElementById('outfitLabel');
  const stepsSlider = document.getElementById('stepsSlider');
  const stepsReadout = document.getElementById('stepsReadout');

  function syncOutfitButtons() {
    document.querySelectorAll('#outfitButtons button').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.outfit === state.outfit);
    });
    if (outfitLabel) outfitLabel.textContent = state.outfit.toUpperCase();
    document.querySelectorAll('.member-avatar-img').forEach((img) => {
      img.src = `${ASSET}/members/${img.dataset.member}_${state.outfit}_0.png`;
    });
  }

  document.querySelectorAll('#sceneButtons button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.aodMode = false;
      document.getElementById('btnAod').classList.remove('is-active');
      state.scene = btn.dataset.scene;
      if (state.scene === 'ending') {
        for (let i = 1; i <= 20; i += 1) state.collectedSet.add(i);
      } else if (state.collectedSet.size === 20) {
        state.collectedSet = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
      }
      document.querySelectorAll('#sceneButtons button').forEach((b) => b.classList.toggle('is-active', b === btn));
      if (sceneLabel) sceneLabel.textContent = state.scene.toUpperCase();
      refreshWatchface();
      logStatus(`🏰 已切換實機城堡背景：${btn.textContent.trim()}`);
    });
  });

  document.querySelectorAll('#outfitButtons button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.aodMode = false;
      document.getElementById('btnAod').classList.remove('is-active');
      state.outfit = btn.dataset.outfit;
      syncOutfitButtons();
      refreshWatchface();
      logStatus(`👗 已換穿實機 MV 服裝：${btn.textContent.trim()}`);
    });
  });

  stepsSlider.addEventListener('input', () => {
    state.steps = Number(stepsSlider.value);
    stepsReadout.textContent = `${state.steps.toLocaleString()} / 10,000`;
    state.score = Math.min(100, Math.round(45 + (state.steps / 10000) * 50));

    if (state.steps < 10000) {
      // Allow visitor to drag below 10k and back to 10k to replay the 4-part celebration!
      state.milestone10kTriggered = false;
      refreshWatchface();
      return;
    }

    if (state.steps >= 10000 && !state.milestone10kTriggered) {
      state.milestone10kTriggered = true;
      if (!state.lowBattery) {
        // 1. Auto-dress MV black-trimmed stage outfit
        state.outfit = 'stage';
        syncOutfitButtons();
        // 2. Gold banner celebration for 2s
        flashBannerTemp('★ 10,000 STEPS! ★', '#ffd54f', 2000);
        // 3. Guaranteed DEX #16 (WHITE FLAG) unlock at +2.2s if uncollected!
        const has16 = state.collectedSet.has(16);
        if (!has16) {
          state.collectedSet.add(16);
          const isComp = state.collectedSet.size >= 20;
          schedule('dex16Delay', () => showNewDexCelebration(DEX_CATALOG[15], isComp), 2200);
          logStatus('🎉 達成 10,000 步！換裝打歌服＋白熊馬車終點金星＋2.2 秒後解鎖 #16 WHITE FLAG！');
        } else {
          logStatus('🎉 達成 10,000 步！換裝華麗打歌服＋白熊馬車終點亮起金色星光！');
        }
      }
    }
    refreshWatchface();
  });

  // 5-Tier Class Quick-Switch Console Buttons (triggers CLASS UP! flash when jumping up!)
  document.querySelectorAll('#classRankButtons button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.aodMode = false;
      state.lowBattery = false;
      document.getElementById('btnAod').classList.remove('is-active');
      btnLowBat.classList.remove('is-active');
      const targetRank = Number(btn.dataset.rank);
      const presets = {
        1: { steps: 1200, score: 42, defeated: 0, isEx: false, stage: 1 },
        2: { steps: 3500, score: 58, defeated: 1, isEx: false, stage: 2 },
        3: { steps: 6420, score: 72, defeated: 3, isEx: false, stage: 4 },
        4: { steps: 10000, score: 74, defeated: 4, isEx: false, stage: 5 },
        5: { steps: 10000, score: 92, defeated: 5, isEx: true, stage: 1 },
      };
      const p = presets[targetRank];
      if (!p) return;
      if (targetRank === 1 && state.collectedSet.size >= 20) {
        state.collectedSet = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
      }
      // Allow re-experiencing CLASS UP! flash when clicking higher rank
      state.highestClassRankToday = Math.max(1, targetRank - 1);
      state.steps = p.steps;
      state.score = p.score;
      state.defeatedBosses = p.defeated;
      state.isExMode = p.isEx;
      state.stageNum = p.stage;
      stepsSlider.value = String(p.steps);
      stepsReadout.textContent = `${p.steps.toLocaleString()} / 10,000`;
      refreshWatchface();
    });
  });

  // 4-Stage Daily White Bear Branch Quick-Switch Buttons
  document.querySelectorAll('#bearBranchButtons button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.aodMode = false;
      state.lowBattery = false;
      document.getElementById('btnAod').classList.remove('is-active');
      btnLowBat.classList.remove('is-active');
      document.querySelectorAll('#bearBranchButtons button').forEach((b) => b.classList.toggle('is-active', b === btn));
      const brKey = btn.dataset.branch;
      state.peaceChallengeOverride = false;
      state.forceLateNightCharm = false;
      state.bossHp = 100;
      if (brKey === 's1') {
        state.defeatedBosses = 0; state.isExMode = false;
        logStatus('🐻 切換至主線 S1（1～5 隻標準白熊）');
      } else if (brKey === 'rage') {
        state.defeatedBosses = 5; state.isExMode = true; state.steps = Math.max(state.steps, 6500);
        stepsSlider.value = String(state.steps); stepsReadout.textContent = `${state.steps.toLocaleString()} / 10,000`;
        if (state.scene === 'night') { state.scene = 'day'; document.querySelectorAll('#sceneButtons button').forEach((b) => b.classList.toggle('is-active', b.dataset.scene === 'day')); }
        logStatus('🔥 切換至 #6 EX-RAGE 狂暴分支（紅粉框 #FF5252，爆擊傷害 +20%！）');
      } else if (brKey === 'charm') {
        state.defeatedBosses = 5; state.isExMode = true; state.forceLateNightCharm = true;
        logStatus('💜 切換至 #6 EX-CHARM 魅惑分支（紫粉框 #D580FF，反擊觸發 CHARM WAVE!）');
      } else if (brKey === 'king') {
        state.defeatedBosses = 9; state.isExMode = true; state.chargeStacks = 10;
        logStatus('👑 切換至 #10 EX-KING 決戰（亮金框 #FFD54F，擊破保底解鎖新 DEX！）');
      } else if (brKey === 'peace') {
        state.defeatedBosses = 15; state.isExMode = true; state.peaceTreatyTriggeredToday = true;
        flashBannerTemp('★ PEACE TREATY! ★', '#ffd54f', 2000);
        logStatus('🕊️ 切換至 #15 PEACE 隱藏和平分支！點白熊改為摸頭 +LOVE ♥，雙擊血條框可切回 EX 挑戰。');
      }
      refreshWatchface();
    });
  });

  document.getElementById('btnCrit').addEventListener('click', () => triggerAttack('crit'));
  document.getElementById('btnBearAtk').addEventListener('click', () => triggerBearCounter());
  document.getElementById('btnCannon').addEventListener('click', () => triggerAttack('cannon'));

  const btnLowBat = document.getElementById('btnLowBat');
  btnLowBat.addEventListener('click', () => {
    state.aodMode = false;
    document.getElementById('btnAod').classList.remove('is-active');
    state.lowBattery = !state.lowBattery;
    btnLowBat.classList.toggle('is-active', state.lowBattery);
    refreshWatchface();
    logStatus(state.lowBattery
      ? '🔋 電量 ≤15%！強制切換 0121 MAIKA 省電模式（MAIKA · ZZZ），鎖定動畫與震動。'
      : '🔋 電量已恢復 >15%，解除低電量模式並恢復原本成員！');
  });

  const btnDexWall = document.getElementById('btnDexWall');
  if (btnDexWall) btnDexWall.addEventListener('click', onDexTap);

  const btnNewDex = document.getElementById('btnNewDex');
  if (btnNewDex) {
    btnNewDex.addEventListener('click', () => {
      if (state.aodMode) {
        state.aodMode = false;
        document.getElementById('btnAod').classList.remove('is-active');
      }
      let remaining = DEX_CATALOG.filter((d) => !state.collectedSet.has(d.num));
      if (remaining.length === 0) {
        // Reset back to 12/20 so visitors can replay the unlock & 20/20 complete sequence anytime!
        state.collectedSet = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
        state.scene = 'day';
        document.querySelectorAll('#sceneButtons button').forEach((b) => b.classList.toggle('is-active', b.dataset.scene === 'day'));
        if (sceneLabel) sceneLabel.textContent = 'DAY';
        remaining = DEX_CATALOG.filter((d) => !state.collectedSet.has(d.num));
      }
      const picked = remaining[Math.floor(Math.random() * remaining.length)];
      state.collectedSet.add(picked.num);
      const isComplete = state.collectedSet.size >= 20;
      refreshWatchface();
      showNewDexCelebration(picked, isComplete);
      logStatus(isComplete
        ? `🏆 獲得最後一格 #${String(picked.num).padStart(2, '0')} ${picked.label}！達成 COMPLETE 20/20! 彈窗結束將切換金色結局城堡！`
        : `✨ 首次獲得新圖鑑 #${String(picked.num).padStart(2, '0')} ${picked.label}！（目前 ${state.collectedSet.size}/20）`);
    });
  }

  const btnAod = document.getElementById('btnAod');
  btnAod.addEventListener('click', () => {
    state.aodMode = !state.aodMode;
    btnAod.classList.toggle('is-active', state.aodMode);
    refreshWatchface();
    logStatus(state.aodMode
      ? '🌙 已進入 AOD 息屏防烙印預覽（純黑 #000000＋實機 #999999 像素時間＋實機低亮度空心 =LOVE Logo #8C3B58＋每分鐘 ±6px 位移）。'
      : '☀ 已退出 AOD 模式，返回正常彩色錶面。');
  });

  // --------------------------------------------------------------------------
  // 8. SECTION 2: 10-MEMBER RPG ROSTER WALL (Real 96x96 Sprite PNGs + 16x16 Weapons)
  // --------------------------------------------------------------------------
  const rosterGrid = document.getElementById('rosterGrid');
  MEMBERS.forEach((m, idx) => {
    const card = document.createElement('article');
    card.className = `member-card${idx === 0 ? ' is-selected' : ''}`;
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `切換模擬器成員為 ${m.code} ${m.name}`);

    const statBar = (label, val, col) => `
      <div class="stat-mini">
        <span style="color:${col}">${label}</span>
        <div class="stat-mini-bar"><div class="stat-mini-fill" style="width:${Math.min(100, Math.round((val / 1200) * 100))}%;background:${col};"></div></div>
        <span style="text-align:right;color:#e2e8f0">${val}</span>
      </div>`;

    card.innerHTML = `
      <div class="member-top">
        <img class="member-avatar member-avatar-img" data-member="${m.id}" src="${ASSET}/members/${m.id}_white_0.png" alt="${m.name} 實機像素角色" width="64" height="64" />
        <div class="member-meta">
          <div class="member-code">${m.code}</div>
          <div class="member-name" style="color:${m.color}">${m.name}</div>
          <div class="member-hair-chip">
            <span class="hair-swatch" style="background:${m.hairHex}"></span>
            <span>${m.hairLabel}</span>
          </div>
        </div>
      </div>
      <div class="member-class">${m.className}</div>
      <div class="member-kv">
        <span><strong>SHOUT:</strong> ${m.critShout}</span>
        <span style="display:flex;align-items:center;gap:5px;">
          <strong>WEAPON:</strong>
          <img src="${ASSET}/weapons/w16_${m.id}.png" alt="" width="14" height="14" />
          ${m.shortWeapon}
        </span>
      </div>
      <div class="member-stats">
        ${statBar('ATK', m.stats.atk, '#f87171')}
        ${statBar('DEF', m.stats.def, '#60a5fa')}
        ${statBar('SPD', m.stats.spd, '#34d399')}
        ${statBar('STA', m.stats.sta, '#facc15')}
        ${statBar('BRS', m.stats.bres, '#f472b6')}
      </div>
    `;

    const selectMember = () => {
      state.lowBattery = false;
      state.aodMode = false;
      btnLowBat.classList.remove('is-active');
      btnAod.classList.remove('is-active');
      state.memberIdx = idx;
      refreshWatchface();
      logStatus(`⭐ 已從角色檔案牆切換出場成員：${m.code} ${m.name}（${m.className}）`);
      document.getElementById('hero').scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    card.addEventListener('click', selectMember);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectMember(); }
    });
    rosterGrid.appendChild(card);
  });

  // --------------------------------------------------------------------------
  // 9. SECTION 4: SPOILER EASTER EGG ACCORDION
  // --------------------------------------------------------------------------
  document.querySelectorAll('.spoiler-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.spoiler-card');
      const isOpen = card.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
      btn.querySelector('.spoiler-chevron').textContent = isOpen ? '[ 點擊收合 ▲ ]' : '[ 點擊展開 ▼ ]';
    });
  });

  // --------------------------------------------------------------------------
  // 10. REAL-TIME CLOCK & SPRITE ANIMATION TIMERS
  // --------------------------------------------------------------------------
  updateClock();
  refreshWatchface();
  setInterval(updateClock, 1000);
  setInterval(() => {
    if (state.lowBattery || state.aodMode) return;
    state.memberFrame = (state.memberFrame + 1) % 2;
    const m = getDisplayedMember();
    memberImg.src = `${ASSET}/members/${m.id}_${state.outfit}_${state.memberFrame}.png`;
  }, 333);
  setInterval(() => {
    if (state.lowBattery || state.aodMode) return;
    state.bossFrame = (state.bossFrame + 1) % 2;
    const brNow = resolveBearBranch();
    bossImg.src = `${ASSET}/boss/${brNow.spritePrefix}_${state.bossFrame}.png`;
  }, 500);
  setInterval(() => {
    if (state.aodMode) {
      state.aodShiftIdx = (state.aodShiftIdx + 1) % 9;
      updateAodShift();
    }
  }, 1200);
})();
