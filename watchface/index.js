import { createWidget, widget, prop, align, text_style, anim_status, event, data_type } from '@zos/ui'
import { Time, Step, HeartRate, Battery, Distance, Calorie, Pai, Sleep, Stress, Stand, Vibrator } from '@zos/sensor'
import { getScene, SCENE_AOD } from '@zos/app'
import { getDeviceInfo } from '@zos/device'
import { px, log } from '@zos/utils'
import { get as loadSave, set as writeSave } from '../src/storage-adapter'
import {
  STEP_GOAL,
  STEPS_PER_CHARGE,
  DEX_CATALOG,
  createInitialState,
  cycleActiveMember,
  syncWatchfaceState,
  evaluateMemberSkill,
  computeTapAttackDamage,
  computeMemberLiveStats,
  resolveMemberOutfit,
  resolveBossAttackReaction,
} from '../src/game-core'

const logger = log.getLogger('equal-love-wf')
const SAVE_KEY = 'equal_love_save_v3'
const WEEKDAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
const MEMBER_BASE_X = 201 // moved +25px right toward White Bear
const MEMBER_LUNGE_X = 229 // +28px lunge on tap attack
const MEMBER_RECOIL_X = 195 // -6px recoil when hit by White Bear
const BOSS_BASE_X = 319 // moved -15px left toward member
const BOSS_LUNGE_X = 299 // -20px lunge when White Bear counter-attacks

function pad2(n) {
  const num = Number(n) || 0
  return num < 10 ? `0${num}` : `${num}`
}

function safeSetText(w, text) {
  if (!w) return
  try { w.setProperty(prop.TEXT, String(text)) } catch (_e) {
    try { w.setProperty(prop.MORE, { text: String(text) }) } catch (_e2) {}
  }
}

function safeSetSrc(w, src) {
  if (!w) return
  try { w.setProperty(prop.SRC, src) } catch (_e) {}
}

function safeSetVis(w, vis) {
  if (!w) return
  try { w.setProperty(prop.VISIBLE, vis) } catch (_e) {}
}

function safeSetAnimStatus(w, st) {
  if (!w) return
  try { w.setProperty(prop.ANIM_STATUS, st) } catch (_e) {}
}

function getTodayKey(timeSensor) {
  try { return `${timeSensor.getFullYear()}-${pad2(timeSensor.getMonth())}-${pad2(timeSensor.getDate())}` } catch (_e) { return '2026-01-01' }
}

function buildDeviceSeed(timeSensor) {
  try { const info = getDeviceInfo(); if (info && info.uuid) return String(info.uuid) } catch (_e) {}
  try { if (timeSensor) return `el-${timeSensor.getTime()}` } catch (_e) {}
  return 'equal-love-seed'
}

// Create 10 discrete pixel blocks toggled via prop.VISIBLE (NEVER mutates FILL_RECT width!)
function createDiscreteBar(x0, y0, count, blockW, blockH, gap, onColor, offColor) {
  const tracks = []
  const fills = []
  for (let i = 0; i < count; i += 1) {
    const bx = x0 + i * (blockW + gap)
    tracks.push(createWidget(widget.FILL_RECT, { x: px(bx), y: px(y0), w: px(blockW), h: px(blockH), radius: px(2), color: offColor }))
    fills.push(createWidget(widget.FILL_RECT, { x: px(bx), y: px(y0), w: px(blockW), h: px(blockH), radius: px(2), color: onColor }))
  }
  return {
    tracks,
    fills,
    setFilled(n) {
      const clamped = n < 0 ? 0 : n > count ? count : n
      for (let i = 0; i < count; i += 1) {
        safeSetVis(fills[i], i < clamped)
      }
    },
    setVisible(vis) {
      for (let i = 0; i < count; i += 1) {
        safeSetVis(tracks[i], vis)
        if (!vis) safeSetVis(fills[i], false)
      }
    },
  }
}

function createNormalPixelClock() {
  const x0 = 124
  const y0 = 60
  const hmWidgets = [
    { x: x0, src: 'images/digits/big_0.png' },
    { x: x0 + 40, src: 'images/digits/big_0.png' },
    { x: x0 + 80, src: 'images/digits/big_colon.png' },
    { x: x0 + 106, src: 'images/digits/big_0.png' },
    { x: x0 + 146, src: 'images/digits/big_0.png' },
  ].map((s) => createWidget(widget.IMG, { x: px(s.x), y: px(y0), src: s.src }))

  const sx0 = x0 + 189
  const sy0 = 86
  let useNativeSec = false
  let secWidgets = null
  try {
    if (widget.IMG_TIME) {
      createWidget(widget.IMG_TIME, {
        second_startX: px(sx0 + 12),
        second_startY: px(sy0),
        second_array: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `images/digits/sec_${d}.png`),
        second_zero: 1,
        second_space: px(3),
      })
      createWidget(widget.IMG, { x: px(sx0), y: px(sy0), src: 'images/digits/sec_colon.png' })
      useNativeSec = true
    }
  } catch (_e) {
    useNativeSec = false
  }

  if (!useNativeSec) {
    secWidgets = [
      { x: sx0, src: 'images/digits/sec_colon.png' },
      { x: sx0 + 12, src: 'images/digits/sec_0.png' },
      { x: sx0 + 30, src: 'images/digits/sec_0.png' },
    ].map((s) => createWidget(widget.IMG, { x: px(s.x), y: px(sy0), src: s.src }))
  }

  return {
    useNativeSec,
    updateHM(hh, mm) {
      const hStr = pad2(hh); const mStr = pad2(mm)
      safeSetSrc(hmWidgets[0], `images/digits/big_${hStr[0]}.png`)
      safeSetSrc(hmWidgets[1], `images/digits/big_${hStr[1]}.png`)
      safeSetSrc(hmWidgets[3], `images/digits/big_${mStr[0]}.png`)
      safeSetSrc(hmWidgets[4], `images/digits/big_${mStr[1]}.png`)
    },
    updateSec(ss) {
      if (!secWidgets) return
      const sStr = pad2(ss)
      safeSetSrc(secWidgets[1], `images/digits/sec_${sStr[0]}.png`)
      safeSetSrc(secWidgets[2], `images/digits/sec_${sStr[1]}.png`)
    },
  }
}

function createAodPixelClock(baseY) {
  const xStart = 136
  const baseOffsets = [0, 46, 92, 122, 168]
  const widgets = [
    { x: xStart + baseOffsets[0], src: 'images/digits/aod_0.png' },
    { x: xStart + baseOffsets[1], src: 'images/digits/aod_0.png' },
    { x: xStart + baseOffsets[2], src: 'images/digits/aod_colon.png' },
    { x: xStart + baseOffsets[3], src: 'images/digits/aod_0.png' },
    { x: xStart + baseOffsets[4], src: 'images/digits/aod_0.png' },
  ].map((s) => createWidget(widget.IMG, { x: px(s.x), y: px(baseY), src: s.src }))
  return {
    update(hh, mm, dx = 0, dy = 0) {
      const hStr = pad2(hh); const mStr = pad2(mm)
      safeSetSrc(widgets[0], `images/digits/aod_${hStr[0]}.png`)
      safeSetSrc(widgets[1], `images/digits/aod_${hStr[1]}.png`)
      safeSetSrc(widgets[3], `images/digits/aod_${mStr[0]}.png`)
      safeSetSrc(widgets[4], `images/digits/aod_${mStr[1]}.png`)
      for (let i = 0; i < widgets.length; i += 1) {
        try {
          widgets[i].setProperty(prop.MORE, { x: px(xStart + baseOffsets[i] + dx), y: px(baseY + dy) })
        } catch (_e) {}
      }
    },
  }
}

WatchFace({
  onInit() {
    this._cleanup = []
    this._timers = {}
    this._secTimer = null
    this._popupOpen = false
    this._lowBatteryMode = false
    this._bannerOverrideActive = false
    this._manualOutfit = null
    this._tapCount = 0
    this._lastStandVal = null
    this._lastStandChangeMs = 0
    this._lastResumeEventMs = 0
    this._lastCharTapMs = 0
    this._lastMemberCardTapMs = 0
    this._lastHpBoxTapMs = 0
    this._lastBearBranch = null
    this._saveState = null
    this._lastSaveUtc = 0
    this._currentBg = null
    this._currentSpriteKey = null
    this._currentBossPrefix = 'bear'
    this._memberAnim = null
    this._bossAnim = null
    this._cachedSlow = {}
  },

  scheduleTimer(key, fn, ms) {
    if (this._timers[key] !== undefined && this._timers[key] !== null) {
      try { clearTimeout(this._timers[key]) } catch (_e) {}
      this._timers[key] = null
    }
    try {
      this._timers[key] = setTimeout(() => {
        this._timers[key] = null
        fn()
      }, ms)
    } catch (_e) {}
  },

  clearAllTimers() {
    const keys = Object.keys(this._timers || {})
    for (let i = 0; i < keys.length; i += 1) {
      const id = this._timers[keys[i]]
      if (id !== undefined && id !== null) {
        try { clearTimeout(id) } catch (_e) {}
      }
      this._timers[keys[i]] = null
    }
    if (this._secTimer !== null) {
      try { clearInterval(this._secTimer) } catch (_e) {}
      this._secTimer = null
    }
  },

  build() {
    let isAod = false
    try { isAod = getScene() === SCENE_AOD } catch (_e) {}
    if (isAod) this.buildAod()
    else this.buildNormal()
  },

  buildAod() {
    createWidget(widget.FILL_RECT, { x: px(0), y: px(0), w: px(480), h: px(480), color: 0x000000 })
    const clock = createAodPixelClock(138)
    const aodLogo = createWidget(widget.IMG, { x: px(200), y: px(244), src: 'images/logo/equal_love_aod.png' })
    // 3x3 (+/-6px) pixel-shift table indexed by minute % 9 (NO setInterval!)
    const SHIFT_3X3 = [
      [-6, -6], [0, -6], [6, -6],
      [-6, 0],  [0, 0],  [6, 0],
      [-6, 6],  [0, 6],  [6, 6],
    ]
    try {
      const timeSensor = new Time()
      const update = () => {
        try {
          const hh = timeSensor.getHours()
          const mm = timeSensor.getMinutes()
          const [dx, dy] = SHIFT_3X3[mm % 9]
          clock.update(hh, mm, dx, dy)
          aodLogo.setProperty(prop.MORE, { x: px(200 + dx), y: px(244 + dy) })
        } catch (_e) {}
      }
      update()
      timeSensor.onPerMinute(update)
    } catch (_e) {}
  },

  buildNormal() {
    let timeSensor = null
    try { timeSensor = new Time() } catch (_e) {}

    const initHour = timeSensor ? timeSensor.getHours() : 12
    const initBg = initHour >= 18 || initHour < 6 ? 'images/bg/stage_night.png' : 'images/bg/stage_day.png'
    this._currentBg = initBg

    const bgWidget = createWidget(widget.IMG, { x: px(0), y: px(0), w: px(480), h: px(480), src: initBg })

    // 1. Top Date + HH:MM:SS (shifted +6px down to avoid 12-o'clock green system notification dot!)
    const dateWidget = createWidget(widget.TEXT, {
      x: px(156), y: px(30), w: px(168), h: px(22),
      color: 0xffffff, text_size: px(16), align_h: align.CENTER_H, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: '---- -- -- ---',
    })
    const clock = createNormalPixelClock()

    const tickSeconds = () => {
      if (!timeSensor || clock.useNativeSec) return
      try { clock.updateSec(timeSensor.getSeconds()) } catch (_e) {}
    }
    const startSecTimer = () => {
      if (clock.useNativeSec || this._secTimer !== null) return
      tickSeconds()
      try { this._secTimer = setInterval(tickSeconds, 1000) } catch (_e) {}
    }
    const stopSecTimer = () => {
      if (this._secTimer !== null) { try { clearInterval(this._secTimer) } catch (_e) {} this._secTimer = null }
    }

    // 2. Left SCORE Card (SCORE xx/100 + HybridCharge Combat Buff)
    const scoreWidget = createWidget(widget.TEXT, {
      x: px(68), y: px(127), w: px(124), h: px(20),
      color: 0xfef08a, text_size: px(14), align_h: align.CENTER_H, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: 'SCORE --/100',
    })
    const buffWidget = createWidget(widget.TEXT, {
      x: px(68), y: px(148), w: px(124), h: px(18),
      color: 0x7cc4ff, text_size: px(13), align_h: align.CENTER_H, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: 'ATK +10%',
    })

    // Center Pixelated =LOVE Heart Logo (tap to try on 3 MV outfits!)
    const heartLogoWidget = createWidget(widget.IMG, { x: px(208), y: px(122), src: 'images/logo/equal_love_pixel.png' })

    // Native Bluetooth Disconnect Status (100% supported via IMG_STATUS + data_type.DISCONNECT)
    try {
      if (widget.IMG_STATUS && data_type && data_type.DISCONNECT) {
        createWidget(widget.IMG_STATUS, {
          x: px(384), y: px(98),
          src: 'images/icons/bt_disconnect.png',
          type: data_type.DISCONNECT,
        })
      }
    } catch (_e) {}

    // 3. Right MEMBER Card (MEMBER 0709 / SHOKO, +5px inner left padding)
    const memberCodeWidget = createWidget(widget.TEXT, {
      x: px(293), y: px(127), w: px(80), h: px(18),
      color: 0x7cc4ff, text_size: px(12), align_h: align.LEFT, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: 'MEMBER 0709',
    })
    const memberNameWidget = createWidget(widget.TEXT, {
      x: px(293), y: px(147), w: px(80), h: px(18),
      color: 0xffffff, text_size: px(14), align_h: align.LEFT, align_v: align.CENTER_V,
      text_style: text_style.ELLIPSIS, text: 'SHOKO',
    })
    const itemWidget = createWidget(widget.IMG, { x: px(374), y: px(130), src: 'images/items/bg_shoko.png' })

    // 4. Central Banner: Official Class + Lv.1/MAX (flashes gold shout on crit or NEW DEX!)
    const bannerBorder = createWidget(widget.FILL_RECT, {
      x: px(56), y: px(176), w: px(368), h: px(30), radius: px(8), color: 0x475569,
    })
    createWidget(widget.FILL_RECT, {
      x: px(59), y: px(179), w: px(362), h: px(24), radius: px(6), color: 0x000000,
    })
    const skillIconWidget = createWidget(widget.IMG, { x: px(68), y: px(185), src: 'images/icons/ic_step.png' })
    const skillBanner = createWidget(widget.TEXT, {
      x: px(86), y: px(180), w: px(328), h: px(22),
      color: 0xffffff, text_size: px(15), align_h: align.CENTER_H, align_v: align.CENTER_V,
      text_style: text_style.ELLIPSIS, text: 'ATHLETE CHEF',
    })

    const flashBannerTemp = (text, borderCol, durationMs) => {
      this._bannerOverrideActive = true
      safeSetText(skillBanner, text)
      try {
        bannerBorder.setProperty(prop.MORE, { color: borderCol })
        skillBanner.setProperty(prop.MORE, { color: borderCol })
      } catch (_e) {}
      this.scheduleTimer('banner', () => {
        this._bannerOverrideActive = false
        refreshAll(false, false)
      }, durationMs)
    }

    // 5. Closer Battle Stance: Active Member (x=201) vs MV White Bear (x=319)
    this._currentSpriteKey = 'shoko_white'
    this._memberAnim = createWidget(widget.IMG_ANIM, {
      x: px(MEMBER_BASE_X), y: px(236),
      anim_path: 'images/members', anim_prefix: 'shoko_white', anim_ext: 'png',
      anim_fps: 3, anim_size: 2, repeat_count: 0, anim_repeat: true,
      anim_status: anim_status.START, display_on_restart: true, default_frame_index: 0,
    })

    // Member reaction VFX & floating text (for White Bear counter-attacks!)
    const memberHitVfx = createWidget(widget.IMG, { x: px(228), y: px(262), src: 'images/vfx/bear_claw.png' })
    const memberReactText = createWidget(widget.TEXT, {
      x: px(162), y: px(218), w: px(140), h: px(22),
      color: 0xf472b6, text_size: px(15), align_h: align.CENTER_H, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: '',
    })
    safeSetVis(memberHitVfx, false)
    safeSetVis(memberReactText, false)

    // 6. Right BOSS HP Panel: Dynamic Branch Border (#B4B0D4 / #FF5252 / #D580FF / #FFD54F / #FF7EB3) + 10 Pink Blocks
    const bossHpBorder = createWidget(widget.FILL_RECT, {
      x: px(288), y: px(212), w: px(148), h: px(48), radius: px(6), color: 0xb4b0d4,
    })
    const bossHpInner = createWidget(widget.FILL_RECT, {
      x: px(291), y: px(215), w: px(142), h: px(42), radius: px(4), color: 0x000000,
    })
    const bossStatusText = createWidget(widget.TEXT, {
      x: px(292), y: px(216), w: px(140), h: px(20),
      color: 0xffffff, text_size: px(13), align_h: align.CENTER_H, align_v: align.CENTER_V,
      text_style: text_style.ELLIPSIS, text: 'HP 100%',
    })
    const bossHpBar = createDiscreteBar(296, 242, 10, 11, 10, 2, 0xf472b6, 0x3b1838)

    this._bossAnim = createWidget(widget.IMG_ANIM, {
      x: px(BOSS_BASE_X), y: px(268),
      anim_path: 'images/boss', anim_prefix: 'bear', anim_ext: 'png',
      anim_fps: 2, anim_size: 2, repeat_count: 0, anim_repeat: true,
      anim_status: anim_status.START, display_on_restart: true, default_frame_index: 0,
    })
    const bossHitImg = createWidget(widget.IMG, { x: px(BOSS_BASE_X), y: px(268), src: 'images/boss/bear_hit.png' })
    // Anti-thumb-occlusion: VFX & floating damage at upper-left boundary of bear!
    const vfxImg = createWidget(widget.IMG, { x: px(284), y: px(266), src: 'images/vfx/hit_shoko.png' })
    const floatDmgText = createWidget(widget.TEXT, {
      x: px(236), y: px(240), w: px(140), h: px(24),
      color: 0xfacc15, text_size: px(17), align_h: align.CENTER_H, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: '',
    })
    safeSetVis(bossHitImg, false)
    safeSetVis(vfxImg, false)
    safeSetVis(floatDmgText, false)

    // 7. Timed Pop-up Left 5-Stat Panel (x=41, NO #code, B-RES base+bonus + 5-block discrete meter!)
    const popupWidgets = []
    const popBorder = createWidget(widget.FILL_RECT, { x: px(41), y: px(212), w: px(146), h: px(132), radius: px(8), color: 0x8fa8c8 })
    const popBg = createWidget(widget.FILL_RECT, { x: px(44), y: px(215), w: px(140), h: px(126), radius: px(6), color: 0x000000 })
    const popWepImg = createWidget(widget.IMG, { x: px(48), y: px(219), w: px(16), h: px(16), auto_scale: true, src: 'images/weapons/w16_shoko.png' })
    const popHeader = createWidget(widget.TEXT, {
      x: px(68), y: px(218), w: px(112), h: px(18),
      color: 0xfacc15, text_size: px(12), align_h: align.LEFT, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: 'HAMMER/PIPE',
    })
    popupWidgets.push(popBorder, popBg, popWepImg, popHeader)

    const statDefs = [
      { key: 'atk', label: 'ATK', color: 0xf87171, y: 240 },
      { key: 'def', label: 'DEF', color: 0x60a5fa, y: 260 },
      { key: 'spd', label: 'SPD', color: 0x34d399, y: 280 },
      { key: 'sta', label: 'STA', color: 0xfacc15, y: 300 },
      { key: 'bres', label: 'B-RES', color: 0xf472b6, y: 320 },
    ]
    const statRows = {}
    for (let i = 0; i < statDefs.length; i += 1) {
      const sd = statDefs[i]
      const txt = createWidget(widget.TEXT, {
        x: px(48), y: px(sd.y), w: px(96), h: px(16),
        color: 0xffffff, text_size: px(11), align_h: align.LEFT, align_v: align.CENTER_V,
        text_style: text_style.NONE, text: `${sd.label} ---`,
      })
      const bar = createDiscreteBar(146, sd.y + 5, 5, 5, 6, 2, sd.color, 0x334155)
      statRows[sd.key] = { label: sd.label, txt, bar }
      popupWidgets.push(txt, ...bar.tracks, ...bar.fills)
    }

    const setPopupVisible = (vis) => {
      this._popupOpen = Boolean(vis)
      for (let i = 0; i < popupWidgets.length; i += 1) safeSetVis(popupWidgets[i], this._popupOpen)
      if (this._popupOpen && this._lastLiveStats) {
        const keys = ['atk', 'def', 'spd', 'sta', 'bres']
        for (let i = 0; i < keys.length; i += 1) {
          const st = this._lastLiveStats[keys[i]]
          statRows[keys[i]].bar.setFilled(Math.max(1, Math.min(5, Math.round((st.total / 1200) * 5))))
        }
      }
    }
    const showStatPopupBriefly = () => {
      setDexVisible(false)
      setPopupVisible(true)
      this.scheduleTimer('popup', () => setPopupVisible(false), 4500)
    }

    // 8. Bottom HUD: Mini White Bear Carriage marching along castle wall (y=336, 11 fixed stops for 0..10k steps)
    const CARRIAGE_BASE_Y = 336
    const carriageWidget = createWidget(widget.IMG, {
      x: px(152), y: px(CARRIAGE_BASE_Y), src: 'images/icons/bear_carriage.png',
    })
    const carriageStarWidget = createWidget(widget.IMG, {
      x: px(316), y: px(CARRIAGE_BASE_Y - 12), src: 'images/icons/carriage_star.png',
    })
    safeSetVis(carriageStarWidget, false)

    // Bottom HUD Row 1: Tri-Color 3-Icon Layout (White Steps | Pink Bear Stage | Gold DEX Collection)
    createWidget(widget.IMG, { x: px(112), y: px(363), src: 'images/icons/hud_shoe.png' })
    const hudStepNumWidget = createWidget(widget.TEXT, {
      x: px(125), y: px(358), w: px(66), h: px(20),
      color: 0xffffff, text_size: px(14), align_h: align.LEFT, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: '0',
    })
    createWidget(widget.TEXT, {
      x: px(193), y: px(358), w: px(8), h: px(20),
      color: 0x5a6b82, text_size: px(14), align_h: align.CENTER_H, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: '|',
    })
    createWidget(widget.IMG, { x: px(207), y: px(363), src: 'images/icons/hud_bear.png' })
    const hudStageWidget = createWidget(widget.TEXT, {
      x: px(221), y: px(358), w: px(52), h: px(20),
      color: 0xff7eb3, text_size: px(14), align_h: align.LEFT, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: 'S1',
    })
    createWidget(widget.TEXT, {
      x: px(275), y: px(358), w: px(8), h: px(20),
      color: 0x5a6b82, text_size: px(14), align_h: align.CENTER_H, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: '|',
    })
    const hudBookIcon = createWidget(widget.IMG, { x: px(290), y: px(363), src: 'images/icons/hud_book.png' })
    const hudDexWidget = createWidget(widget.TEXT, {
      x: px(304), y: px(358), w: px(64), h: px(20),
      color: 0xffd54f, text_size: px(14), align_h: align.LEFT, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: '0/20',
    })
    createWidget(widget.TEXT, {
      x: px(113), y: px(379), w: px(36), h: px(16),
      color: 0x7cc4ff, text_size: px(12), align_h: align.LEFT, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: 'STEP',
    })
    const stepBar = createDiscreteBar(151, 383, 10, 13, 8, 3, 0x7cc4ff, 0x334155)
    const stepPctWidget = createWidget(widget.TEXT, {
      x: px(316), y: px(379), w: px(50), h: px(16),
      color: 0x7cc4ff, text_size: px(12), align_h: align.RIGHT, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: '0%',
    })
    const statsWidget = createWidget(widget.TEXT, {
      x: px(108), y: px(400), w: px(196), h: px(22),
      color: 0xffffff, text_size: px(15), align_h: align.RIGHT, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: 'BAT --% | HR -- | HRV',
    })
    let hasNativeHrv = false
    try {
      if (widget.TEXT_IMG && data_type && data_type.HRV) {
        createWidget(widget.TEXT_IMG, {
          x: px(312), y: px(403),
          font_array: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => `images/digits/hud_${d}.png`),
          h_space: px(3),
          align_h: align.LEFT,
          type: data_type.HRV,
          invalid_image: 'images/digits/hud_dash.png',
        })
        hasNativeHrv = true
      }
    } catch (_e) {
      hasNativeHrv = false
    }

    // 9. Pop-up 350x310 Big 5x4 MV DEX Badge Wall (x=65, y=85, 01-20 numbers, 44px bottom detail bar, 8s auto-hide)
    const dexWidgets = []
    const dexBorder = createWidget(widget.FILL_RECT, { x: px(65), y: px(85), w: px(350), h: px(310), radius: px(12), color: 0xffd54f })
    const dexBg = createWidget(widget.FILL_RECT, { x: px(68), y: px(88), w: px(344), h: px(304), radius: px(10), color: 0x000000 })
    const dexTitle = createWidget(widget.TEXT, {
      x: px(76), y: px(94), w: px(328), h: px(24),
      color: 0xffd54f, text_size: px(15), align_h: align.CENTER_H, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: 'MV COLLECTION 0/20',
    })
    const dexDetailBg = createWidget(widget.FILL_RECT, { x: px(74), y: px(344), w: px(332), h: px(44), radius: px(6), color: 0x111827 })
    const dexDetailTitle = createWidget(widget.TEXT, {
      x: px(82), y: px(347), w: px(316), h: px(19),
      color: 0xffd54f, text_size: px(13), align_h: align.CENTER_H, align_v: align.CENTER_V,
      text_style: text_style.ELLIPSIS, text: 'TAP ICON FOR DETAILS',
    })
    const dexDetailSub = createWidget(widget.TEXT, {
      x: px(82), y: px(366), w: px(316), h: px(18),
      color: 0x94a3b8, text_size: px(11), align_h: align.CENTER_H, align_v: align.CENTER_V,
      text_style: text_style.ELLIPSIS, text: '20/20 UNLOCKS GOLDEN CASTLE',
    })
    dexWidgets.push(dexBorder, dexBg, dexTitle, dexDetailBg, dexDetailTitle, dexDetailSub)

    const dexSlots = []
    const dexNumLabels = []
    for (let i = 0; i < 20; i += 1) {
      const col = i % 5
      const row = Math.floor(i / 5)
      const cellX = 82 + col * 64
      const cellY = 124 + row * 54
      const img = createWidget(widget.IMG, { x: px(cellX + 18), y: px(cellY + 4), w: px(24), h: px(24), src: 'images/dex/locked.png' })
      const numTxt = createWidget(widget.TEXT, {
        x: px(cellX), y: px(cellY + 30), w: px(60), h: px(16),
        color: 0x94a3b8, text_size: px(11), align_h: align.CENTER_H, align_v: align.CENTER_V,
        text_style: text_style.NONE, text: pad2(i + 1),
      })
      dexSlots.push(img)
      dexNumLabels.push(numTxt)
      dexWidgets.push(img, numTxt)
    }
    const setDexVisible = (vis) => {
      for (let i = 0; i < dexWidgets.length; i += 1) safeSetVis(dexWidgets[i], vis)
    }
    const selectDexSlot = (idx) => {
      const entry = DEX_CATALOG[idx]
      const colList = (this._saveState && this._saveState.collected) || []
      const unlocked = colList.indexOf(entry.id) !== -1
      const numStr = pad2(entry.num)
      if (unlocked) {
        safeSetText(dexDetailTitle, `#${numStr} ${entry.label}`)
        const kindDesc = entry.kind === 'weapon' ? 'MEMBER SIGNATURE WEAPON' : entry.kind === 'boss' ? 'WHITE BEAR ARMY BOSS' : 'MV SECRET STORY PROP'
        safeSetText(dexDetailSub, kindDesc)
      } else {
        safeSetText(dexDetailTitle, `#${numStr} ??? (LOCKED)`)
        safeSetText(dexDetailSub, entry.hint || 'MILESTONES / EX-KING DROP')
      }
      this.scheduleTimer('dex', () => setDexVisible(false), 8000)
    }
    for (let i = 0; i < 20; i += 1) {
      const idx = i
      try {
        dexSlots[idx].addEventListener(event.CLICK_UP, () => selectDexSlot(idx))
        dexNumLabels[idx].addEventListener(event.CLICK_UP, () => selectDexSlot(idx))
      } catch (_e) {}
    }
    try { dexTitle.addEventListener(event.CLICK_UP, () => setDexVisible(false)) } catch (_e) {}

    const showDexWallBriefly = () => {
      setPopupVisible(false)
      const colList = (this._saveState && this._saveState.collected) || []
      safeSetText(dexTitle, `MV COLLECTION ${colList.length}/20`)
      safeSetText(dexDetailTitle, 'TAP ICON FOR DETAILS')
      safeSetText(dexDetailSub, colList.length >= 20 ? '★ 20/20 COMPLETE! GOLDEN CASTLE ★' : '20/20 UNLOCKS GOLDEN CASTLE')
      for (let i = 0; i < 20; i += 1) {
        const entry = DEX_CATALOG[i]
        const unlocked = colList.indexOf(entry.id) !== -1
        safeSetSrc(dexSlots[i], unlocked ? `images/${entry.icon}.png` : 'images/dex/locked.png')
        try { dexNumLabels[i].setProperty(prop.MORE, { color: unlocked ? 0xffd54f : 0x64748b }) } catch (_e) {}
      }
      setDexVisible(true)
      this.scheduleTimer('dex', () => setDexVisible(false), 8000)
    }

    setPopupVisible(false)
    setDexVisible(false)

    // 10. Pre-created '★ NEW DEX ★' First-Time Unlock Celebration Modal (w=288, h=78, x=96, y=186, double gold border)
    const newDexOuter = createWidget(widget.FILL_RECT, { x: px(96), y: px(186), w: px(288), h: px(78), radius: px(8), color: 0xffd54f })
    const newDexGap = createWidget(widget.FILL_RECT, { x: px(98), y: px(188), w: px(284), h: px(74), radius: px(6), color: 0x000000 })
    const newDexInner = createWidget(widget.FILL_RECT, { x: px(100), y: px(190), w: px(280), h: px(70), radius: px(5), color: 0xffd54f })
    const newDexBg = createWidget(widget.FILL_RECT, { x: px(102), y: px(192), w: px(276), h: px(66), radius: px(4), color: 0x000000 })
    const newDexIcon = createWidget(widget.IMG, { x: px(116), y: px(213), w: px(24), h: px(24), auto_scale: true, src: 'images/dex/dex_11.png' })
    const newDexSparkle1 = createWidget(widget.IMG, { x: px(112), y: px(209), src: 'images/vfx/sparkle_1.png' })
    const newDexSparkle2 = createWidget(widget.IMG, { x: px(112), y: px(209), src: 'images/vfx/sparkle_2.png' })
    const newDexTitle = createWidget(widget.TEXT, {
      x: px(152), y: px(201), w: px(220), h: px(22),
      color: 0xffd54f, text_size: px(14), align_h: align.LEFT, align_v: align.CENTER_V,
      text_style: text_style.NONE, text: '★ NEW DEX #01 ★',
    })
    const newDexName = createWidget(widget.TEXT, {
      x: px(152), y: px(227), w: px(220), h: px(22),
      color: 0xffffff, text_size: px(15), align_h: align.LEFT, align_v: align.CENTER_V,
      text_style: text_style.ELLIPSIS, text: '',
    })
    const newDexBaseWidgets = [newDexOuter, newDexGap, newDexInner, newDexBg, newDexIcon, newDexTitle, newDexName]
    this._pendingEndingBg = false

    const hideNewDexModal = () => {
      if (this._timers.newDexHide) { try { clearTimeout(this._timers.newDexHide) } catch (_e) {} this._timers.newDexHide = null }
      if (this._timers.newDexSparkle) { try { clearTimeout(this._timers.newDexSparkle) } catch (_e) {} this._timers.newDexSparkle = null }
      for (let i = 0; i < newDexBaseWidgets.length; i += 1) safeSetVis(newDexBaseWidgets[i], false)
      safeSetVis(newDexSparkle1, false)
      safeSetVis(newDexSparkle2, false)
      if (this._pendingEndingBg) {
        this._pendingEndingBg = false
        this._currentBg = 'images/bg/stage_ending.png'
        safeSetSrc(bgWidget, 'images/bg/stage_ending.png')
      }
    }

    const flashHudDexCount = () => {
      const seq = [0xffffff, 0xffd54f, 0xffffff, 0xffd54f]
      let step = 0
      const tick = () => {
        try { hudDexWidget.setProperty(prop.MORE, { color: seq[step] }) } catch (_e) {}
        step += 1
        if (step < seq.length) this.scheduleTimer('hudDexFlash', tick, 220)
      }
      tick()
    }

    const showNewDexCelebration = (item, isComplete) => {
      setPopupVisible(false)
      setDexVisible(false)
      const dnum = pad2(item.num)
      safeSetSrc(newDexIcon, `images/${item.icon}.png`)
      safeSetText(newDexTitle, isComplete ? '★ COMPLETE 20/20! ★' : `★ NEW DEX #${dnum} ★`)
      safeSetText(newDexName, item.label || '')
      this._pendingEndingBg = Boolean(isComplete)

      for (let i = 0; i < newDexBaseWidgets.length; i += 1) safeSetVis(newDexBaseWidgets[i], true)
      let spFrame = 0
      const tickSparkle = () => {
        safeSetVis(newDexSparkle1, spFrame === 0)
        safeSetVis(newDexSparkle2, spFrame === 1)
        spFrame = spFrame === 0 ? 1 : 0
        this.scheduleTimer('newDexSparkle', tickSparkle, 250)
      }
      tickSparkle()
      this.scheduleTimer('newDexHide', hideNewDexModal, 2500)

      if (vibrator && !this._lowBatteryMode) {
        try { vibrator.start() } catch (_e) {}
        this.scheduleTimer('vibNewDex', () => { try { vibrator.stop() } catch (_e2) {} }, 35)
      }
      flashHudDexCount()
    }

    for (let i = 0; i < newDexBaseWidgets.length; i += 1) {
      try { newDexBaseWidgets[i].addEventListener(event.CLICK_UP, hideNewDexModal) } catch (_e) {}
    }
    hideNewDexModal()

    // Sensors
    let stepSensor = null; let hrSensor = null; let batSensor = null
    let distSensor = null; let calSensor = null; let paiSensor = null
    let sleepSensor = null; let stressSensor = null; let standSensor = null; let vibrator = null
    try { stepSensor = new Step() } catch (_e) {}
    try { hrSensor = new HeartRate() } catch (_e) {}
    try { batSensor = new Battery() } catch (_e) {}
    try { distSensor = new Distance() } catch (_e) {}
    try { calSensor = new Calorie() } catch (_e) {}
    try { paiSensor = new Pai() } catch (_e) {}
    try { sleepSensor = new Sleep() } catch (_e) {}
    try { stressSensor = new Stress() } catch (_e) {}
    try { standSensor = new Stand() } catch (_e) {}
    try { vibrator = new Vibrator() } catch (_e) {}
    this._vibrator = vibrator

    const initDateKey = timeSensor ? getTodayKey(timeSensor) : '2026-01-01'
    try {
      const loaded = loadSave(SAVE_KEY, null)
      if (loaded && typeof loaded === 'object' && loaded.version === 3) this._saveState = loaded
      else this._saveState = createInitialState(buildDeviceSeed(timeSensor), initDateKey)
    } catch (_e) {
      this._saveState = createInitialState(buildDeviceSeed(timeSensor), initDateKey)
    }

    const persistIfNeeded = (force) => {
      if (!this._saveState) return
      const now = timeSensor ? timeSensor.getTime() : Date.now()
      if (!force && now - this._lastSaveUtc < 60000) return
      try { writeSave(SAVE_KEY, this._saveState); this._lastSaveUtc = now } catch (_e) {}
    }

    const pollSlowSensors = () => {
      const c = this._cachedSlow
      if (batSensor) { try { const b = batSensor.getCurrent(); if (typeof b === 'number') c.battery = b } catch (_e) {} }
      if (distSensor) { try { const d = distSensor.getCurrent(); if (typeof d === 'number' && d >= 0) c.distanceMeters = d } catch (_e) {} }
      if (calSensor) {
        try {
          const cal = calSensor.getCurrent(); const ct = calSensor.getTarget()
          if (typeof cal === 'number' && cal >= 0) c.calories = cal
          if (typeof ct === 'number' && ct > 0) c.calorieTarget = ct
        } catch (_e) {}
      }
      if (paiSensor) { try { const p = paiSensor.getToday(); if (typeof p === 'number' && p >= 0) c.paiToday = p } catch (_e) {} }
      if (sleepSensor) {
        try {
          const sl = sleepSensor.getInfo()
          if (sl && typeof sl === 'object') {
            if (typeof sl.score === 'number' && sl.score > 0) c.sleepScore = sl.score
            if (typeof sl.totalTime === 'number' && sl.totalTime > 0) c.sleepMinutes = sl.totalTime
          }
        } catch (_e) {}
      }
      if (stressSensor) { try { const st = stressSensor.getCurrent(); if (st && typeof st.value === 'number') c.stress = st.value } catch (_e) {} }
      if (standSensor) { try { const sd = standSensor.getCurrent(); if (typeof sd === 'number') c.stand = sd } catch (_e) {} }
    }

    const switchMemberSprite = (memberId, outfit) => {
      const spriteKey = `${memberId}_${outfit}`
      if (this._currentSpriteKey === spriteKey) return
      this._currentSpriteKey = spriteKey
      try {
        safeSetAnimStatus(this._memberAnim, anim_status.STOP)
        this._memberAnim.setProperty(prop.MORE, {
          anim_path: 'images/members', anim_prefix: spriteKey, anim_ext: 'png',
          anim_fps: 3, anim_size: 2, repeat_count: 0, anim_repeat: true,
        })
        safeSetAnimStatus(this._memberAnim, anim_status.START)
      } catch (_e) {}
    }

    const switchBossSprite = (bossPrefix) => {
      const target = bossPrefix || 'bear'
      if (this._currentBossPrefix === target) return
      this._currentBossPrefix = target
      try {
        safeSetAnimStatus(this._bossAnim, anim_status.STOP)
        this._bossAnim.setProperty(prop.MORE, {
          anim_path: 'images/boss', anim_prefix: target, anim_ext: 'png',
          anim_fps: 2, anim_size: 2, repeat_count: 0, anim_repeat: true,
        })
        safeSetAnimStatus(this._bossAnim, this._lowBatteryMode ? anim_status.PAUSE : anim_status.START)
      } catch (_e) {}
    }

    const triggerBearAttack = (attackType) => {
      if (!this._lastMember || this._lowBatteryMode) return
      const react = resolveBossAttackReaction(this._lastMember, attackType, this._lastSkillCtx || {}, Math.random())

      // White Bear lunges -20px left toward member (180ms, centralized timer prevents jitter)
      try { this._bossAnim.setProperty(prop.MORE, { x: px(BOSS_LUNGE_X) }) } catch (_e) {}
      this.scheduleTimer('bossLunge', () => {
        try { this._bossAnim.setProperty(prop.MORE, { x: px(BOSS_BASE_X) }) } catch (_e2) {}
      }, 180)

      // Distinct double-pulse vibration (20ms - 40ms - 20ms)
      if (vibrator) {
        try { vibrator.start() } catch (_e) {}
        this.scheduleTimer('vib1', () => {
          try { vibrator.stop() } catch (_e2) {}
          this.scheduleTimer('vib2', () => {
            try { vibrator.start() } catch (_e3) {}
            this.scheduleTimer('vib3', () => { try { vibrator.stop() } catch (_e4) {} }, 20)
          }, 40)
        }, 20)
      }

      // Member recoil -6px unless dodged/blocked/resisted
      if (react.recoil) {
        try { this._memberAnim.setProperty(prop.MORE, { x: px(MEMBER_RECOIL_X) }) } catch (_e) {}
        this.scheduleTimer('memberRecoil', () => {
          try { this._memberAnim.setProperty(prop.MORE, { x: px(MEMBER_BASE_X) }) } catch (_e2) {}
        }, 150)
      }

      // Flash bear attack VFX + member reaction text (0.8s)
      safeSetSrc(memberHitVfx, `images/vfx/${react.vfx}.png`)
      safeSetVis(memberHitVfx, true)
      safeSetText(memberReactText, react.text)
      safeSetVis(memberReactText, true)
      this.scheduleTimer('memberVfx', () => {
        safeSetVis(memberHitVfx, false)
        safeSetVis(memberReactText, false)
      }, 800)

      if (attackType === 'ambush') {
        this._saveState = {
          ...this._saveState,
          bonusBossDamage: Math.max(0, (this._saveState.bonusBossDamage || 0) - 125),
        }
        flashBannerTemp('BEAR AMBUSH! +5% HP', 0xe11d48, 2000)
      } else if (attackType === 'sleepy') {
        flashBannerTemp(react.text === 'ZZZ...' ? 'MAIKA · ZZZ...' : 'SLEEPY HUG! GO TO BED', 0xf472b6, 2000)
      }
    }

    const refreshAll = (includeSlow = false, forceSave = false) => {
      if (includeSlow) pollSlowSensors()

      let hour = 12
      let todayKey = initDateKey
      if (timeSensor) {
        try {
          hour = timeSensor.getHours()
          clock.updateHM(hour, timeSensor.getMinutes())
          clock.updateSec(timeSensor.getSeconds())
          todayKey = getTodayKey(timeSensor)
          const wk = WEEKDAYS[Number(timeSensor.getDay()) || 0] || '---'
          safeSetText(dateWidget, `${todayKey} ${wk}`)
        } catch (_e) {}
      }

      const metrics = { ...this._cachedSlow }
      let stepNum = 0; let hrVal = '--'
      const batVal = typeof metrics.battery === 'number' ? metrics.battery : '--'
      if (stepSensor) { try { const cur = stepSensor.getCurrent(); if (typeof cur === 'number') { metrics.steps = cur; stepNum = cur } } catch (_e) {} }
      if (hrSensor) { try { const h = hrSensor.getLast(); if (typeof h === 'number' && h > 0) { metrics.heartRate = h; hrVal = h } } catch (_e) {} }

      const prevDate = this._saveState.lastActiveDate
      metrics.hour = hour
      const synced = syncWatchfaceState(this._saveState, todayKey, metrics)
      this._saveState = synced.state
      // Immediately persist on 10k milestone (before any delayed timer) so #16 & flag are never lost on PAUSE!
      persistIfNeeded(forceSave || prevDate !== todayKey || synced.milestone10kJustTriggered)
      if (synced.milestone10kJustTriggered) {
        this._manualOutfit = null // auto-dress MV black-trimmed stage outfit for 10,000-step celebration!
      }

      // Ending golden castle background at DEX 20/20 (deferred while 20/20 celebration modal is playing)
      const deferEnding = Boolean((synced.newlyUnlockedDex || synced.milestone10kDex16) && synced.endingUnlocked) || this._pendingEndingBg
      const wantBg = (synced.endingUnlocked && !deferEnding)
        ? 'images/bg/stage_ending.png'
        : (hour >= 18 || hour < 6 ? 'images/bg/stage_night.png' : 'images/bg/stage_day.png')
      if (wantBg !== this._currentBg) {
        this._currentBg = wantBg
        safeSetSrc(bgWidget, wantBg)
      }

      // Low-Battery (<= 15%) MAIKA ZZZ highest-priority override (above manual & auto-deploy!)
      const wasLowBat = this._lowBatteryMode
      this._lowBatteryMode = typeof batVal === 'number' && batVal <= 15
      const m = this._lowBatteryMode ? { id: 'maika', code: '0121', name: 'MAIKA', className: 'ECO MODE ZZZ', shortWeapon: 'WHITE BEAR', color: 0xe2e8f0, stats: { atk: 800, def: 300, spd: 700, sta: 400, bres: 350 }, critShout: 'ZZZ...' } : synced.activeMember
      const skillCtx = {
        ...metrics,
        hour,
        todayScore: synced.todayScore.score,
        bossHpPct: synced.adventure.bossHpPct,
        defeatedBosses: synced.adventure.defeatedBosses,
        isExMode: synced.adventure.isExMode,
        isGoldBuff: synced.combatBuff.isGold,
        endingUnlocked: synced.endingUnlocked,
      }
      const outfit = this._lowBatteryMode ? 'white' : resolveMemberOutfit(skillCtx, this._manualOutfit)
      switchMemberSprite(m.id, outfit)
      if (this._lowBatteryMode) {
        safeSetAnimStatus(this._memberAnim, anim_status.PAUSE)
        safeSetAnimStatus(this._bossAnim, anim_status.PAUSE)
      } else if (wasLowBat) {
        safeSetAnimStatus(this._memberAnim, anim_status.RESUME)
        safeSetAnimStatus(this._bossAnim, anim_status.RESUME)
      }
      this._lastSkillCtx = skillCtx
      this._lastMember = m
      this._lastChargeStacks = synced.chargeStacks
      this._lastIsExMode = synced.adventure.isExMode
      this._lastBearBranch = synced.bearBranch

      // Right MEMBER Card
      safeSetText(memberCodeWidget, `${this._saveState.autoDeploy ? 'AUTO ' : 'MEMBER '}${m.code}`)
      safeSetText(memberNameWidget, m.name)
      try { memberNameWidget.setProperty(prop.MORE, { color: m.color }) } catch (_e) {}
      safeSetSrc(itemWidget, `images/items/bg_${m.id}.png`)

      // Milestone 10,000-Step 4-Part Celebration / NEW DEX / PEACE / CLASS UP!
      if (synced.milestone10kJustTriggered && !this._lowBatteryMode) {
        flashBannerTemp('★ 10,000 STEPS! ★', 0xffd54f, 2000)
        if (vibrator) {
          try { vibrator.start() } catch (_e) {}
          this.scheduleTimer('vib10k', () => { try { vibrator.stop() } catch (_e2) {} }, 45)
        }
        if (synced.milestone10kDex16) {
          const d16 = synced.milestone10kDex16
          const isComp = synced.endingUnlocked
          this.scheduleTimer('dex16Delay', () => showNewDexCelebration(d16, isComp), 2200)
        }
      } else if (synced.newlyUnlockedDex) {
        showNewDexCelebration(synced.newlyUnlockedDex, synced.endingUnlocked)
      }
      if (this._lowBatteryMode) {
        safeSetSrc(skillIconWidget, 'images/icons/ic_sleep.png')
        safeSetText(skillBanner, 'MAIKA · ZZZ (LOW BAT)')
        try {
          bannerBorder.setProperty(prop.MORE, { color: 0x475569 })
          skillBanner.setProperty(prop.MORE, { color: 0x94a3b8, text_size: px(14) })
        } catch (_e) {}
      } else if (synced.milestone10kJustTriggered) {
        // Banner already showing '★ 10,000 STEPS! ★' for 2s
      } else if (synced.peaceTreatyJustTriggered) {
        flashBannerTemp('★ PEACE TREATY! ★', 0xffd54f, 2000)
      } else if (synced.classUpRank) {
        const upTxt = synced.classUpRank.rank === 5 ? '★ CLASS MAX! ★' : `★ CLASS UP! ${synced.classUpRank.tag} ★`
        flashBannerTemp(upTxt, 0xffd54f, 1500)
        if (vibrator) {
          try { vibrator.start() } catch (_e) {}
          this.scheduleTimer('vibClassUp', () => { try { vibrator.stop() } catch (_e2) {} }, 35)
        }
      } else if (!this._bannerOverrideActive) {
        const skill = evaluateMemberSkill(m, skillCtx)
        safeSetSrc(skillIconWidget, `images/icons/ic_${skill.icon}.png`)
        safeSetText(skillBanner, skill.text)
        const bCol = typeof skill.color === 'number' ? skill.color : 0x7cc4ff
        try {
          const len = skill.text.length
          const tSize = len > 28 ? px(11) : len > 24 ? px(12) : len > 19 ? px(13) : px(14)
          bannerBorder.setProperty(prop.MORE, { color: bCol })
          skillBanner.setProperty(prop.MORE, { color: bCol, text_size: tSize })
        } catch (_e) {}
      }

      // Pop-up 5-Stat Panel (ONLY toggle bar dots when popup is open -> fixes residual dots bug!)
      safeSetSrc(popWepImg, `images/weapons/w16_${m.id}.png`)
      safeSetText(popHeader, m.shortWeapon)
      const liveStats = computeMemberLiveStats(m, skillCtx)
      this._lastLiveStats = liveStats
      const keys = ['atk', 'def', 'spd', 'sta', 'bres']
      for (let i = 0; i < keys.length; i += 1) {
        const k = keys[i]
        const st = liveStats[k]
        const row = statRows[k]
        const valText = st.bonus > 0 ? `${st.base}+${st.bonus}` : `${st.base}`
        safeSetText(row.txt, `${row.label} ${valText}`)
        if (this._popupOpen) {
          row.bar.setFilled(Math.max(1, Math.min(5, Math.round((st.total / 1200) * 5))))
        }
      }

      // Left SCORE Card + HybridCharge Combat Buff
      const sc = synced.todayScore.score
      safeSetText(scoreWidget, `SCORE ${sc}/100`)
      safeSetText(buffWidget, synced.combatBuff.label)
      try {
        const buffCol = synced.combatBuff.defMode ? 0xf472b6 : synced.combatBuff.isGold ? 0xfacc15 : 0x7cc4ff
        buffWidget.setProperty(prop.MORE, { color: buffCol })
      } catch (_e) {}

      // Right BOSS HP 10-Block Pink Pixel Bar + 4-Stage Branch Border Color & Live Boss Sprite
      const adv = synced.adventure
      const br = synced.bearBranch
      switchBossSprite(br.spritePrefix)
      try { bossHpBorder.setProperty(prop.MORE, { color: br.borderColor }) } catch (_e) {}
      if (br.isPeace) {
        safeSetText(bossStatusText, 'PEACE ♥')
        bossHpBar.setFilled(10)
      } else {
        const chargeLabel = synced.chargeStacks > 0 ? ` x${synced.chargeStacks}` : ''
        const hpHead = br.mode === 'normal' ? `HP ${adv.bossHpPct}%` : `${br.title} ${adv.bossHpPct}%`
        safeSetText(bossStatusText, `${hpHead}${chargeLabel}`)
        const hpBlocks = adv.bossHpPct <= 0 ? 0 : Math.max(1, Math.ceil(adv.bossHpPct / 10))
        bossHpBar.setFilled(hpBlocks)
      }

      // Bottom HUD Row 1: Tri-Color Exact Steps | Bear Stage (S1..S5 / #6.. / K10 / ♥15) | DEX x/20
      safeSetText(hudStepNumWidget, `${stepNum}`)
      safeSetText(hudStageWidget, br.hudTag)
      safeSetText(hudDexWidget, `${synced.collectionSummary.uniqueCount}/20`)
      const stepBlocks = Math.min(10, Math.floor(stepNum / 1000))
      const stepPct = Math.min(100, Math.round((stepNum / STEP_GOAL) * 100))
      stepBar.setFilled(stepBlocks)
      safeSetText(stepPctWidget, `${stepPct}%`)

      // Update Mini White Bear Carriage X position along the 11 fixed stops (152..302, +15px per 1,000 steps)
      const carriageX = 152 + stepBlocks * 15
      try {
        carriageWidget.setProperty(prop.MORE, { x: px(carriageX), y: px(CARRIAGE_BASE_Y) })
        if (stepBlocks >= 10) {
          carriageStarWidget.setProperty(prop.MORE, { x: px(carriageX + 6), y: px(CARRIAGE_BASE_Y - 12) })
          safeSetVis(carriageStarWidget, true)
        } else {
          safeSetVis(carriageStarWidget, false)
        }
      } catch (_e) {}

      safeSetText(statsWidget, hasNativeHrv ? `BAT ${batVal}% | HR ${hrVal} | HRV` : `BAT ${batVal}% | HR ${hrVal} | HRV --`)
    }

    // Tap Center =LOVE Heart Logo -> cycle try-on 3 MV outfits (auto-resets to AUTO after 8s)
    try {
      const outfitCycle = ['sailor', 'stage', 'white', null]
      heartLogoWidget.addEventListener(event.CLICK_UP, () => {
        if (this._lowBatteryMode) return
        const curIdx = outfitCycle.indexOf(this._manualOutfit)
        this._manualOutfit = outfitCycle[(curIdx + 1) % outfitCycle.length]
        const label = this._manualOutfit ? `OUTFIT: ${this._manualOutfit.toUpperCase()}` : 'OUTFIT: AUTO'
        flashBannerTemp(label, 0xf472b6, 1500)
        if (this._manualOutfit !== null) {
          this.scheduleTimer('outfit', () => {
            this._manualOutfit = null
            refreshAll(false, false)
          }, 8000)
        } else if (this._timers.outfit !== undefined && this._timers.outfit !== null) {
          try { clearTimeout(this._timers.outfit) } catch (_e) {}
          this._timers.outfit = null
        }
        refreshAll(false, false)
      })
    } catch (_e) {}

    // Member Character: single-tap pops up 5-stat panel (4.5s), double-tap switches member!
    try {
      this._memberAnim.addEventListener(event.CLICK_UP, () => {
        if (this._lowBatteryMode) return
        const now = Date.now()
        if (now - this._lastCharTapMs <= 650) {
          this._lastCharTapMs = 0
          this._saveState = cycleActiveMember(this._saveState)
          refreshAll(false, true)
        } else {
          this._lastCharTapMs = now
        }
        showStatPopupBriefly()
      })
    } catch (_e) {}

    // Right MEMBER Card: single-tap toggles AUTO/MANUAL, double-tap resets to oshi 0709 SHOKO!
    try {
      const onMemberCardTap = () => {
        if (this._lowBatteryMode) return
        const now = Date.now()
        if (now - this._lastMemberCardTapMs <= 650) {
          this._lastMemberCardTapMs = 0
          this._saveState = { ...this._saveState, autoDeploy: false, activeMemberIndex: 0 }
        } else {
          this._lastMemberCardTapMs = now
          this._saveState = { ...this._saveState, autoDeploy: !this._saveState.autoDeploy }
        }
        refreshAll(false, true)
        showStatPopupBriefly()
      }
      memberCodeWidget.addEventListener(event.CLICK_UP, onMemberCardTap)
      memberNameWidget.addEventListener(event.CLICK_UP, onMemberCardTap)
      itemWidget.addEventListener(event.CLICK_UP, onMemberCardTap)
    } catch (_e) {}

    // Bottom right DEX book + count tap -> opens 5x4 MV COLLECTION Badge Wall (5s)
    try {
      hudBookIcon.addEventListener(event.CLICK_UP, showDexWallBriefly)
      hudDexWidget.addEventListener(event.CLICK_UP, showDexWallBriefly)
    } catch (_e) {}

    // Right Half Boss + HP Box Merged Hitbox -> Battle or PEACE Pet (+LOVE) + Double-Tap HP Box Toggle!
    try {
      const onBossTap = () => {
        if (!this._lastMember || this._lowBatteryMode) return
        const br = this._lastBearBranch || { mode: 'normal', isPeace: false, counterType: 'counter' }

        // PEACE Mode: pet White Bear for pink hearts & +LOVE (no damage, no counter-attack!)
        if (br.isPeace) {
          safeSetSrc(vfxImg, 'images/vfx/bear_charm.png')
          safeSetVis(vfxImg, true)
          this.scheduleTimer('vfx', () => safeSetVis(vfxImg, false), 500)
          try { floatDmgText.setProperty(prop.MORE, { color: 0xff7eb3 }) } catch (_e) {}
          safeSetText(floatDmgText, '+LOVE ♥')
          safeSetVis(floatDmgText, true)
          this.scheduleTimer('dmg', () => safeSetVis(floatDmgText, false), 800)
          if (vibrator) {
            try { vibrator.start() } catch (_e) {}
            this.scheduleTimer('vibTap', () => { try { vibrator.stop() } catch (_e2) {} }, 20)
          }
          return
        }

        const hit = computeTapAttackDamage(
          this._lastMember,
          this._lastSkillCtx || {},
          this._lastChargeStacks || 0,
          this._lastIsExMode || false,
        )
        this._saveState = {
          ...this._saveState,
          chargeUsedSteps: (this._saveState.chargeUsedSteps || 0) + hit.consumedCharge * STEPS_PER_CHARGE,
          bonusBossDamage: (this._saveState.bonusBossDamage || 0) + hit.damage,
        }

        // Member +28px lunge toward White Bear (0.2s, centralized timer prevents rapid-tap jitter!)
        try { this._memberAnim.setProperty(prop.MORE, { x: px(MEMBER_LUNGE_X) }) } catch (_e) {}
        this.scheduleTimer('memberLunge', () => {
          try { this._memberAnim.setProperty(prop.MORE, { x: px(MEMBER_BASE_X) }) } catch (_e2) {}
        }, 200)

        // 25ms short vibration
        if (vibrator) {
          try { vibrator.start() } catch (_e) {}
          this.scheduleTimer('vibTap', () => { try { vibrator.stop() } catch (_e2) {} }, 25)
        }

        // 0.15s white flash + (>_<) dizzy face
        safeSetVis(bossHitImg, true)
        this.scheduleTimer('flash', () => safeSetVis(bossHitImg, false), 150)

        // 0.3s weapon hit VFX (or EX White Bear Cannon Beam!)
        safeSetSrc(vfxImg, hit.isCannon ? 'images/vfx/hit_cannon.png' : `images/vfx/hit_${this._lastMember.id}.png`)
        safeSetVis(vfxImg, true)
        this.scheduleTimer('vfx', () => safeSetVis(vfxImg, false), 300)

        // 0.8s minimalist floating damage text (★MAX gives golden #FFD54F highlight to both normal & crit!)
        const isMaxGold = this._lastSkillCtx && evaluateMemberSkill(this._lastMember, this._lastSkillCtx).isGoldDmg
        try { floatDmgText.setProperty(prop.MORE, { color: (hit.isCrit || hit.isCannon || isMaxGold) ? 0xffd54f : 0xffffff }) } catch (_e) {}
        safeSetText(floatDmgText, hit.isCannon ? `CANNON -${hit.damage}!` : hit.isCrit ? `-${hit.damage} CRIT!` : isMaxGold ? `★-${hit.damage}` : `-${hit.damage}`)
        safeSetVis(floatDmgText, true)
        this.scheduleTimer('dmg', () => safeSetVis(floatDmgText, false), 800)

        // Charge Crit -> Central Banner flashes gold for 0.8s shouting signature skill!
        if (hit.isCrit) {
          flashBannerTemp(`★ ${this._lastMember.critShout} ★`, 0xfacc15, 800)
        }

        // Immediately redraw 10-block pink HP bar + HP xx% text!
        refreshAll(false, false)

        // White Bear Battle Counter-Attack: EX-CHARM triggers CHARM WAVE!, PEACE never counters!
        this._tapCount += 1
        const enraged = this._lastSkillCtx && this._lastSkillCtx.bossHpPct <= 25
        if (br.counterType && (this._tapCount % 4 === 0 || (enraged && this._tapCount % 2 === 0))) {
          this.scheduleTimer('counterDelay', () => triggerBearAttack(br.counterType), 260)
        }
      }
      const onHpBoxTap = () => {
        if (this._lowBatteryMode) return
        const now = Date.now()
        const defeated = (this._lastSkillCtx && this._lastSkillCtx.defeatedBosses) || 0
        if (defeated >= 15 && now - this._lastHpBoxTapMs <= 650) {
          this._lastHpBoxTapMs = 0
          const nextOverride = !this._saveState.peaceChallengeOverride
          this._saveState = { ...this._saveState, peaceChallengeOverride: nextOverride }
          flashBannerTemp(nextOverride ? 'EX CHALLENGE RESUMED!' : '★ PEACE MODE ON ★', nextOverride ? 0xff5252 : 0xff7eb3, 1500)
          refreshAll(false, true)
          return
        }
        this._lastHpBoxTapMs = now
        onBossTap()
      }
      this._bossAnim.addEventListener(event.CLICK_UP, onBossTap)
      bossHpBorder.addEventListener(event.CLICK_UP, onHpBoxTap)
      bossHpInner.addEventListener(event.CLICK_UP, onHpBoxTap)
      bossStatusText.addEventListener(event.CLICK_UP, onHpBoxTap)
      for (let i = 0; i < bossHpBar.tracks.length; i += 1) {
        bossHpBar.tracks[i].addEventListener(event.CLICK_UP, onHpBoxTap)
        bossHpBar.fills[i].addEventListener(event.CLICK_UP, onHpBoxTap)
      }
    } catch (_e) {}

    refreshAll(true, true)
    startSecTimer()

    if (timeSensor) {
      try {
        timeSensor.onPerMinute(() => refreshAll(true, false))
        timeSensor.onPerDay(() => refreshAll(true, true))
      } catch (_e) {}
    }
    if (stepSensor) {
      try { const fn = () => refreshAll(false, false); stepSensor.onChange(fn); this._cleanup.push(() => stepSensor.offChange(fn)) } catch (_e) {}
    }
    if (hrSensor) {
      try { const fn = () => refreshAll(false, false); hrSensor.onLastChange(fn); this._cleanup.push(() => hrSensor.offLastChange(fn)) } catch (_e) {}
    }
    if (batSensor) {
      try { const fn = () => refreshAll(true, false); batSensor.onChange(fn); this._cleanup.push(() => batSensor.offChange(fn)) } catch (_e) {}
    }

    try {
      createWidget(widget.WIDGET_DELEGATE, {
        resume_call: () => {
          refreshAll(true, false)
          startSecTimer()
          if (!this._lowBatteryMode) {
            safeSetAnimStatus(this._memberAnim, anim_status.RESUME)
            safeSetAnimStatus(this._bossAnim, anim_status.RESUME)
          }

          // Check Bear RESUME events (throttled to at most once per 2 minutes, disabled in low-battery mode)
          const nowMs = Date.now()
          if (!this._lowBatteryMode && nowMs - this._lastResumeEventMs > 120000) {
            const ctx = this._lastSkillCtx || {}
            const standNow = typeof ctx.stand === 'number' ? ctx.stand : null
            if (standNow !== null) {
              if (this._lastStandVal === null || standNow > this._lastStandVal) {
                this._lastStandVal = standNow
                this._lastStandChangeMs = nowMs
              }
            }
            let hrNow = 12; let minNow = 0
            try { if (timeSensor) { hrNow = timeSensor.getHours(); minNow = timeSensor.getMinutes() } } catch (_e) {}
            const isLateNight = (hrNow === 0 && minNow >= 30) || (hrNow >= 1 && hrNow < 5)
            const isSedentary = this._lastStandChangeMs > 0 && (nowMs - this._lastStandChangeMs) >= 3600000
            const isCharmTrigger = (ctx.stress || 0) >= 65 || (ctx.sleepScore > 0 && ctx.sleepScore < 60)

            if (isLateNight) {
              this._lastResumeEventMs = nowMs
              this.scheduleTimer('resumeBear', () => triggerBearAttack('sleepy'), 350)
            } else if (isSedentary) {
              this._lastResumeEventMs = nowMs
              this.scheduleTimer('resumeBear', () => triggerBearAttack('ambush'), 350)
            } else if (isCharmTrigger) {
              this._lastResumeEventMs = nowMs
              this.scheduleTimer('resumeBear', () => triggerBearAttack('charm'), 350)
            }
          }
        },
        pause_call: () => {
          this.clearAllTimers()
          if (vibrator) { try { vibrator.stop() } catch (_e) {} }
          setPopupVisible(false)
          setDexVisible(false)
          hideNewDexModal()
          try { hudDexWidget.setProperty(prop.MORE, { color: 0xffd54f }) } catch (_e) {}
          safeSetVis(bossHitImg, false)
          safeSetVis(vfxImg, false)
          safeSetVis(floatDmgText, false)
          safeSetVis(memberHitVfx, false)
          safeSetVis(memberReactText, false)
          this._bannerOverrideActive = false
          // Immediately reset member & boss X coordinates to default stance so nothing freezes mid-lunge!
          try { this._memberAnim.setProperty(prop.MORE, { x: px(MEMBER_BASE_X) }) } catch (_e) {}
          try { this._bossAnim.setProperty(prop.MORE, { x: px(BOSS_BASE_X) }) } catch (_e) {}
          safeSetAnimStatus(this._memberAnim, anim_status.PAUSE)
          safeSetAnimStatus(this._bossAnim, anim_status.PAUSE)
          persistIfNeeded(true)
        },
      })
    } catch (_e) {}
  },

  onDestroy() {
    this.clearAllTimers()
    if (this._vibrator) { try { this._vibrator.stop() } catch (_e) {} }
    try { if (this._memberAnim) this._memberAnim.setProperty(prop.MORE, { x: px(MEMBER_BASE_X) }) } catch (_e) {}
    try { if (this._bossAnim) this._bossAnim.setProperty(prop.MORE, { x: px(BOSS_BASE_X) }) } catch (_e) {}
    if (this._saveState) { try { writeSave(SAVE_KEY, this._saveState) } catch (_e) {} }
    if (Array.isArray(this._cleanup)) {
      for (let i = 0; i < this._cleanup.length; i += 1) { try { this._cleanup[i]() } catch (_e) {} }
      this._cleanup = []
    }
  },
})
