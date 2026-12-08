// Pure JS game-core for =LOVE RPG Watchface v1.6.0 (Zero platform imports)

export const GOAL_THRESHOLD = 60
export const STEP_GOAL = 10000
export const MAX_REST_TICKETS = 3
export const STREAK_TICKET_INTERVAL = 7
export const MAX_CHARGE_STACKS = 10
export const STEPS_PER_CHARGE = 200
export const METERS_PER_BOSS = 2500
export const NORMAL_BOSS_COUNT = 5 // 12.5 km -> unlocks EX Infinite White Bear King

// Official 10 =LOVE members: code, Class, Crit Shout, Compact Weapon, Base 5-Stats (ATK/DEF/SPD/STA/B-RES)
export const MEMBERS = [
  {
    id: 'shoko', code: '0709', name: 'SHOKO', jp: '瀧脇笙古',
    className: 'ATHLETE CHEF', critShout: 'MARATHON BUFF!',
    weapon: 'Hammer & Pipe', shortWeapon: 'HAMMER/PIPE', color: 0xfacc15,
    stats: { atk: 200, def: 400, spd: 700, sta: 900, bres: 350 },
  },
  {
    id: 'maika', code: '0121', name: 'MAIKA', jp: '佐々木舞香',
    className: 'ENERGY-SAVING LEGEND STAR', critShout: 'AWAKEN!',
    weapon: 'White Bear Plush', shortWeapon: 'WHITE BEAR', color: 0xe2e8f0,
    stats: { atk: 800, def: 300, spd: 700, sta: 400, bres: 350 },
  },
  {
    id: 'iori', code: '0426', name: 'IORI', jp: '野口衣織',
    className: '2D BRAIN & SUMMONER', critShout: 'TRUE POWER!!',
    weapon: 'Chainsaw', shortWeapon: 'CHAINSAW', color: 0xc084fc,
    stats: { atk: 800, def: 300, spd: 700, sta: 400, bres: 350 },
  },
  {
    id: 'emiri', code: '0315', name: 'EMIRI', jp: '大谷映美里',
    className: 'BEAUTY BERSERKER', critShout: 'RAMEN HEAL!',
    weapon: 'Giant Hammer', shortWeapon: 'GIANT HAMMER', color: 0xf9a8d4,
    stats: { atk: 300, def: 700, spd: 500, sta: 450, bres: 600 },
  },
  {
    id: 'hitomi', code: '0119', name: 'HITOMI', jp: '髙松瞳',
    className: 'SUNSHINE LEADER', critShout: 'SPOTLIGHT ON!',
    weapon: 'Bow and Arrow', shortWeapon: 'BOW & ARROW', color: 0xf87171,
    stats: { atk: 800, def: 400, spd: 600, sta: 400, bres: 350 },
  },
  {
    id: 'hana', code: '0204', name: 'HANA', jp: '大場花菜',
    className: 'SNIPER ILLUSTRATOR', critShout: 'KAWAII!',
    weapon: 'Rifle', shortWeapon: 'RIFLE', color: 0xfb923c,
    stats: { atk: 700, def: 250, spd: 500, sta: 550, bres: 550 },
  },
  {
    id: 'kiara', code: '1126', name: 'KIARA', jp: '齋藤樹愛羅',
    className: 'GAMER BABY', critShout: 'BARRIER!',
    weapon: 'White Bouquet', shortWeapon: 'WHITE BOUQUET', color: 0xf472b6,
    stats: { atk: 1200, def: 150, spd: 500, sta: 450, bres: 250 },
  },
  {
    id: 'sana', code: '0803', name: 'SANA', jp: '諸橋沙夏',
    className: 'DRAMATIC DIVA', critShout: 'DIVA BUFF!',
    weapon: 'Giant Hammer', shortWeapon: 'GIANT HAMMER', color: 0x4ade80,
    stats: { atk: 650, def: 650, spd: 400, sta: 300, bres: 550 },
  },
  {
    id: 'anna', code: '1130', name: 'ANNA', jp: '山本杏奈',
    className: 'SMALL COMMANDER', critShout: 'LIVE REPORT!',
    weapon: 'Megaphone', shortWeapon: 'MEGAPHONE', color: 0x60a5fa,
    stats: { atk: 150, def: 750, spd: 800, sta: 500, bres: 250 },
  },
  {
    id: 'risa', code: '0811', name: 'RISA', jp: '音嶋莉沙',
    className: 'OJOU-SAMA DETECTIVE', critShout: 'INTEL LOCK!',
    weapon: 'White Bear Plush', shortWeapon: 'WHITE BEAR', color: 0x67e8f9,
    stats: { atk: 250, def: 950, spd: 250, sta: 250, bres: 850 },
  },
]

// 20-Item MV DEX Catalog:
// #01..#10: 10 official weapons
// #11..#15: 5 White Bear Army Bosses (incl. MV Pink-Heart Bear & EX King)
// #16..#20: 5 MV hidden story props
export const DEX_CATALOG = [
  ...MEMBERS.map((m, idx) => ({
    num: idx + 1,
    id: `dex_${String(idx + 1).padStart(2, '0')}`,
    kind: 'weapon',
    icon: `weapons/w16_${m.id}`,
    label: `${m.name} ${m.shortWeapon}`,
  })),
  { num: 11, id: 'dex_11', kind: 'boss', icon: 'dex/dex_11', label: 'WHITE BEAR', hint: 'HINT: DEFEAT S1-S5 BEAR' },
  { num: 12, id: 'dex_12', kind: 'boss', icon: 'dex/dex_12', label: 'RAGE BEAR', hint: 'HINT: EX-RAGE (6000+ STEPS)' },
  { num: 13, id: 'dex_13', kind: 'boss', icon: 'dex/dex_13', label: 'CHARM BEAR', hint: 'HINT: EX-CHARM (NIGHT / STRESS)' },
  { num: 14, id: 'dex_14', kind: 'boss', icon: 'dex/dex_14', label: 'KING BEAR', hint: 'HINT: DEFEAT #10 EX-KING' },
  { num: 15, id: 'dex_15', kind: 'boss', icon: 'dex/dex_15', label: 'PEACE BEAR', hint: 'HINT: REACH 15 KILLS (PEACE)' },
  { num: 16, id: 'dex_16', kind: 'mv', icon: 'dex/dex_16', label: 'WHITE FLAG' },
  { num: 17, id: 'dex_17', kind: 'mv', icon: 'dex/dex_17', label: 'SAILOR BOW' },
  { num: 18, id: 'dex_18', kind: 'mv', icon: 'dex/dex_18', label: 'CLOUD TEACUP' },
  { num: 19, id: 'dex_19', kind: 'mv', icon: 'dex/dex_19', label: 'BEAR CANNON' },
  { num: 20, id: 'dex_20', kind: 'mv', icon: 'dex/dex_20', label: 'PINK TORCH' },
]

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v
}

function isValidPos(v) {
  return typeof v === 'number' && !Number.isNaN(v) && v >= 0
}

export function hashString32(str) {
  let h = 2166136261 >>> 0
  const s = String(str)
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619) >>> 0
  }
  return h >>> 0
}

export function mulberry32(seed32) {
  let a = seed32 >>> 0
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function createInitialState(seed, todayKey) {
  const numericSeed = typeof seed === 'number' ? seed >>> 0 : hashString32(seed || 'equal-love-v16')
  return {
    version: 3,
    seed: numericSeed,
    activeMemberIndex: 0, // 0 = SHOKO (0709)
    autoDeploy: false,
    xp: 0,
    level: 1,
    streak: 0,
    bestStreak: 0,
    restTickets: 0,
    collected: [], // array of dex_01..dex_20 IDs
    milestonesClaimed: {},
    adventureMeters: 0,
    chargeUsedSteps: 0,
    bonusBossDamage: 0,
    highestClassRankToday: 1,
    milestone10kTriggered: false,
    peaceTreatyTriggeredToday: false,
    peaceChallengeOverride: false,
    lastActiveDate: todayKey || null,
    currentDaySnapshot: null,
    settled: {},
  }
}

export function getMemberById(id) {
  for (let i = 0; i < MEMBERS.length; i += 1) {
    if (MEMBERS[i].id === id) return MEMBERS[i]
  }
  return MEMBERS[0]
}

export function cycleActiveMember(state) {
  return {
    ...state,
    autoDeploy: false,
    activeMemberIndex: ((state.activeMemberIndex || 0) + 1) % MEMBERS.length,
  }
}

export function pickAutoDeployMember(ctx = {}) {
  const bio = typeof ctx.bioCharge === 'number' ? ctx.bioCharge : null
  const hr = Number(ctx.heartRate) || 0
  const steps = Number(ctx.steps) || 0
  const cal = Number(ctx.calories) || 0
  const sleep = Number(ctx.sleepScore) || 0
  const stress = Number(ctx.stress) || 0
  const bat = typeof ctx.battery === 'number' ? ctx.battery : 100

  if (bio !== null && bio <= 25) return getMemberById(bat <= 25 ? 'kiara' : 'maika')
  if (bat <= 20) return getMemberById('kiara')
  if (hr >= 135) return getMemberById('iori')
  if (steps >= 5000) return getMemberById('shoko')
  if (cal >= 350) return getMemberById('emiri')
  if (sleep >= 80 && stress > 0 && stress <= 35) return getMemberById('risa')
  if (stress >= 65) return getMemberById('hana')
  return MEMBERS[0]
}

export function getActiveMember(state, ctx = null) {
  if (state && state.autoDeploy && ctx) return pickAutoDeployMember(ctx)
  const idx = (state && typeof state.activeMemberIndex === 'number' ? state.activeMemberIndex : 0) % MEMBERS.length
  return MEMBERS[idx >= 0 ? idx : 0]
}

/**
 * v1.6.0 HybridCharge SCORE formula (0..100):
 * - BioCharge (fallback: sleepScore) = 40%
 * - Steps / 10,000 = 40%
 * - TrainingLoad / Calories = 20%
 * Missing categories are removed from the denominator so the watch is never penalized.
 */
export function computeDailyScore(metrics = {}) {
  let weightedSum = 0
  let totalWeight = 0

  // 1. BioCharge (40%, fallback: sleepScore / sleepMinutes)
  let energyRatio = null
  if (isValidPos(metrics.bioCharge) && metrics.bioCharge > 0) {
    energyRatio = clamp(metrics.bioCharge / 100, 0, 1)
  } else if (isValidPos(metrics.sleepScore) && metrics.sleepScore > 0) {
    energyRatio = clamp(metrics.sleepScore / 100, 0, 1)
  } else if (isValidPos(metrics.sleepMinutes) && metrics.sleepMinutes > 0) {
    energyRatio = clamp(metrics.sleepMinutes / 480, 0, 1)
  }
  if (energyRatio !== null) {
    weightedSum += energyRatio * 40
    totalWeight += 40
  }

  // 2. Steps / 10,000 (40%)
  if (isValidPos(metrics.steps)) {
    weightedSum += clamp(metrics.steps / STEP_GOAL, 0, 1) * 40
    totalWeight += 40
  }

  // 3. Training Load & Active Calories (20%)
  const loadRatios = []
  if (isValidPos(metrics.trainingLoad) && metrics.trainingLoad > 0) {
    loadRatios.push(clamp(metrics.trainingLoad / 100, 0, 1))
  }
  if (isValidPos(metrics.calories)) {
    const calTarget = isValidPos(metrics.calorieTarget) && metrics.calorieTarget > 0 ? metrics.calorieTarget : 350
    loadRatios.push(clamp(metrics.calories / calTarget, 0, 1))
  }
  if (loadRatios.length > 0) {
    let sum = 0
    for (let i = 0; i < loadRatios.length; i += 1) sum += loadRatios[i]
    weightedSum += (sum / loadRatios.length) * 20
    totalWeight += 20
  }

  if (totalWeight === 0) return { score: 0, totalWeight: 0, hasData: false }
  return { score: Math.round((weightedSum / totalWeight) * 100), totalWeight, hasData: true }
}

/**
 * Combat Buff Evaluation from SCORE + BioCharge (displayed on line 2 of SCORE card & applied to attack)
 */
export function computeCombatBuff(score, bioCharge = null) {
  const bio = typeof bioCharge === 'number' ? bioCharge : null
  if (bio !== null && bio <= 25) {
    return { label: 'DEF +50%', atkMult: 1.0, defMode: true, isGold: false }
  }
  if (score >= 85 && (bio === null || bio >= 75)) {
    return { label: 'ATK +80% *', atkMult: 1.8, defMode: false, isGold: true }
  }
  if (score >= 70) return { label: 'ATK +50%', atkMult: 1.5, defMode: false, isGold: false }
  if (score >= 40) return { label: 'ATK +30%', atkMult: 1.3, defMode: false, isGold: false }
  return { label: 'ATK +10%', atkMult: 1.1, defMode: false, isGold: false }
}

export function rollDexForKey(seed, key) {
  const h = hashString32(`${seed >>> 0}:${key}:equal-love-dex16`)
  const rng = mulberry32(h)
  return DEX_CATALOG[Math.floor(rng() * DEX_CATALOG.length)] || DEX_CATALOG[0]
}

export function xpRequiredForLevel(level) {
  return 100 + (Math.max(1, Number(level) || 1) - 1) * 60
}

export function computeLevelFromXp(totalXp) {
  let xp = Math.max(0, Math.floor(Number(totalXp) || 0))
  let level = 1
  while (xp >= xpRequiredForLevel(level)) {
    xp -= xpRequiredForLevel(level)
    level += 1
  }
  return { level, xpInLevel: xp, xpForNext: xpRequiredForLevel(level) }
}

export function computeAdventureProgress(totalMeters, bonusDamage = 0) {
  const meters = Math.max(0, Math.floor(Number(totalMeters) || 0))
  const effectiveMeters = meters + Math.max(0, Math.floor(Number(bonusDamage) || 0))
  const defeatedBosses = Math.floor(effectiveMeters / METERS_PER_BOSS)
  const isExMode = defeatedBosses >= NORMAL_BOSS_COUNT
  const metersInBoss = effectiveMeters % METERS_PER_BOSS
  const bossHpPct = clamp(100 - Math.round((metersInBoss / METERS_PER_BOSS) * 100), 0, 100)

  if (isExMode) {
    const exKills = defeatedBosses - NORMAL_BOSS_COUNT
    return { totalMeters: meters, defeatedBosses, isExMode: true, exKills, stageCode: `EX-${exKills + 1}`, bossHpPct }
  }
  return { totalMeters: meters, defeatedBosses, isExMode: false, exKills: 0, stageCode: `1-${defeatedBosses + 1}`, bossHpPct }
}

export function computeChargeStacks(steps, chargeUsedSteps = 0, bioCharge = null) {
  const stepGain = Math.max(0, (Number(steps) || 0) - (Number(chargeUsedSteps) || 0))
  const rate = typeof bioCharge === 'number' && bioCharge >= 75 ? 1.2 : 1.0
  return clamp(Math.floor((stepGain * rate) / STEPS_PER_CHARGE), 0, MAX_CHARGE_STACKS)
}

/**
 * Dynamic 5-Stat Breakdown (returns { base, bonus, total } for ATK, DEF, SPD, STA, B-RES)
 */
export function computeMemberLiveStats(member, ctx = {}) {
  const base = (member && member.stats) || { atk: 500, def: 500, spd: 500, sta: 500, bres: 500 }
  const hr = Number(ctx.heartRate) || 0
  const stand = Number(ctx.stand) || 0
  const bat = typeof ctx.battery === 'number' ? clamp(ctx.battery, 0, 100) : 80
  const steps = Number(ctx.steps) || 0
  const cal = Number(ctx.calories) || 0
  const pai = Number(ctx.paiToday) || 0
  const sleep = Number(ctx.sleepScore) || 0
  const stress = typeof ctx.stress === 'number' ? ctx.stress : 0

  const atkBonus = hr >= 140 ? Math.round(base.atk * 0.35) : hr >= 110 ? Math.round(base.atk * 0.15) : 0
  const defBonus = Math.min(180, stand * 10 + Math.round(bat * 0.5))
  const spdBonus = Math.min(200, Math.round(clamp(steps / STEP_GOAL, 0, 1) * 180))
  const staBonus = Math.min(220, Math.floor(cal / 4) + pai * 5)
  const bresBonus = Math.round(sleep * 1.2) + (stress > 0 && stress <= 40 ? 50 : 0)

  return {
    atk: { base: base.atk, bonus: atkBonus, total: base.atk + atkBonus },
    def: { base: base.def, bonus: defBonus, total: base.def + defBonus },
    spd: { base: base.spd, bonus: spdBonus, total: base.spd + spdBonus },
    sta: { base: base.sta, bonus: staBonus, total: base.sta + staBonus },
    bres: { base: base.bres, bonus: bresBonus, total: base.bres + bresBonus },
  }
}

/**
 * 5-Tier Daily Class Level System (resets at 00:00; DEX 20/20 grants Lv.2 floor):
 * - ★MAX (5): steps >= 10,000 AND (score >= 80 OR defeatedBosses >= 5 / EX) -> #FFD54F, x2.00
 * - Lv.4 (4): steps >= 10,000 OR defeatedBosses >= 5 / EX -> #C77DFF, x1.50
 * - Lv.3 (3): steps >= 6,000 OR defeatedBosses >= 3 -> #FF7EB3, x1.30
 * - Lv.2 (2): steps >= 3,000 OR defeatedBosses >= 1 OR DEX 20/20 -> #69F0AE, x1.15
 * - Lv.1 (1): default -> #7CC4FF, x1.00
 */
export function evaluateClassRank(ctx = {}) {
  const steps = Number(ctx.steps) || 0
  const score = Number(ctx.todayScore) || 0
  const defeated = Number(ctx.defeatedBosses) || 0
  const isEx = Boolean(ctx.isExMode) || defeated >= NORMAL_BOSS_COUNT
  const hasFullDex = Boolean(ctx.endingUnlocked)

  if (steps >= STEP_GOAL && (score >= 80 || isEx)) {
    return { rank: 5, tier: 'max', tag: '★MAX', color: 0xffd54f, mult: 2.0, isGoldDmg: true }
  }
  if (steps >= STEP_GOAL || isEx) {
    return { rank: 4, tier: 'lv4', tag: 'Lv.4', color: 0xc77dff, mult: 1.5, isGoldDmg: false }
  }
  if (steps >= 6000 || defeated >= 3) {
    return { rank: 3, tier: 'lv3', tag: 'Lv.3', color: 0xff7eb3, mult: 1.3, isGoldDmg: false }
  }
  if (steps >= 3000 || defeated >= 1 || hasFullDex) {
    return { rank: 2, tier: 'lv2', tag: 'Lv.2', color: 0x69f0ae, mult: 1.15, isGoldDmg: false }
  }
  return { rank: 1, tier: 'lv1', tag: 'Lv.1', color: 0x7cc4ff, mult: 1.0, isGoldDmg: false }
}

/**
 * Central Banner evaluation:
 * Preserves official Class name + 5-tier rank (Lv.1..Lv.4 / ★MAX) or COMBO / DEBUFF
 */
export function evaluateMemberSkill(member, ctx = {}) {
  const m = typeof member === 'string' ? getMemberById(member) : member
  const steps = Number(ctx.steps) || 0
  const hr = Number(ctx.heartRate) || 0
  const sleep = Number(ctx.sleepScore) || 0
  const stress = typeof ctx.stress === 'number' ? ctx.stress : 0
  const bio = typeof ctx.bioCharge === 'number' ? ctx.bioCharge : null
  const rankInfo = evaluateClassRank(ctx)

  if (stress >= 65) return { tier: 'debuff', rank: rankInfo.rank, color: 0xe11d48, icon: 'stress', text: 'CHARM WAVE! WALK 100', mult: 0.85, isGoldDmg: false }
  if (bio !== null && bio <= 25) return { tier: 'debuff', rank: rankInfo.rank, color: 0xe11d48, icon: 'bat', text: `${m.className} · REST`, mult: 0.9, isGoldDmg: false }
  if (hr >= 135 && steps >= 5000) return { tier: 'combo', rank: rankInfo.rank, color: 0xffd54f, icon: 'hr', text: 'SHOKO×HITOMI COMBO', mult: 1.6, isGoldDmg: true }
  if (sleep >= 80 && stress > 0 && stress <= 35) return { tier: 'combo', rank: rankInfo.rank, color: 0xffd54f, icon: 'sleep', text: 'SHOKO×RISA COMBO', mult: 1.5, isGoldDmg: true }

  const iconByMember = {
    shoko: 'step', maika: 'sleep', iori: 'hr', emiri: 'cal', hitomi: 'step',
    hana: 'stress', kiara: 'bat', sana: 'cal', anna: 'step', risa: 'sleep',
  }
  const icon = iconByMember[m.id] || 'step'
  return {
    tier: rankInfo.tier,
    rank: rankInfo.rank,
    tag: rankInfo.tag,
    color: rankInfo.color,
    icon,
    text: `${m.className} · ${rankInfo.tag}`,
    mult: rankInfo.mult,
    isGoldDmg: rankInfo.isGoldDmg,
  }
}

/**
 * Tap attack damage:
 * - Base tap: 8%..12% of Boss HP (200..300) * SCORE combat buff
 * - Charge crit: 25%..35% of Boss HP (625..875) * SCORE combat buff
 * - EX Mode + 10 charge stacks: White Bear Cannon Beam!
 */
/**
 * Daily White Bear Defeated Branch System (resets at 00:00):
 * - 1..5 (S1..S5): Main 5 bosses (#11..#15)
 * - 6..9 / EX:
 *   - Late night (22:00-05:00) OR (steps < 6000 && hr < 100) -> EX-CHARM (#D580FF, counter triggers CHARM WAVE!)
 *   - steps >= 6000 OR hr >= 100 -> EX-RAGE (#FF5252, player crit +20%)
 * - Multiple of 10 (#10, #20...): EX-KING (#FFD54F, KING #10; defeat guarantees 1 uncollected DEX)
 * - >= 15 defeated (unless forceExChallenge): PEACE (#FF7EB3, no counter-attack, tap pets bear for +LOVE)
 */
export function resolveBearBranch(defeatedBosses = 0, ctx = {}) {
  const defeated = Math.max(0, Math.floor(Number(defeatedBosses) || 0))
  const currentNum = defeated + 1
  const steps = Number(ctx.steps) || 0
  const hr = Number(ctx.heartRate) || 0
  const hour = typeof ctx.hour === 'number' ? ctx.hour : 12
  const forceEx = Boolean(ctx.forceExChallenge)

  if (defeated >= 15 && !forceEx) {
    return {
      mode: 'peace',
      spritePrefix: 'bear_peace',
      currentNum,
      title: 'PEACE ♥',
      hudTag: `♥${defeated}`,
      borderColor: 0xff7eb3,
      critBonus: 1.0,
      counterType: null,
      isKing: false,
      isPeace: true,
    }
  }
  if (currentNum >= 10 && currentNum % 10 === 0) {
    return {
      mode: 'king',
      spritePrefix: 'bear_king',
      currentNum,
      title: `KING #${currentNum}`,
      hudTag: `K${currentNum}`,
      borderColor: 0xffd54f,
      critBonus: 1.0,
      counterType: 'counter',
      isKing: true,
      isPeace: false,
    }
  }
  if (currentNum > NORMAL_BOSS_COUNT) {
    const isLateNight = hour >= 22 || hour < 5
    const isRage = !isLateNight && (steps >= 6000 || hr >= 100)
    if (isRage) {
      return {
        mode: 'rage',
        spritePrefix: 'bear_rage',
        currentNum,
        title: `EX-RAGE #${currentNum}`,
        hudTag: `#${currentNum}`,
        borderColor: 0xff5252,
        critBonus: 1.2,
        counterType: 'counter',
        isKing: false,
        isPeace: false,
      }
    }
    return {
      mode: 'charm',
      spritePrefix: 'bear_charm',
      currentNum,
      title: `EX-CHARM #${currentNum}`,
      hudTag: `#${currentNum}`,
      borderColor: 0xd580ff,
      critBonus: 1.0,
      counterType: 'charm',
      isKing: false,
      isPeace: false,
    }
  }
  return {
    mode: 'normal',
    spritePrefix: 'bear',
    currentNum,
    title: 'HP',
    hudTag: `S${currentNum}`,
    borderColor: 0xb4b0d4,
    critBonus: 1.0,
    counterType: 'counter',
    isKing: false,
    isPeace: false,
  }
}

export function computeTapAttackDamage(member, ctx = {}, chargeStacks = 0, isExMode = false) {
  const live = computeMemberLiveStats(member, ctx)
  const skill = evaluateMemberSkill(member, ctx)
  const buff = computeCombatBuff(Number(ctx.todayScore) || 0, ctx.bioCharge)
  const branch = resolveBearBranch(ctx.defeatedBosses || 0, ctx)

  const atkFactor = clamp((live.atk.total - 150) / 1150, 0, 1)
  const isCannon = (isExMode || branch.isKing) && chargeStacks >= MAX_CHARGE_STACKS
  const isCrit = chargeStacks > 0

  let pct = isCannon ? 0.55 : isCrit ? (0.25 + atkFactor * 0.10) : (0.08 + atkFactor * 0.04)
  pct *= buff.atkMult
  if (skill.mult > 1.0) pct *= skill.mult
  if (isCrit && branch.critBonus > 1.0) pct *= branch.critBonus

  const damage = Math.max(200, Math.round(METERS_PER_BOSS * pct))
  return {
    damage,
    isCrit,
    isCannon,
    consumedCharge: isCannon ? MAX_CHARGE_STACKS : isCrit ? 1 : 0,
  }
}

export function applyMilestoneDexDrops(state, todayKey, metrics, defeatedBosses) {
  const milestones = []
  if ((metrics.steps || 0) >= 10000) milestones.push('ms_10k_steps')
  if ((metrics.calories || 0) >= 500) milestones.push('ms_500_cal')
  if ((metrics.sleepScore || 0) >= 85) milestones.push('ms_85_sleep')
  if ((metrics.paiToday || 0) >= 100) milestones.push('ms_100_pai')
  if (defeatedBosses >= 3) milestones.push('ms_3_boss')
  // Every EX-KING defeated (#10, #20, ...) guarantees 1 uncollected DEX item!
  const kingsDefeated = Math.floor((defeatedBosses || 0) / 10)
  for (let k = 1; k <= kingsDefeated; k += 1) {
    milestones.push(`ms_king_${k * 10}`)
  }

  let next = state
  let newlyUnlocked = null
  for (let i = 0; i < milestones.length; i += 1) {
    const key = `${todayKey}:${milestones[i]}`
    if (!next.milestonesClaimed[key]) {
      // Pick an uncollected DEX item deterministically if any remain
      const remaining = DEX_CATALOG.filter((d) => next.collected.indexOf(d.id) === -1)
      const pool = remaining.length > 0 ? remaining : DEX_CATALOG
      const item = pool[hashString32(`${next.seed}:${key}`) % pool.length]
      const collected = next.collected.slice()
      if (collected.indexOf(item.id) === -1) {
        collected.push(item.id)
        newlyUnlocked = item
      }
      next = {
        ...next,
        collected,
        milestonesClaimed: { ...next.milestonesClaimed, [key]: item.id },
      }
    }
  }
  return { state: next, newlyUnlocked }
}

export function addDaysToDateKey(dateKey, deltaDays) {
  const [y, m, d] = String(dateKey).split('-').map(Number)
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays))
  return `${dt.getUTCFullYear()}-${dt.getUTCMonth() + 1 < 10 ? '0' : ''}${dt.getUTCMonth() + 1}-${dt.getUTCDate() < 10 ? '0' : ''}${dt.getUTCDate()}`
}

export function diffDaysDateKey(fromKey, toKey) {
  const [y1, m1, d1] = String(fromKey).split('-').map(Number)
  const [y2, m2, d2] = String(toKey).split('-').map(Number)
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000)
}

export function settleSingleDay(state, dateKey, snapshotOrNull, threshold = GOAL_THRESHOLD) {
  if (state.settled[dateKey]) return state
  const next = { ...state, collected: state.collected.slice(), settled: { ...state.settled } }
  const scoreInfo = snapshotOrNull ? computeDailyScore(snapshotOrNull) : { score: 0, hasData: false }
  const passed = scoreInfo.hasData && scoreInfo.score >= threshold

  if (snapshotOrNull) {
    let dayMeters = 0
    if (isValidPos(snapshotOrNull.distanceMeters) && snapshotOrNull.distanceMeters > 0) dayMeters = Math.floor(snapshotOrNull.distanceMeters)
    else if (isValidPos(snapshotOrNull.steps) && snapshotOrNull.steps > 0) dayMeters = Math.floor(snapshotOrNull.steps * 0.75)
    next.adventureMeters += dayMeters
  }

  let usedRestTicket = false
  let itemId = null
  let xpGained = 0

  if (passed) {
    next.streak += 1
    if (next.streak > next.bestStreak) next.bestStreak = next.streak
    if (next.streak % STREAK_TICKET_INTERVAL === 0 && next.restTickets < MAX_REST_TICKETS) next.restTickets += 1
    xpGained = Math.round((100 + Math.max(0, scoreInfo.score - threshold)) * (1 + Math.min(1.0, (next.streak - 1) * 0.1)))
    next.xp += xpGained
    next.level = computeLevelFromXp(next.xp).level
    const item = rollDexForKey(next.seed, dateKey)
    itemId = item.id
    if (next.collected.indexOf(itemId) === -1) next.collected.push(itemId)
  } else if (next.streak > 0 && next.restTickets > 0) {
    next.restTickets -= 1
    usedRestTicket = true
  } else {
    next.streak = 0
  }

  next.settled[dateKey] = { score: scoreInfo.score, passed, usedRestTicket, itemId, xpGained, streakAfter: next.streak }
  return next
}

export function syncWatchfaceState(state, todayKey, todayMetrics) {
  let next = state
  if (next.lastActiveDate && next.lastActiveDate < todayKey) {
    const gap = Math.min(diffDaysDateKey(next.lastActiveDate, todayKey), 365)
    for (let i = 0; i < gap; i += 1) {
      const dayKey = addDaysToDateKey(next.lastActiveDate, i)
      const snap = next.currentDaySnapshot && next.currentDaySnapshot.dateKey === dayKey ? next.currentDaySnapshot : null
      next = settleSingleDay(next, dayKey, snap)
    }
    // Midnight 00:00 reset: reset today's defeated white bears, Boss HP (100%), step charge, daily Class rank, 10k flag, and peace flags;
    // DEX collected & member/autoDeploy settings are permanently preserved!
    next = {
      ...next,
      chargeUsedSteps: 0,
      bonusBossDamage: 0,
      highestClassRankToday: 1,
      milestone10kTriggered: false,
      peaceTreatyTriggeredToday: false,
      peaceChallengeOverride: false,
    }
  }

  const m = todayMetrics || {}
  const todayScore = computeDailyScore(m)
  next = { ...next, lastActiveDate: todayKey, currentDaySnapshot: { dateKey: todayKey, ...m } }

  let todayMeters = 0
  if (isValidPos(m.distanceMeters) && m.distanceMeters > 0) todayMeters = Math.floor(m.distanceMeters)
  else if (isValidPos(m.steps) && m.steps > 0) todayMeters = Math.floor(m.steps * 0.75)

  // Daily boss progress resets cleanly at 00:00 (based on today's distance + today's tap damage)
  const adventure = computeAdventureProgress(todayMeters, next.bonusBossDamage || 0)

  // Daily 10,000-step milestone celebration (once per day, guarantees DEX #16 WHITE FLAG if uncollected)
  let milestone10kJustTriggered = false
  let milestone10kDex16 = null
  if ((m.steps || 0) >= STEP_GOAL && !next.milestone10kTriggered) {
    milestone10kJustTriggered = true
    const dex16 = DEX_CATALOG[15] // #16 WHITE FLAG
    const collected = next.collected.slice()
    const milestonesClaimed = { ...next.milestonesClaimed }
    if (dex16 && collected.indexOf(dex16.id) === -1) {
      collected.push(dex16.id)
      milestone10kDex16 = dex16
      milestonesClaimed[`${todayKey}:ms_10k_flag16`] = dex16.id
    }
    next = { ...next, milestone10kTriggered: true, collected, milestonesClaimed }
  }

  const msRes = applyMilestoneDexDrops(next, todayKey, m, adventure.defeatedBosses)
  next = msRes.state

  const combatBuff = computeCombatBuff(todayScore.score, m.bioCharge)
  const chargeStacks = computeChargeStacks(m.steps, next.chargeUsedSteps, m.bioCharge)
  const endingUnlocked = next.collected.length >= DEX_CATALOG.length
  const classRank = evaluateClassRank({
    steps: m.steps,
    todayScore: todayScore.score,
    defeatedBosses: adventure.defeatedBosses,
    isExMode: adventure.isExMode,
    endingUnlocked,
  })
  const prevRank = typeof next.highestClassRankToday === 'number' ? next.highestClassRankToday : 1
  let classUpRank = null
  if (classRank.rank > prevRank) {
    classUpRank = classRank
    next = { ...next, highestClassRankToday: classRank.rank }
  }
  let peaceTreatyJustTriggered = false
  if (adventure.defeatedBosses >= 15 && !next.peaceTreatyTriggeredToday) {
    peaceTreatyJustTriggered = true
    next = { ...next, peaceTreatyTriggeredToday: true }
  }
  const bearBranch = resolveBearBranch(adventure.defeatedBosses, {
    steps: m.steps,
    heartRate: m.heartRate,
    hour: typeof m.hour === 'number' ? m.hour : 12,
    forceExChallenge: Boolean(next.peaceChallengeOverride),
  })

  return {
    state: next,
    activeMember: getActiveMember(next, m),
    todayScore,
    combatBuff,
    newlyUnlockedDex: msRes.newlyUnlocked,
    milestone10kJustTriggered,
    milestone10kDex16,
    classRank,
    classUpRank,
    bearBranch,
    peaceTreatyJustTriggered,
    chargeStacks,
    endingUnlocked,
    levelInfo: computeLevelFromXp(next.xp),
    adventure,
    collectionSummary: {
      uniqueCount: next.collected.length,
      totalCatalog: DEX_CATALOG.length,
    },
  }
}

/**
 * MV 3-Outfit Auto-Dress System:
 * Priority: stage (10k steps / ATK+80% / EX high-energy) > sailor (daytime 06-17 + steps>=5k or HR>=105) > white
 */
export function resolveMemberOutfit(ctx = {}, manualOutfit = null) {
  if (manualOutfit === 'white' || manualOutfit === 'sailor' || manualOutfit === 'stage') {
    return manualOutfit
  }
  const steps = Number(ctx.steps) || 0
  const hr = Number(ctx.heartRate) || 0
  const hour = typeof ctx.hour === 'number' ? ctx.hour : 12
  const score = Number(ctx.todayScore) || 0
  const isEx = Boolean(ctx.isExMode)
  const isGoldBuff = Boolean(ctx.isGoldBuff)

  if (steps >= STEP_GOAL || isGoldBuff || (isEx && score >= 70)) {
    return 'stage'
  }
  if (hour >= 6 && hour < 18 && (steps >= 5000 || hr >= 105)) {
    return 'sailor'
  }
  return 'white'
}

/**
 * Resolve White Bear Boss active attack reaction by official member personality & B-RES.
 * attackType: 'counter' | 'ambush' | 'charm' | 'sleepy'
 */
export function resolveBossAttackReaction(member, attackType, ctx = {}, roll01 = 0.5) {
  const m = typeof member === 'string' ? getMemberById(member) : member
  const live = computeMemberLiveStats(m, ctx)
  const bossHp = typeof ctx.bossHpPct === 'number' ? ctx.bossHpPct : 100

  if (attackType === 'sleepy') {
    if (m.id === 'maika') return { text: 'ZZZ...', recoil: false, vfx: 'bear_charm' }
    return { text: 'SLEEPY HUG!', recoil: true, vfx: 'bear_charm' }
  }
  if (attackType === 'charm') {
    if (m.id === 'risa' || live.bres.total >= 600) {
      return { text: 'RESIST!', recoil: false, vfx: 'bear_charm' }
    }
    return { text: 'CHARMED!', recoil: true, vfx: 'bear_charm' }
  }
  if (m.id === 'kiara' && bossHp <= 25) {
    return { text: 'BARRIER!', recoil: false, vfx: 'bear_claw' }
  }
  if (m.id === 'anna' && roll01 < 0.7) {
    return { text: 'MISS!', recoil: false, vfx: 'bear_claw' }
  }
  return {
    text: attackType === 'ambush' ? 'AMBUSH!' : 'OUCH!',
    recoil: true,
    vfx: 'bear_claw',
  }
}
