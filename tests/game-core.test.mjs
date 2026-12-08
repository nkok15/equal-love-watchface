import test from 'node:test'
import assert from 'node:assert/strict'
import {
  MEMBERS,
  DEX_CATALOG,
  createInitialState,
  computeDailyScore,
  computeCombatBuff,
  computeMemberLiveStats,
  evaluateMemberSkill,
  computeTapAttackDamage,
  syncWatchfaceState,
  resolveMemberOutfit,
  resolveBossAttackReaction,
  resolveBearBranch,
} from '../src/game-core.js'

test('10 official members have Class, Crit Shout, compact weapon, and B-RES', () => {
  assert.equal(MEMBERS.length, 10)
  assert.equal(DEX_CATALOG.length, 20)
  assert.equal(MEMBERS[0].className, 'ATHLETE CHEF')
  assert.equal(MEMBERS[0].critShout, 'MARATHON BUFF!')
  assert.equal(MEMBERS[0].stats.bres, 350)
  const risa = MEMBERS.find((m) => m.id === 'risa')
  assert.equal(risa.className, 'OJOU-SAMA DETECTIVE')
  assert.equal(risa.stats.bres, 850)
})

test('HybridCharge SCORE formula (40/40/20) & combat buff tiers', () => {
  const sc = computeDailyScore({ bioCharge: 80, steps: 10000, calories: 350 })
  // 0.8*40 + 1*40 + 1*20 = 92
  assert.equal(sc.score, 92)
  assert.equal(computeCombatBuff(92, 80).label, 'ATK +80% *')
  assert.equal(computeCombatBuff(50, 20).label, 'DEF +50%')
  assert.equal(computeCombatBuff(30, null).label, 'ATK +10%')
  assert.equal(computeCombatBuff(55, null).label, 'ATK +30%')
})

test('Class banner 5-tier upgrade (Lv.1..Lv.4/MAX), DEX 20/20 floor, and EX Bear Cannon', () => {
  const shoko = MEMBERS[0]
  assert.equal(evaluateMemberSkill(shoko, { steps: 1000 }).text, 'ATHLETE CHEF · Lv.1')
  assert.equal(evaluateMemberSkill(shoko, { steps: 1000 }).mult, 1.0)
  assert.equal(evaluateMemberSkill(shoko, { steps: 3200 }).text, 'ATHLETE CHEF · Lv.2')
  assert.equal(evaluateMemberSkill(shoko, { steps: 3200 }).mult, 1.15)
  assert.equal(evaluateMemberSkill(shoko, { steps: 0, endingUnlocked: true }).text, 'ATHLETE CHEF · Lv.2')
  assert.equal(evaluateMemberSkill(shoko, { steps: 6500 }).text, 'ATHLETE CHEF · Lv.3')
  assert.equal(evaluateMemberSkill(shoko, { steps: 6500 }).mult, 1.3)
  assert.equal(evaluateMemberSkill(shoko, { steps: 10000, todayScore: 60 }).text, 'ATHLETE CHEF · Lv.4')
  assert.equal(evaluateMemberSkill(shoko, { steps: 10000, todayScore: 60 }).mult, 1.5)
  assert.equal(evaluateMemberSkill(shoko, { steps: 10000, todayScore: 85 }).text, 'ATHLETE CHEF · ★MAX')
  assert.equal(evaluateMemberSkill(shoko, { steps: 10000, todayScore: 85 }).mult, 2.0)

  const live = computeMemberLiveStats(shoko, { sleepScore: 70, stress: 30, heartRate: 115 })
  assert.equal(live.bres.base, 350)
  assert.ok(live.bres.bonus > 0)
  assert.equal(live.atk.bonus, 30)

  const cannon = computeTapAttackDamage(shoko, { todayScore: 80 }, 10, true)
  assert.equal(cannon.isCannon, true)
  assert.equal(cannon.consumedCharge, 10)
  assert.ok(cannon.damage >= 1300)
})

test('Milestone DEX unlock returns newlyUnlockedDex and midnight resets daily bears while preserving DEX', () => {
  let st = createInitialState(55, '2026-12-07')
  st.bonusBossDamage = 6000
  st.activeMemberIndex = 3
  st.autoDeploy = true
  const s1 = syncWatchfaceState(st, '2026-12-07', { steps: 10500, sleepScore: 88 })
  assert.ok(s1.newlyUnlockedDex)
  assert.ok(s1.adventure.defeatedBosses >= 2)
  const unlockedCount = s1.collectionSummary.uniqueCount
  assert.ok(unlockedCount >= 1)

  // Roll over to next day (00:00): daily bears & charge reset to 0 (HP 100%), DEX & settings preserved!
  const s2 = syncWatchfaceState({ ...s1.state, chargeUsedSteps: 600 }, '2026-12-08', { steps: 0, distanceMeters: 0 })
  assert.equal(s2.state.chargeUsedSteps, 0)
  assert.equal(s2.state.bonusBossDamage, 0)
  assert.equal(s2.adventure.defeatedBosses, 0)
  assert.equal(s2.adventure.bossHpPct, 100)
  assert.equal(s2.state.activeMemberIndex, 3)
  assert.equal(s2.state.autoDeploy, true)
  assert.ok(s2.collectionSummary.uniqueCount >= unlockedCount)
})

test('MV 3-outfit auto-dress and Boss counter-attack character reactions', () => {
  assert.equal(resolveMemberOutfit({ steps: 10000, hour: 12 }), 'stage')
  assert.equal(resolveMemberOutfit({ steps: 5500, hour: 10 }), 'sailor')
  assert.equal(resolveMemberOutfit({ steps: 5500, hour: 21 }), 'white')
  assert.equal(resolveMemberOutfit({ steps: 1000, hour: 10 }, 'stage'), 'stage')

  assert.equal(resolveBossAttackReaction('anna', 'counter', {}, 0.2).text, 'MISS!')
  assert.equal(resolveBossAttackReaction('kiara', 'counter', { bossHpPct: 20 }).text, 'BARRIER!')
  assert.equal(resolveBossAttackReaction('risa', 'charm', {}).text, 'RESIST!')
  assert.equal(resolveBossAttackReaction('maika', 'sleepy', {}).text, 'ZZZ...')
})

test('Daily White Bear 4-stage branch system (S1..S5, EX-RAGE, EX-CHARM, KING #10, PEACE)', () => {
  assert.equal(resolveBearBranch(0, { steps: 1000, hour: 12 }).mode, 'normal')
  assert.equal(resolveBearBranch(5, { steps: 6500, hour: 14 }).mode, 'rage')
  assert.equal(resolveBearBranch(5, { steps: 6500, hour: 14 }).critBonus, 1.2)
  assert.equal(resolveBearBranch(5, { steps: 6500, hour: 23 }).mode, 'charm')
  assert.equal(resolveBearBranch(5, { steps: 2000, heartRate: 80, hour: 14 }).mode, 'charm')
  assert.equal(resolveBearBranch(9, { steps: 8000, hour: 14 }).mode, 'king')
  assert.equal(resolveBearBranch(9, { steps: 8000, hour: 14 }).title, 'KING #10')
  assert.equal(resolveBearBranch(15, { steps: 10000, hour: 14 }).mode, 'peace')
  assert.equal(resolveBearBranch(15, { steps: 10000, hour: 14, forceExChallenge: true }).mode, 'rage')
})

test('Daily 10,000-step milestone triggers once per day, guarantees DEX #16, and resets at midnight', () => {
  const st = createInitialState(77, '2026-12-08')
  const r1 = syncWatchfaceState(st, '2026-12-08', { steps: 10000 })
  assert.equal(r1.milestone10kJustTriggered, true)
  assert.equal(r1.state.milestone10kTriggered, true)
  assert.equal(r1.milestone10kDex16.num, 16)
  assert.ok(r1.state.collected.includes('dex_16'))

  // Same day subsequent sync does NOT re-trigger
  const r2 = syncWatchfaceState(r1.state, '2026-12-08', { steps: 10500 })
  assert.equal(r2.milestone10kJustTriggered, false)
  assert.equal(r2.milestone10kDex16, null)

  // Next day midnight resets milestone10kTriggered while preserving DEX #16
  const r3 = syncWatchfaceState(r2.state, '2026-12-09', { steps: 0 })
  assert.equal(r3.state.milestone10kTriggered, false)
  assert.ok(r3.state.collected.includes('dex_16'))
})
