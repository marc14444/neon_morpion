/**
 * ==========================================================================
 * NEON MORPION — GAMING ENGINE (Architecture 2-Écrans, WSS Multi, BGM, FX)
 * ==========================================================================
 */

// ==========================================
// 1. CONTRÔLEUR AUDIO & MUSIQUE SYNTHWAVE
// ==========================================
class SoundController {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('neon_sound_muted') === 'true';
    this.bgmPlaying = false;
    this.bgmTimer = null;
    this.bgmStep = 0;
    this.bgmGain = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.muted = !this.muted;
    localStorage.setItem('neon_sound_muted', this.muted);
    return !this.muted;
  }

  playMoveX() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.12);
  }

  playMoveO() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.12);

    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.15);
  }

  playVanish() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(120, now + 0.18);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.19);
  }

  playTick() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.05);
  }

  playTaunt() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(580, now + 0.15);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.19);
  }

  playAnnounce() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const notes = [440, 660];
    notes.forEach((freq, idx) => {
      const start = this.ctx.currentTime + idx * 0.06;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.14, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.18);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(start);
      osc.stop(start + 0.2);
    });
  }

  playWin() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const chord = [523.25, 659.25, 783.99, 1046.50];
    chord.forEach((freq, idx) => {
      const start = this.ctx.currentTime + idx * 0.08;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.22, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.38);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(start);
      osc.stop(start + 0.4);
    });
  }

  playDraw() {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.linearRampToValueAtTime(140, now + 0.28);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.29);
  }

  toggleBgm() {
    this.init();
    if (this.bgmPlaying) {
      this.stopBgm();
      return false;
    } else {
      this.startBgm();
      return true;
    }
  }

  startBgm() {
    if (!this.ctx || this.bgmPlaying) return;
    this.bgmPlaying = true;
    this.bgmStep = 0;

    this.bgmGain = this.ctx.createGain();
    this.bgmGain.gain.setValueAtTime(0.06, this.ctx.currentTime);
    this.bgmGain.connect(this.ctx.destination);

    const chords = [
      { bass: 73.42, arp: [146.83, 174.61, 220.00, 293.66] },
      { bass: 58.27, arp: [116.54, 146.83, 174.61, 233.08] },
      { bass: 65.41, arp: [130.81, 164.81, 196.00, 261.63] },
      { bass: 55.00, arp: [110.00, 130.81, 164.81, 220.00] }
    ];

    const stepDuration = 240;

    this.bgmTimer = setInterval(() => {
      if (!this.ctx || !this.bgmPlaying) return;

      const chordIdx = Math.floor(this.bgmStep / 4) % chords.length;
      const noteIdx = this.bgmStep % 4;
      const currentChord = chords[chordIdx];
      const now = this.ctx.currentTime;

      if (noteIdx === 0) {
        const bassOsc = this.ctx.createOscillator();
        const bassGain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(180, now);

        bassOsc.type = 'triangle';
        bassOsc.frequency.setValueAtTime(currentChord.bass, now);

        bassGain.gain.setValueAtTime(0.18, now);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);

        bassOsc.connect(filter);
        filter.connect(bassGain);
        bassGain.connect(this.bgmGain);

        bassOsc.start(now);
        bassOsc.stop(now + 0.85);
      }

      const arpFreq = currentChord.arp[noteIdx];
      const arpOsc = this.ctx.createOscillator();
      const arpGain = this.ctx.createGain();
      const arpFilter = this.ctx.createBiquadFilter();

      arpFilter.type = 'lowpass';
      arpFilter.frequency.setValueAtTime(900, now);

      arpOsc.type = 'sine';
      arpOsc.frequency.setValueAtTime(arpFreq, now);

      arpGain.gain.setValueAtTime(0.12, now);
      arpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      arpOsc.connect(arpFilter);
      arpFilter.connect(arpGain);
      arpGain.connect(this.bgmGain);

      arpOsc.start(now);
      arpOsc.stop(now + 0.24);

      this.bgmStep = (this.bgmStep + 1) % 16;
    }, stepDuration);
  }

  stopBgm() {
    this.bgmPlaying = false;
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (this.bgmGain && this.ctx) {
      try {
        this.bgmGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.3);
      } catch (_) {}
    }
  }
}

// ==========================================
// 2. MOTEUR DE PARTICULES CANVAS (60 FPS FX)
// ==========================================
class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.animating = false;

    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = window.innerWidth * dpr;
    this.canvas.height = window.innerHeight * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  spawnSparks(x, y, color = '#55f6ff', count = 22) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 5.5;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2 + Math.random() * 3.5,
        color,
        alpha: 1,
        decay: 0.025 + Math.random() * 0.025,
        gravity: 0.12
      });
    }
    this.startLoop();
  }

  spawnEvaporation(x, y, color = '#ff4fd8', count = 26) {
    for (let i = 0; i < count; i++) {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.6;
      const speed = 1.5 + Math.random() * 4;
      this.particles.push({
        x: x + (Math.random() - 0.5) * 40,
        y: y + (Math.random() - 0.5) * 40,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 3 + Math.random() * 3,
        color,
        alpha: 1,
        decay: 0.02 + Math.random() * 0.02,
        gravity: -0.05
      });
    }
    this.startLoop();
  }

  spawnConfetti(count = 75) {
    const colors = ['#55f6ff', '#ff4fd8', '#ffe78a', '#ffffff', '#ff9e00'];
    const w = window.innerWidth;
    const h = window.innerHeight;

    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: w * 0.5 + (Math.random() - 0.5) * (w * 0.6),
        y: h * 0.45 + (Math.random() - 0.5) * (h * 0.3),
        vx: (Math.random() - 0.5) * 10,
        vy: -4 - Math.random() * 9,
        size: 3 + Math.random() * 4.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: 0.012 + Math.random() * 0.014,
        gravity: 0.22
      });
    }
    this.startLoop();
  }

  startLoop() {
    if (!this.animating) {
      this.animating = true;
      requestAnimationFrame(() => this.update());
    }
  }

  update() {
    this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    this.ctx.globalCompositeOperation = 'lighter';

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.globalAlpha = Math.max(0, p.alpha);
      this.ctx.fillStyle = p.color;
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = p.color;

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();
    }

    if (this.particles.length > 0) {
      requestAnimationFrame(() => this.update());
    } else {
      this.animating = false;
      this.ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  }
}

// ==========================================
// 3. SÉLECTEURS DOM & NAVIGATION ÉCRANS
// ==========================================

// Écrans
const homeScreen = document.getElementById('homeScreen');
const gameScreen = document.getElementById('gameScreen');
const startBtn = document.getElementById('startBtn');
const backToMenuBtn = document.getElementById('backToMenuBtn');
const homeMultiBtn = document.getElementById('homeMultiBtn');
const ruleInfoBox = document.getElementById('ruleInfoBox');

// Éléments In-Game
const boardEl = document.getElementById('board');
const stageEl = document.getElementById('stage');
const statusEl = document.getElementById('status');
const turnEl = document.getElementById('turn');
const onlineRolePill = document.getElementById('onlineRolePill');
const onlineRoleVal = document.getElementById('onlineRoleVal');
const scoreEl = document.getElementById('score');
const modeEl = document.getElementById('mode');
const modeLabel = document.getElementById('modeLabel');
const levelEl = document.getElementById('level');
const rulesEl = document.getElementById('rules');
const blitzTimerEl = document.getElementById('blitzTimer');
const skinSelect = document.getElementById('skinSelect');
const themeSelect = document.getElementById('themeSelect');
const restartBtn = document.getElementById('restart');
const resetScoreBtn = document.getElementById('resetScore');
const tabletopBtn = document.getElementById('tabletopBtn');
const tabletopStatus = document.getElementById('tabletopStatus');
const cameraBtn = document.getElementById('cameraBtn');
const video = document.getElementById('camera');
const shareBtn = document.getElementById('shareBtn');
const toast = document.getElementById('toast');
const streakVal = document.getElementById('streakVal');
const streakPill = document.getElementById('streakPill');
const fxCanvas = document.getElementById('fxCanvas');

// Audio boutons (Synchronisés Home & Game)
const homeSoundToggle = document.getElementById('homeSoundToggle');
const gameSoundToggle = document.getElementById('gameSoundToggle');
const homeBgmToggle = document.getElementById('homeBgmToggle');
const gameBgmToggle = document.getElementById('gameBgmToggle');

// Home HUD
const homeStreakPill = document.getElementById('homeStreakPill');
const homeStreakVal = document.getElementById('homeStreakVal');
const homeMaxStreakVal = document.getElementById('homeMaxStreakVal');
const homeRankBadge = document.getElementById('homeRankBadge');
const homeStatsBtn = document.getElementById('homeStatsBtn');

// Chrono Blitz & Annonces
const timerWrap = document.getElementById('timerWrap');
const timerBar = document.getElementById('timerBar');
const announcerPopup = document.getElementById('announcerPopup');
const announceMain = document.getElementById('announceMain');
const announceSub = document.getElementById('announceSub');

// Modal Stats & Succès
const statsModal = document.getElementById('statsModal');
const closeStatsModal = document.getElementById('closeStatsModal');
const rankBadge = document.getElementById('rankBadge');
const rankTier = document.getElementById('rankTier');
const rankName = document.getElementById('rankName');
const rankDesc = document.getElementById('rankDesc');
const statGames = document.getElementById('statGames');
const statWins = document.getElementById('statWins');
const statWinrate = document.getElementById('statWinrate');
const statMaxStreak = document.getElementById('statMaxStreak');
const achievementsCount = document.getElementById('achievementsCount');
const achievementsGrid = document.getElementById('achievementsGrid');
const modalShareBtn = document.getElementById('modalShareBtn');
const downloadCardBtn = document.getElementById('downloadCardBtn');
const resetStatsBtn = document.getElementById('resetStatsBtn');

// Modal Multijoueur en ligne
const multiModal = document.getElementById('multiModal');
const closeMultiModal = document.getElementById('closeMultiModal');
const myRoomCode = document.getElementById('myRoomCode');
const refreshRoomBtn = document.getElementById('refreshRoomBtn');
const onlineBadge = document.getElementById('onlineBadge');
const onlineStatusText = document.getElementById('onlineStatusText');
const copyInviteLinkBtn = document.getElementById('copyInviteLinkBtn');
const shareInviteBtn = document.getElementById('shareInviteBtn');
const localMultiHint = document.getElementById('localMultiHint');
const joinRoomInput = document.getElementById('joinRoomInput');
const joinRoomBtn = document.getElementById('joinRoomBtn');
const joinStatusHint = document.getElementById('joinStatusHint');

// Modules
const sound = new SoundController();
const fx = new ParticleSystem(fxCanvas);

// ==========================================
// 4. NAVIGATION & ÉTAT DU JEU
// ==========================================

function showScreen(screenId) {
  if (screenId === 'game') {
    homeScreen.classList.remove('active');
    gameScreen.classList.add('active');
    if (modeEl.value !== 'online') {
      sessionStorage.setItem('neon_active_screen', 'game');
    }
  } else {
    gameScreen.classList.remove('active');
    homeScreen.classList.add('active');
    sessionStorage.setItem('neon_active_screen', 'home');
    stopBlitzTimer();
    updateStreakDisplay();
  }
}

const SKINS = {
  classic: { X: 'X', O: 'O' },
  combat:  { X: '⚔️', O: '🛡️' },
  cyber:   { X: '💀', O: '🤖' },
  cosmic:  { X: '✦', O: '🌀' },
  royal:   { X: '👑', O: '💎' }
};

let currentSkin = localStorage.getItem('neon_skin') || 'classic';

let cells = Array(9).fill('');
let turn = 'X';
let startingPlayer = 'X';
let roundNumber = 1;
let moveSeq = 0;
let over = false;
let score = { X: 0, O: 0 };
let stream = null;
let winningLine = [];

let playerMoves = { X: [], O: [] };
let isTabletop = false;

// Multijoueur Temps Réel (MQTT sur WSS multi-broker)
const MQTT_TOPIC_NS = 'neon-morpion-v3-2026/rooms';
const ROOM_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const MQTT_BROKERS = {
  E: { id: 'E', name: 'EMQX', url: 'wss://broker.emqx.io:8084/mqtt' },
  H: { id: 'H', name: 'HiveMQ', url: 'wss://broker.hivemq.com:8884/mqtt' }
};
const BROKER_PRIORITY = ['E', 'H'];

const myClientId = `nm_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36).slice(-4)}`;
let mqttClient = null;
let activeBrokerKey = null;
let onlineRole = null; // 'host' | 'guest' | null
let onlineState = 'idle'; // 'idle' | 'connecting' | 'waiting' | 'joining' | 'connected'
let myOnlineSymbol = 'X';
let opponentId = null;
let isOnlineConnected = false;
let currentRoomId = '';
let onlineSessionToken = 0;
let joinRetryInterval = null;
let joinTimeoutTimer = null;
let pingInterval = null;
const seenMessageIds = new Set();

// Chrono Blitz
let blitzInterval = null;
let blitzTimeRemaining = 0;
let blitzTotalTime = 0;

// Stats persistées
let currentStreak = parseInt(localStorage.getItem('neon_streak') || '0', 10);
let maxStreak = parseInt(localStorage.getItem('neon_max_streak') || '0', 10);
let userStats = JSON.parse(localStorage.getItem('neon_stats') || '{"games":0,"wins":0,"losses":0,"draws":0}');

const WINNING_COMBINATIONS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

// ==========================================
// 5. SUCCÈS & RANGS ELO
// ==========================================

const ACHIEVEMENTS = [
  { id: 'first_win',   icon: '🎯', name: 'Premier Sang',  desc: 'Remporter sa première victoire' },
  { id: 'duelist',     icon: '⚔️', name: 'Duelliste',     desc: 'Gagner un match 2 joueurs ou En ligne' },
  { id: 'speed_demon', icon: '⚡', name: 'Speed Demon',   desc: 'Gagner avec Chrono Blitz actif' },
  { id: 'streak_3',    icon: '🔥', name: 'En Feu',         desc: 'Série de 3 victoires d’affilée' },
  { id: 'grandmaster', icon: '👑', name: 'Cyber Légende',  desc: 'Atteindre le Rang Grandmaster' },
  { id: 'hard_bot',    icon: '🤖', name: 'Terminator',     desc: 'Battre l’IA en mode Difficile' },
  { id: 'p2p_player',  icon: '🌐', name: 'Netrunner',      desc: 'Jouer un duel en ligne avec un ami' },
  { id: 'flex_card',   icon: '📸', name: 'Influenceur',    desc: 'Exporter une Carte Cyber HD' }
];

let unlockedAchievements = JSON.parse(localStorage.getItem('neon_achievements') || '[]');

function unlockAchievement(id) {
  if (unlockedAchievements.includes(id)) return;

  const ach = ACHIEVEMENTS.find((a) => a.id === id);
  if (!ach) return;

  unlockedAchievements.push(id);
  localStorage.setItem('neon_achievements', JSON.stringify(unlockedAchievements));

  sound.playWin();
  fx.spawnConfetti(50);
  triggerShake();
  showAnnouncement('SUCCÈS DÉBLOQUÉ !', `${ach.icon} ${ach.name}`);
  showToast(`Trophée débloqué : ${ach.name} ! 🏆`);
  updateStatsModal();
}

const RANKS = [
  { minWins: 20, badge: '👑', tier: 'TIER 5', name: 'Cyber Grandmaster', desc: 'Légende absolue de l’arène néon.' },
  { minWins: 12, badge: '💎', tier: 'TIER 4', name: 'Cyber Master', desc: 'Maître incontesté des algorithmes.' },
  { minWins: 6,  badge: '🥇', tier: 'TIER 3', name: 'Neon Knight', desc: 'Combattant d’élite ultra-affûté.' },
  { minWins: 3,  badge: '🥈', tier: 'TIER 2', name: 'Grid Runner', desc: 'En pleine ascension dans la grille.' },
  { minWins: 0,  badge: '🥉', tier: 'TIER 1', name: 'Rookie Néon', desc: 'Fais tes preuves dans l’arène !' }
];

function getPlayerRank() {
  const wins = userStats.wins;
  if (currentStreak >= 5) return RANKS[0];
  return RANKS.find((r) => wins >= r.minWins) || RANKS[RANKS.length - 1];
}

function updateStatsModal() {
  const rank = getPlayerRank();
  rankBadge.textContent = rank.badge;
  rankTier.textContent = rank.tier;
  rankName.textContent = rank.name;
  rankDesc.textContent = rank.desc;

  statGames.textContent = userStats.games;
  statWins.textContent = userStats.wins;
  const winrate = userStats.games > 0 ? Math.round((userStats.wins / userStats.games) * 100) : 0;
  statWinrate.textContent = `${winrate}%`;
  statMaxStreak.textContent = maxStreak;

  const validUnlockedCount = ACHIEVEMENTS.filter((a) => unlockedAchievements.includes(a.id)).length;
  achievementsCount.textContent = `${validUnlockedCount} / ${ACHIEVEMENTS.length}`;
  achievementsGrid.innerHTML = '';

  ACHIEVEMENTS.forEach((ach) => {
    const isUnlocked = unlockedAchievements.includes(ach.id);
    const item = document.createElement('div');
    item.className = 'achievement-item' + (isUnlocked ? ' unlocked' : '');
    item.innerHTML = `
      <div class="ach-icon">${ach.icon}</div>
      <div class="ach-info">
        <div class="ach-name">${ach.name}</div>
        <div class="ach-desc">${ach.desc}</div>
      </div>
    `;
    achievementsGrid.appendChild(item);
  });
}

function showAnnouncement(main, sub) {
  announceMain.textContent = main;
  announceSub.textContent = sub;
  announcerPopup.classList.remove('show');
  void announcerPopup.offsetWidth;
  announcerPopup.classList.add('show');
  sound.playAnnounce();
}

function triggerShake() {
  stageEl.classList.remove('screen-shake');
  void stageEl.offsetWidth;
  stageEl.classList.add('screen-shake');
}

function triggerHaptic(pattern = 20) {
  if (navigator.vibrate) {
    try {
      navigator.vibrate(pattern);
    } catch (_) {}
  }
}

let toastTimer = null;
function showToast(text) {
  toast.textContent = text;
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function updateStreakDisplay() {
  streakVal.textContent = currentStreak;
  homeStreakVal.textContent = currentStreak;
  homeMaxStreakVal.textContent = maxStreak;

  const rank = getPlayerRank();
  homeRankBadge.textContent = `${rank.badge} ${rank.name}`;

  if (currentStreak >= 3) {
    streakPill.classList.add('streak-hot');
    homeStreakPill.classList.add('streak-hot');
  } else {
    streakPill.classList.remove('streak-hot');
    homeStreakPill.classList.remove('streak-hot');
  }
}

function recordWin(winner) {
  userStats.games++;
  const isMe = (modeEl.value === 'online' && winner === myOnlineSymbol) || (modeEl.value !== 'online' && winner === 'X');

  if (isMe) {
    userStats.wins++;
    currentStreak++;
    if (currentStreak > maxStreak) {
      maxStreak = currentStreak;
      localStorage.setItem('neon_max_streak', maxStreak);
    }

    unlockAchievement('first_win');
    if (modeEl.value === 'two' || modeEl.value === 'online') unlockAchievement('duelist');
    if (parseInt(blitzTimerEl.value, 10) > 0) unlockAchievement('speed_demon');
    if (currentStreak >= 3) unlockAchievement('streak_3');
    if (getPlayerRank().tier === 'TIER 5') unlockAchievement('grandmaster');
    if (modeEl.value === 'ai' && levelEl.value === 'hard') unlockAchievement('hard_bot');

    if (currentStreak === 3) showAnnouncement('STREAK x3 !', 'TU ES EN FEU 🔥');
    if (currentStreak === 5) showAnnouncement('DOMINANCE !', 'RANG CYBER GRANDMASTER 👑');
  } else {
    userStats.losses++;
    if (modeEl.value === 'ai' || modeEl.value === 'online') currentStreak = 0;
  }

  localStorage.setItem('neon_stats', JSON.stringify(userStats));
  localStorage.setItem('neon_streak', currentStreak);
  updateStreakDisplay();
}

function recordDraw() {
  userStats.games++;
  userStats.draws++;
  localStorage.setItem('neon_stats', JSON.stringify(userStats));
  updateStreakDisplay();
}

function getSymbol(player) {
  return player === 'X' ? (SKINS[currentSkin]?.X || 'X') : (SKINS[currentSkin]?.O || 'O');
}

function updateRuleInfoBox() {
  if (rulesEl.value === 'ghost') {
    ruleInfoBox.innerHTML = `<strong>Règle Infini Ghost :</strong> 3 pions max par joueur. Poser un 4ème pion fait disparaître le 1er (qui clignote). En duel à deux, le 1er joueur alterne à chaque manche.`;
  } else {
    ruleInfoBox.innerHTML = `<strong>Règle Classique :</strong> Morpion 9 cases équilibré avec matchs nuls. En duel à deux, le joueur qui commence alterne automatiquement à chaque manche !`;
  }
}

// ==========================================
// 6. MOTEUR DU CHRONO BLITZ
// ==========================================

function startBlitzTimer() {
  stopBlitzTimer();
  const seconds = parseInt(blitzTimerEl.value, 10);
  if (seconds <= 0 || over) {
    timerWrap.classList.remove('active');
    return;
  }

  if (modeEl.value === 'online' && !isOnlineConnected) {
    timerWrap.classList.remove('active');
    return;
  }

  timerWrap.classList.add('active');
  blitzTotalTime = seconds;
  blitzTimeRemaining = seconds;
  timerBar.classList.remove('urgent');
  timerBar.style.width = '100%';

  const intervalStepMs = 50;
  blitzInterval = setInterval(() => {
    blitzTimeRemaining -= intervalStepMs / 1000;
    const progress = Math.max(0, (blitzTimeRemaining / blitzTotalTime) * 100);
    timerBar.style.width = `${progress}%`;

    if (blitzTimeRemaining <= 1.5 && !timerBar.classList.contains('urgent')) {
      timerBar.classList.add('urgent');
      sound.playTick();
    }

    if (blitzTimeRemaining <= 0) {
      stopBlitzTimer();
      handleBlitzTimeout();
    }
  }, intervalStepMs);
}

function stopBlitzTimer() {
  if (blitzInterval) {
    clearInterval(blitzInterval);
    blitzInterval = null;
  }
}

function handleBlitzTimeout() {
  if (over) return;
  showAnnouncement("TIME'S UP !", `COUP FORCÉ POUR ${getSymbol(turn)}`);
  triggerShake();

  // En mode en ligne, seul le joueur dont c'est le tour force et envoie le coup
  if (modeEl.value === 'online' && turn !== myOnlineSymbol) return;
  if (modeEl.value === 'ai' && turn === 'O') return;

  const available = cells.map((v, i) => (v ? null : i)).filter((v) => v !== null);
  if (available.length > 0) {
    const randomMove = available[Math.floor(Math.random() * available.length)];
    handleCellClick(randomMove, null, false);
  }
}

// ==========================================
// 7. MULTIJOUEUR EN LIGNE TEMPS RÉEL (WSS MULTI-BROKER)
// ==========================================

function ensureMqttLoaded() {
  if (typeof window.mqtt !== 'undefined' && typeof window.mqtt.connect === 'function') {
    return Promise.resolve(window.mqtt);
  }

  return new Promise((resolve, reject) => {
    const existingFallback = document.querySelector('script[data-mqtt-fallback="1"]');
    if (existingFallback) {
      existingFallback.addEventListener('load', () => {
        if (window.mqtt) resolve(window.mqtt);
        else reject(new Error('MQTT indisponible'));
      });
      existingFallback.addEventListener('error', () => reject(new Error('Échec chargement MQTT')));
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/mqtt@5/dist/mqtt.min.js';
    script.dataset.mqttFallback = '1';
    const timer = setTimeout(() => reject(new Error('Délai dépassé chargement réseau')), 6000);

    script.onload = () => {
      clearTimeout(timer);
      if (window.mqtt && typeof window.mqtt.connect === 'function') resolve(window.mqtt);
      else reject(new Error('Module réseau invalide'));
    };
    script.onerror = () => {
      clearTimeout(timer);
      reject(new Error('Impossible de charger le module multijoueur (vérifie ta connexion).'));
    };
    document.head.appendChild(script);
  });
}

function randomRoomSuffix(length = 4) {
  let out = '';
  for (let i = 0; i < length; i++) {
    out += ROOM_ALPHABET[Math.floor(Math.random() * ROOM_ALPHABET.length)];
  }
  return out;
}

function parseRoomCode(rawInput) {
  if (!rawInput) return '';
  let text = String(rawInput).trim();

  // Extrait automatiquement le code si l'utilisateur colle un lien complet (?room= ou #room=)
  const urlMatch = text.match(/[?&#]room=([A-Za-z0-9_-]+)/i);
  if (urlMatch && urlMatch[1]) {
    text = urlMatch[1];
  }

  return text.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
}

function getRoomTopics(code) {
  const base = `${MQTT_TOPIC_NS}/${code}`;
  return {
    meta: `${base}/meta`,
    events: `${base}/events`
  };
}

function getInviteUrl() {
  const baseUrl = `${window.location.origin}${window.location.pathname}`;
  return `${baseUrl}?room=${encodeURIComponent(currentRoomId)}`;
}

function setOnlineBadgeState(statusType, text) {
  onlineBadge.classList.remove('connected', 'error');
  if (statusType === 'connected') onlineBadge.classList.add('connected');
  if (statusType === 'error') onlineBadge.classList.add('error');
  onlineStatusText.textContent = text;
}

function setJoinHelperState(text, type = '') {
  joinStatusHint.classList.remove('error', 'success');
  if (type) joinStatusHint.classList.add(type);
  joinStatusHint.textContent = text;
}

function setShareButtonsEnabled(enabled) {
  copyInviteLinkBtn.disabled = !enabled;
  shareInviteBtn.disabled = !enabled;
}

function updateOnlineRoleHud() {
  if (modeEl.value === 'online' && isOnlineConnected) {
    onlineRolePill.style.display = 'inline-flex';
    onlineRoleVal.textContent = getSymbol(myOnlineSymbol);
  } else {
    onlineRolePill.style.display = 'none';
  }
}

function clearJoinTimers() {
  if (joinRetryInterval) {
    clearInterval(joinRetryInterval);
    joinRetryInterval = null;
  }
  if (joinTimeoutTimer) {
    clearTimeout(joinTimeoutTimer);
    joinTimeoutTimer = null;
  }
}

function stopPing() {
  if (pingInterval) {
    clearInterval(pingInterval);
    pingInterval = null;
  }
}

function startPing() {
  stopPing();
  pingInterval = setInterval(() => {
    if (isOnlineConnected && mqttClient && mqttClient.connected) {
      publishOnlineEvent('ping', { time: Date.now() });
    }
  }, 4500);
}

function publishHostMeta(status) {
  if (!mqttClient || !mqttClient.connected || onlineRole !== 'host' || !currentRoomId) return;
  const topics = getRoomTopics(currentRoomId);
  const meta = {
    status,
    hostId: myClientId,
    guestId: opponentId,
    rules: rulesEl.value,
    blitz: blitzTimerEl.value,
    updatedAt: Date.now()
  };
  try {
    mqttClient.publish(topics.meta, JSON.stringify(meta), { qos: 1, retain: true });
  } catch (_) {}
}

function publishOnlineEvent(type, payload = {}) {
  if (!mqttClient || !mqttClient.connected || !currentRoomId) return false;
  const topics = getRoomTopics(currentRoomId);
  const envelope = {
    senderId: myClientId,
    msgId: `${myClientId}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    type,
    payload
  };
  try {
    mqttClient.publish(topics.events, JSON.stringify(envelope), { qos: 1, retain: false });
    return true;
  } catch (_) {
    return false;
  }
}

function buildCanonicalStateSnapshot(extra = {}) {
  return {
    hostId: onlineRole === 'host' ? myClientId : opponentId,
    guestId: onlineRole === 'host' ? opponentId : myClientId,
    rules: rulesEl.value,
    blitz: blitzTimerEl.value,
    starter: startingPlayer,
    roundNumber,
    moveSeq,
    score: { X: score.X, O: score.O },
    cells: [...cells],
    playerMoves: {
      X: [...playerMoves.X],
      O: [...playerMoves.O]
    },
    turn,
    over,
    winningLine: [...winningLine],
    ...extra
  };
}

function applyCanonicalStateSnapshot(snap) {
  if (!snap) return;
  if (snap.rules === 'classic' || snap.rules === 'ghost') {
    rulesEl.value = snap.rules;
    updateRuleInfoBox();
  }
  if (snap.blitz !== undefined) {
    blitzTimerEl.value = String(snap.blitz);
  }
  if (Array.isArray(snap.cells) && snap.cells.length === 9) {
    cells = [...snap.cells];
  }
  if (snap.playerMoves && Array.isArray(snap.playerMoves.X) && Array.isArray(snap.playerMoves.O)) {
    playerMoves = { X: [...snap.playerMoves.X], O: [...snap.playerMoves.O] };
  } else {
    playerMoves = { X: [], O: [] };
  }
  if (snap.score && typeof snap.score.X === 'number' && typeof snap.score.O === 'number') {
    score = { X: snap.score.X, O: snap.score.O };
  }
  startingPlayer = snap.starter === 'O' ? 'O' : 'X';
  roundNumber = typeof snap.roundNumber === 'number' ? snap.roundNumber : 1;
  moveSeq = typeof snap.moveSeq === 'number' ? snap.moveSeq : 0;
  turn = snap.turn === 'O' ? 'O' : 'X';
  over = Boolean(snap.over);
  winningLine = Array.isArray(snap.winningLine) ? [...snap.winningLine] : [];

  render();
  updateOnlineRoleHud();

  if (!over) {
    const symTurn = getSymbol(turn);
    say(turn === myOnlineSymbol
      ? `Manche ${roundNumber} — À toi de jouer (<span class="accent">${symTurn}</span>) !`
      : `Manche ${roundNumber} — En attente de ton ami (<span class="accent">${symTurn}</span>)...`
    );
    startBlitzTimer();
  } else {
    stopBlitzTimer();
  }
}

function disconnectOnline(notifyOpponent = true) {
  onlineSessionToken++;
  clearJoinTimers();
  stopPing();

  if (mqttClient) {
    const clientToClose = mqttClient;
    mqttClient = null;
    try {
      const shouldFlush = notifyOpponent && clientToClose.connected && currentRoomId;
      if (shouldFlush) {
        if (isOnlineConnected) {
          const topics = getRoomTopics(currentRoomId);
          clientToClose.publish(topics.events, JSON.stringify({
            senderId: myClientId,
            msgId: `${myClientId}_${Date.now()}_leave`,
            type: 'leave',
            payload: { reason: 'left' }
          }), { qos: 0, retain: false });
        }
        if (onlineRole === 'host') {
          const topics = getRoomTopics(currentRoomId);
          clientToClose.publish(topics.meta, JSON.stringify({
            status: 'closed',
            hostId: myClientId,
            guestId: opponentId,
            updatedAt: Date.now()
          }), { qos: 0, retain: true });
        }
      }
      clientToClose.removeAllListeners();
      if (shouldFlush) {
        setTimeout(() => {
          try { clientToClose.end(true); } catch (_) {}
        }, 180);
      } else {
        clientToClose.end(true);
      }
    } catch (_) {}
  }

  activeBrokerKey = null;
  onlineRole = null;
  onlineState = 'idle';
  opponentId = null;
  isOnlineConnected = false;
  currentRoomId = '';
  seenMessageIds.clear();
  updateOnlineRoleHud();
  setShareButtonsEnabled(false);
}

function connectToMqttBroker(brokerKey, timeoutMs = 9000) {
  const broker = MQTT_BROKERS[brokerKey];
  if (!broker) return Promise.reject(new Error('Serveur inconnu'));

  return new Promise((resolve, reject) => {
    let settled = false;
    const uniqueClientId = `${myClientId}_${Math.random().toString(36).slice(2, 6)}`;

    let client;
    try {
      client = window.mqtt.connect(broker.url, {
        clientId: uniqueClientId,
        protocolVersion: 4,
        timerVariant: 'native',
        clean: true,
        connectTimeout: timeoutMs,
        reconnectPeriod: 2000,
        keepalive: 25
      });
    } catch (err) {
      reject(err);
      return;
    }

    const failTimer = setTimeout(() => {
      if (settled) return;
      settled = true;
      try {
        client.removeAllListeners();
        client.end(true);
      } catch (_) {}
      reject(new Error(`Serveur ${broker.name} injoignable (délai dépassé).`));
    }, timeoutMs);

    const onConnect = () => {
      if (settled) return;
      settled = true;
      clearTimeout(failTimer);
      client.off('error', onInitialError);
      resolve({ client, brokerKey });
    };

    const onInitialError = (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(failTimer);
      try {
        client.removeAllListeners();
        client.end(true);
      } catch (_) {}
      reject(err || new Error(`Erreur serveur ${broker.name}`));
    };

    client.once('connect', onConnect);
    client.once('error', onInitialError);
  });
}

async function connectFirstAvailableBroker(preferredKeys = BROKER_PRIORITY, timeoutMs = 8000) {
  await ensureMqttLoaded();
  let lastError = null;
  for (const key of preferredKeys) {
    try {
      return await connectToMqttBroker(key, timeoutMs);
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error('Serveurs en ligne momentanément indisponibles.');
}

function subscribeRoomTopics(client, code) {
  const topics = getRoomTopics(code);
  return new Promise((resolve, reject) => {
    client.subscribe([topics.meta, topics.events], { qos: 1 }, (err) => {
      if (err) reject(err);
      else resolve(topics);
    });
  });
}

function attachClientLifecycle(client, code, token) {
  const topics = getRoomTopics(code);

  client.on('message', (topic, rawPayload) => {
    if (token !== onlineSessionToken) return;
    let data;
    try {
      data = JSON.parse(rawPayload.toString());
    } catch (_) {
      return;
    }

    if (topic === topics.meta) {
      handleRoomMetaMessage(data);
    } else if (topic === topics.events) {
      handleRoomEventMessage(data);
    }
  });

  client.on('reconnect', () => {
    if (token !== onlineSessionToken) return;
    if (isOnlineConnected) {
      modeLabel.textContent = 'Reconnexion... 🟡';
    } else {
      setOnlineBadgeState('connecting', 'Reconnexion au serveur...');
    }
  });

  client.on('connect', () => {
    if (token !== onlineSessionToken) return;
    // Re-subscribe automatiquement après reconnexion mobile / sortie d'arrière-plan
    client.subscribe([topics.meta, topics.events], { qos: 1 }, () => {
      if (token !== onlineSessionToken) return;
      if (onlineRole === 'host' && !isOnlineConnected) {
        publishHostMeta('waiting');
        setOnlineBadgeState('waiting', `Salon ${code} actif — En attente d'un ami... ⏳`);
      } else if (isOnlineConnected) {
        modeLabel.textContent = `En ligne 🟢 (${getSymbol(myOnlineSymbol)})`;
        if (onlineRole === 'host') {
          publishHostMeta('playing');
          publishOnlineEvent('state_sync', buildCanonicalStateSnapshot());
        } else {
          publishOnlineEvent('sync_req', {});
        }
      }
    });
  });

  client.on('offline', () => {
    if (token !== onlineSessionToken) return;
    if (isOnlineConnected) {
      modeLabel.textContent = 'Réseau instable 🟠';
    }
  });
}

async function createOnlineRoom(preferredBrokerKey = null) {
  disconnectOnline(true);
  const token = ++onlineSessionToken;

  onlineRole = 'host';
  onlineState = 'connecting';
  myOnlineSymbol = 'X';
  myRoomCode.textContent = '...';
  setShareButtonsEnabled(false);
  setOnlineBadgeState('connecting', 'Connexion au serveur temps réel...');
  setJoinHelperState("Colle le code de 5 caractères ou le lien d'invitation de ton ami.");

  const order = preferredBrokerKey && MQTT_BROKERS[preferredBrokerKey]
    ? [preferredBrokerKey, ...BROKER_PRIORITY.filter((k) => k !== preferredBrokerKey)]
    : BROKER_PRIORITY;

  try {
    const { client, brokerKey } = await connectFirstAvailableBroker(order, 8000);
    if (token !== onlineSessionToken) {
      try { client.end(true); } catch (_) {}
      return;
    }

    const code = `${brokerKey}${randomRoomSuffix(4)}`;
    mqttClient = client;
    activeBrokerKey = brokerKey;
    currentRoomId = code;

    attachClientLifecycle(client, code, token);
    await subscribeRoomTopics(client, code);

    if (token !== onlineSessionToken) {
      try { client.end(true); } catch (_) {}
      return;
    }

    const brokerName = MQTT_BROKERS[brokerKey]?.name || brokerKey;
    onlineState = 'waiting';
    myRoomCode.textContent = code;
    setShareButtonsEnabled(true);
    publishHostMeta('waiting');
    setOnlineBadgeState('waiting', `Salon prêt (${brokerName}) — En attente d'un ami... ⏳`);
  } catch (err) {
    if (token !== onlineSessionToken) return;
    onlineState = 'idle';
    myRoomCode.textContent = 'ERREUR';
    setShareButtonsEnabled(false);
    setOnlineBadgeState('error', err.message || 'Serveur inaccessible. Vérifie ta connexion.');
    showToast('Impossible de créer le salon. Réessaie !');
  }
}

async function joinOnlineRoom(rawInput) {
  const code = parseRoomCode(rawInput);
  if (!code || code.length < 4 || code.length > 8) {
    setJoinHelperState('Code invalide. Entre un code de 5 caractères (ex: E7K4M).', 'error');
    showToast('Code de salon invalide.');
    return;
  }

  if (onlineRole === 'host' && currentRoomId === code && mqttClient && mqttClient.connected) {
    setJoinHelperState("C'est ton propre salon ! Envoie ce code à ton ami.", 'error');
    showToast('Tu ne peux pas rejoindre ton propre salon !');
    return;
  }

  multiModal.classList.add('open');
  disconnectOnline(true);
  const token = ++onlineSessionToken;

  onlineRole = 'guest';
  onlineState = 'joining';
  myOnlineSymbol = 'O';
  currentRoomId = code;
  myRoomCode.textContent = '---';
  joinRoomInput.value = code;
  joinRoomBtn.disabled = true;
  joinRoomBtn.textContent = 'Connexion...';

  const prefix = code[0];
  const targetBroker = MQTT_BROKERS[prefix];
  const brokerLabel = targetBroker ? targetBroker.name : 'serveur';
  // Toujours se connecter STRICTEMENT au broker encodé dans le code pour éviter toute désynchronisation
  const targetKeys = targetBroker ? [prefix] : BROKER_PRIORITY;

  setOnlineBadgeState('connecting', `Connexion à ${brokerLabel}...`);
  setJoinHelperState(`Connexion au serveur ${brokerLabel} pour le salon ${code}...`);

  try {
    let connResult;
    try {
      connResult = await connectFirstAvailableBroker(targetKeys, 8500);
    } catch (_) {
      if (token !== onlineSessionToken) return;
      setJoinHelperState(`Nouvelle tentative sur ${brokerLabel}...`);
      connResult = await connectFirstAvailableBroker(targetKeys, 8500);
    }

    const { client, brokerKey } = connResult;
    if (token !== onlineSessionToken) {
      try { client.end(true); } catch (_) {}
      return;
    }

    mqttClient = client;
    activeBrokerKey = brokerKey;

    attachClientLifecycle(client, code, token);
    await subscribeRoomTopics(client, code);

    if (token !== onlineSessionToken) {
      try { client.end(true); } catch (_) {}
      return;
    }

    const activeName = MQTT_BROKERS[brokerKey]?.name || brokerLabel;
    setOnlineBadgeState('connecting', `Connecté (${activeName}) — Appel du salon ${code}...`);
    setJoinHelperState(`Connecté à ${activeName} ! En attente de réponse de l'hôte ${code}...`);

    const sendJoinRequest = () => {
      if (token !== onlineSessionToken || isOnlineConnected) return;
      publishOnlineEvent('join_req', { clientId: myClientId });
    };

    sendJoinRequest();
    joinRetryInterval = setInterval(sendJoinRequest, 1500);

    joinTimeoutTimer = setTimeout(() => {
      if (token !== onlineSessionToken || isOnlineConnected) return;
      disconnectOnline(false);
      resetJoinButtonUI();
      setOnlineBadgeState('error', `Salon ${code} introuvable (${activeName}).`);
      setJoinHelperState(`Aucun hôte actif sur ${code}. Vérifie que les 2 appareils affichent bien v3.1 et que le salon est ouvert.`, 'error');
      showToast(`Salon ${code} introuvable.`);
    }, 16000);
  } catch (err) {
    if (token !== onlineSessionToken) return;
    disconnectOnline(false);
    resetJoinButtonUI();
    setOnlineBadgeState('error', `Impossible de joindre ${brokerLabel}.`);
    setJoinHelperState(`Réseau bloqué ou hors ligne sur ${brokerLabel}. Clique ↻ sur l'autre appareil pour changer de serveur.`, 'error');
    showToast('Erreur réseau lors de la connexion.');
  }
}

function resetJoinButtonUI() {
  joinRoomBtn.disabled = false;
  joinRoomBtn.textContent = 'Rejoindre';
}

function handleRoomMetaMessage(meta) {
  if (!meta || onlineRole !== 'guest' || isOnlineConnected) return;

  if (meta.status === 'closed') {
    disconnectOnline(false);
    resetJoinButtonUI();
    setOnlineBadgeState('error', 'Ce salon a été fermé par son hôte.');
    setJoinHelperState("Demande à ton ami de créer un nouveau salon.", 'error');
    showToast('Salon fermé.');
    return;
  }

  if (meta.status === 'playing' && meta.guestId && meta.guestId !== myClientId) {
    disconnectOnline(false);
    resetJoinButtonUI();
    setOnlineBadgeState('error', 'Salon déjà complet (2/2 joueurs).');
    setJoinHelperState('Ce salon a déjà deux joueurs en duel.', 'error');
    showToast('Salon complet !');
    return;
  }

  if (meta.status === 'waiting' && meta.hostId) {
    setJoinHelperState(`Salon trouvé ! Synchronisation avec l'hôte...`, 'success');
  }
}

function enterOnlineArena() {
  isOnlineConnected = true;
  onlineState = 'connected';
  modeEl.value = 'online';
  tabletopBtn.style.display = 'none';
  isTabletop = false;
  stageEl.classList.remove('tabletop-active');

  clearJoinTimers();
  resetJoinButtonUI();
  setOnlineBadgeState('connected', `Connecté ! Tu es ${getSymbol(myOnlineSymbol)}`);
  setJoinHelperState('Connexion établie ! Lancement du duel...', 'success');
  modeLabel.textContent = `En ligne 🟢 (${getSymbol(myOnlineSymbol)})`;
  updateOnlineRoleHud();

  unlockAchievement('p2p_player');

  // Nettoie ?room= ou #room= de l'URL pour éviter un re-join périmé plus tard
  if (window.location.search.includes('room=') || window.location.hash.includes('room=')) {
    try {
      window.history.replaceState({}, '', window.location.pathname);
    } catch (_) {}
  }

  sound.playWin();
  triggerShake();

  multiModal.classList.remove('open');
  showScreen('game');
  showAnnouncement('DUEL CONNECTÉ !', `TU JOUES LES ${getSymbol(myOnlineSymbol)}`);
  startPing();
}

function handleRoomEventMessage(envelope) {
  if (!envelope || !envelope.type || envelope.senderId === myClientId) return;

  // Idempotence : ignore les doublons QoS 1
  if (envelope.msgId) {
    if (seenMessageIds.has(envelope.msgId)) return;
    seenMessageIds.add(envelope.msgId);
    if (seenMessageIds.size > 250) {
      const oldest = seenMessageIds.values().next().value;
      seenMessageIds.delete(oldest);
    }
  }

  const { type, payload = {}, senderId } = envelope;

  switch (type) {
    case 'join_req': {
      if (onlineRole !== 'host') return;

      // Déjà en partie avec un autre invité
      if (opponentId && opponentId !== senderId && isOnlineConnected) {
        publishOnlineEvent('room_full', { targetId: senderId });
        return;
      }

      const isRejoiningSameGuest = isOnlineConnected && opponentId === senderId;
      opponentId = senderId;

      if (!isRejoiningSameGuest) {
        score = { X: 0, O: 0 };
        roundNumber = 1;
        startingPlayer = 'X';
        moveSeq = 0;
        cells = Array(9).fill('');
        playerMoves = { X: [], O: [] };
        turn = startingPlayer;
        over = false;
        winningLine = [];

        publishHostMeta('playing');
        publishOnlineEvent('join_ack', buildCanonicalStateSnapshot({ targetId: senderId }));
        enterOnlineArena();
        applyCanonicalStateSnapshot(buildCanonicalStateSnapshot());
      } else {
        publishOnlineEvent('join_ack', buildCanonicalStateSnapshot({ targetId: senderId }));
      }
      break;
    }

    case 'room_full': {
      if (onlineRole === 'guest' && payload.targetId === myClientId && !isOnlineConnected) {
        disconnectOnline(false);
        resetJoinButtonUI();
        setOnlineBadgeState('error', 'Ce salon est déjà complet (2/2 joueurs).');
        setJoinHelperState('Demande un nouveau code à ton ami.', 'error');
        showToast('Salon complet !');
      }
      break;
    }

    case 'join_ack': {
      if (onlineRole !== 'guest' || payload.targetId !== myClientId) return;
      opponentId = payload.hostId || senderId;
      myOnlineSymbol = 'O';
      enterOnlineArena();
      applyCanonicalStateSnapshot(payload);
      break;
    }

    case 'move': {
      if (!isOnlineConnected || (opponentId && senderId !== opponentId)) return;

      if (payload.roundNumber !== roundNumber || payload.moveSeq > moveSeq + 1) {
        publishOnlineEvent('sync_req', {});
        return;
      }
      if (payload.moveSeq <= moveSeq) return;
      if (payload.player !== turn || over || cells[payload.index]) {
        publishOnlineEvent('sync_req', {});
        return;
      }

      moveSeq = payload.moveSeq;
      handleCellClick(payload.index, null, true);
      break;
    }

    case 'new_game': {
      if (!isOnlineConnected || (opponentId && senderId !== opponentId)) return;
      if (payload.rules === 'classic' || payload.rules === 'ghost') {
        rulesEl.value = payload.rules;
        updateRuleInfoBox();
      }
      if (payload.blitz !== undefined) {
        blitzTimerEl.value = String(payload.blitz);
      }
      roundNumber = typeof payload.roundNumber === 'number' ? payload.roundNumber : roundNumber + 1;
      startingPlayer = payload.starter === 'O' ? 'O' : 'X';
      newGame(false, false);
      showAnnouncement(`MANCHE ${roundNumber} !`, `${getSymbol(startingPlayer)} COMMENCE`);
      break;
    }

    case 'reset_score': {
      if (!isOnlineConnected || (opponentId && senderId !== opponentId)) return;
      score = { X: 0, O: 0 };
      roundNumber = 1;
      startingPlayer = 'X';
      newGame(false, false);
      showToast('Score réinitialisé pour les deux joueurs !');
      break;
    }

    case 'sync_req': {
      if (isOnlineConnected && onlineRole === 'host') {
        publishOnlineEvent('state_sync', buildCanonicalStateSnapshot());
      }
      break;
    }

    case 'state_sync': {
      if (isOnlineConnected && onlineRole === 'guest') {
        applyCanonicalStateSnapshot(payload);
      }
      break;
    }

    case 'taunt': {
      if (isOnlineConnected && payload.emoji) {
        spawnFloatingEmoji(payload.emoji);
      }
      break;
    }

    case 'ping': {
      if (isOnlineConnected) {
        publishOnlineEvent('pong', { time: payload.time });
      }
      break;
    }

    case 'pong': {
      if (isOnlineConnected && typeof payload.time === 'number') {
        const latency = Math.max(1, Math.round((Date.now() - payload.time) / 2));
        modeLabel.textContent = `En ligne 🟢 ${latency}ms`;
      }
      break;
    }

    case 'leave': {
      if (!isOnlineConnected || (opponentId && senderId !== opponentId)) return;
      isOnlineConnected = false;
      opponentId = null;
      stopPing();
      stopBlitzTimer();
      modeLabel.textContent = 'Déconnecté 🔴';
      updateOnlineRoleHud();
      render();
      say('Ton adversaire a quitté le salon. Clique sur <span class="accent">← RÉGLAGES</span> pour relancer un duel.');
      showAnnouncement('DÉCONNECTÉ', 'TON AMI A QUITTÉ LA PARTIE');
      showToast("L'adversaire a quitté le duel.");
      break;
    }
  }
}

function openMultiModal(autoCreate = true) {
  const isLocalHost = ['localhost', '127.0.0.1', ''].includes(window.location.hostname) || window.location.protocol === 'file:';
  localMultiHint.style.display = isLocalHost ? 'block' : 'none';

  multiModal.classList.add('open');

  if (autoCreate && onlineState === 'idle') {
    createOnlineRoom();
  }
}

// Reconnexion automatique au retour d'arrière-plan mobile (ex: après partage WhatsApp)
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && mqttClient && onlineState !== 'idle') {
    if (!mqttClient.connected) {
      try {
        mqttClient.reconnect();
      } catch (_) {}
    } else if (onlineRole === 'host' && !isOnlineConnected) {
      publishHostMeta('waiting');
    } else if (isOnlineConnected && onlineRole === 'guest') {
      publishOnlineEvent('sync_req', {});
    }
  }
});

// Ne pas fermer le salon sur pagehide (iOS/Android déclenchent pagehide au passage sur WhatsApp/Messages !)
window.addEventListener('beforeunload', () => {
  if (mqttClient && mqttClient.connected && currentRoomId && isOnlineConnected) {
    publishOnlineEvent('leave', { reason: 'unload' });
  }
});

// ==========================================
// 8. LOGIQUE DE JEU (CLASSIQUE & GHOST)
// ==========================================

function checkWinner(board = cells) {
  for (const line of WINNING_COMBINATIONS) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line };
    }
  }

  if (rulesEl.value === 'classic' && board.every(Boolean)) {
    return { player: 'draw', line: [] };
  }

  return null;
}

function say(html) {
  statusEl.innerHTML = html;
  if (isTabletop) {
    tabletopStatus.innerHTML = html;
  }
}

function render() {
  boardEl.innerHTML = '';

  const oldestX = rulesEl.value === 'ghost' && playerMoves.X.length === 3 ? playerMoves.X[0] : null;
  const oldestO = rulesEl.value === 'ghost' && playerMoves.O.length === 3 ? playerMoves.O[0] : null;

  const symX = getSymbol('X');
  const symO = getSymbol('O');

  cells.forEach((val, index) => {
    const btn = document.createElement('button');
    btn.className = 'cell' + (val ? ` ${val.toLowerCase()}` : '');

    if (winningLine.includes(index)) {
      btn.classList.add('win');
    }

    if ((index === oldestX && turn === 'X') || (index === oldestO && turn === 'O')) {
      btn.classList.add('ghost-warning');
    }

    btn.textContent = val === 'X' ? symX : val === 'O' ? symO : '';
    btn.setAttribute('aria-label', `Case ${index + 1}${val ? ', ' + val : ''}`);

    const isAiTurn = modeEl.value === 'ai' && turn === 'O';
    const isOnlineLocked = modeEl.value === 'online' && (!isOnlineConnected || turn !== myOnlineSymbol);
    btn.disabled = over || Boolean(val) || isAiTurn || isOnlineLocked;

    btn.addEventListener('click', (e) => handleCellClick(index, e, false));
    boardEl.appendChild(btn);
  });

  const curSymbol = getSymbol(turn);
  turnEl.textContent = over ? '—' : curSymbol;
  if (modeEl.value === 'two') modeLabel.textContent = isTabletop ? 'Tabletop 180°' : '2 joueurs';
  else if (modeEl.value === 'ai') modeLabel.textContent = 'vs IA';
  scoreEl.textContent = `${score.X} — ${score.O}`;
  updateOnlineRoleHud();
}

function finish() {
  const result = checkWinner();
  if (!result) return false;

  over = true;
  stopBlitzTimer();
  winningLine = result.line;

  const symWinner = result.player && result.player !== 'draw' ? getSymbol(result.player) : '';

  if (result.player === 'draw') {
    sound.playDraw();
    const nextStarterSym = getSymbol(startingPlayer === 'X' ? 'O' : 'X');
    const fairNote = (modeEl.value === 'two' || modeEl.value === 'online')
      ? ` <span class="accent">${nextStarterSym}</span> commencera la prochaine manche.`
      : ' <span class="accent">Bien joué à tous les deux.</span>';
    say(`Match nul !${fairNote}`);
    showAnnouncement('ÉGALITÉ !', 'MATCH NUL ÉQUILIBRÉ');
    recordDraw();
  } else {
    sound.playWin();
    triggerShake();
    triggerHaptic([40, 60, 100]);
    fx.spawnConfetti();

    score[result.player]++;
    recordWin(result.player);

    const isMe = modeEl.value === 'online' ? result.player === myOnlineSymbol : result.player === 'X';
    const title = isMe
      ? `Victoire Explosive (${symWinner}) ! 🏆`
      : modeEl.value === 'online'
        ? `Ton adversaire (${symWinner}) remporte la manche !`
        : `Victoire du joueur ${symWinner} !`;
    say(title);
  }

  render();
  return true;
}

function handleCellClick(index, event, fromRemote = false) {
  if (over) return;
  if (cells[index]) return;

  if (modeEl.value === 'online' && !fromRemote) {
    if (!isOnlineConnected || turn !== myOnlineSymbol) return;
    moveSeq++;
    publishOnlineEvent('move', {
      index,
      player: myOnlineSymbol,
      roundNumber,
      moveSeq
    });
  }

  const rect = event && event.currentTarget
    ? event.currentTarget.getBoundingClientRect()
    : (boardEl.children[index] ? boardEl.children[index].getBoundingClientRect() : null);
  const clickX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const clickY = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

  if (turn === 'X') {
    sound.playMoveX();
    fx.spawnSparks(clickX, clickY, getComputedStyle(document.documentElement).getPropertyValue('--cyan').trim());
    triggerHaptic(18);
  } else {
    sound.playMoveO();
    fx.spawnSparks(clickX, clickY, getComputedStyle(document.documentElement).getPropertyValue('--pink').trim());
    triggerHaptic(18);
  }

  if (rulesEl.value === 'ghost') {
    const currentQueue = playerMoves[turn];

    if (currentQueue.length >= 3) {
      const vanishedIndex = currentQueue.shift();
      cells[vanishedIndex] = '';

      const oldCellEl = boardEl.children[vanishedIndex];
      if (oldCellEl) {
        const oldRect = oldCellEl.getBoundingClientRect();
        fx.spawnEvaporation(oldRect.left + oldRect.width / 2, oldRect.top + oldRect.height / 2);
      }
      sound.playVanish();
      showAnnouncement('GHOSTED !', 'PIÈCE DÉSINTÉGRÉE ⚡');
    }

    currentQueue.push(index);
  }

  cells[index] = turn;

  if (finish()) return;

  turn = turn === 'X' ? 'O' : 'X';
  render();

  const nextSym = getSymbol(turn);
  if (modeEl.value === 'online') {
    const isMyTurnOnline = turn === myOnlineSymbol;
    say(isMyTurnOnline
      ? `À toi de jouer (<span class="accent">${nextSym}</span>) !`
      : `En attente de ton ami (<span class="accent">${nextSym}</span>)...`
    );
  } else {
    say(`Au joueur <span class="accent">${nextSym}</span> de jouer.`);
  }

  startBlitzTimer();

  if (modeEl.value === 'ai' && turn === 'O') {
    setTimeout(aiTurn, 320);
  }
}

// ==========================================
// 9. IA MINIMAX & GHOST
// ==========================================

function aiTurn() {
  if (over || modeEl.value !== 'ai' || turn !== 'O') return;

  let move;
  if (rulesEl.value === 'classic') {
    if (levelEl.value === 'hard') {
      // Sur plateau vide, joue directement centre/coin pour instantanéité mobile
      if (cells.every((c) => !c)) {
        move = 4;
      } else {
        move = bestMove(cells, 'O').index;
      }
    } else {
      const empty = cells.map((v, i) => (v ? null : i)).filter((v) => v !== null);
      const winMove = findWinning(cells, 'O') ?? findWinning(cells, 'X');
      move = winMove !== null ? winMove : empty[Math.floor(Math.random() * empty.length)];
    }
  } else {
    move = getGhostAiMove();
  }

  if (move === undefined || move === null || move === -1) return;

  const targetBtn = boardEl.children[move];
  handleCellClick(move, { currentTarget: targetBtn }, false);

  if (Math.random() < 0.2) {
    setTimeout(() => spawnFloatingEmoji('💀'), 400);
  }
}

function findWinning(board, player) {
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = player;
      const w = checkWinner(board);
      board[i] = '';
      if (w && w.player === player) return i;
    }
  }
  return null;
}

function bestMove(board, player) {
  const res = checkWinner(board);
  if (res) {
    return { score: res.player === 'O' ? 10 : res.player === 'X' ? -10 : 0 };
  }

  const choices = [];
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = player;
      const nextScore = bestMove(board, player === 'O' ? 'X' : 'O').score;
      board[i] = '';
      choices.push({ index: i, score: nextScore });
    }
  }

  if (player === 'O') {
    return choices.reduce((best, curr) => (curr.score > best.score ? curr : best));
  }
  return choices.reduce((best, curr) => (curr.score < best.score ? curr : best));
}

function getGhostAiMove() {
  const simulatedBoard = [...cells];
  if (playerMoves.O.length >= 3) {
    simulatedBoard[playerMoves.O[0]] = '';
  }

  const win = findWinning(simulatedBoard, 'O');
  if (win !== null) return win;

  const simulatedBoardX = [...cells];
  if (playerMoves.X.length >= 3) {
    simulatedBoardX[playerMoves.X[0]] = '';
  }
  const block = findWinning(simulatedBoardX, 'X');
  if (block !== null && !cells[block]) return block;

  if (!cells[4]) return 4;

  const corners = [0, 2, 6, 8].filter((i) => !cells[i]);
  if (corners.length > 0) {
    return corners[Math.floor(Math.random() * corners.length)];
  }

  const available = cells.map((v, i) => (v ? null : i)).filter((v) => v !== null);
  return available[Math.floor(Math.random() * available.length)];
}

// ==========================================
// 10. TAUNTS & ÉMOJIS EN DIRECT
// ==========================================

function spawnFloatingEmoji(emoji) {
  sound.playTaunt();
  triggerHaptic(25);

  const emojiEl = document.createElement('div');
  emojiEl.className = 'floating-emoji';
  emojiEl.textContent = emoji;
  stageEl.appendChild(emojiEl);

  setTimeout(() => emojiEl.remove(), 1250);
}

document.querySelectorAll('.taunt-btn').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const emoji = btn.dataset.emoji;
    spawnFloatingEmoji(emoji);

    if (modeEl.value === 'online' && isOnlineConnected) {
      publishOnlineEvent('taunt', { emoji });
    }
  });
});

// ==========================================
// 11. EXPORT DE CARTE CYBER HD (CANVAS 1080x1080)
// ==========================================

function exportCyberCard() {
  unlockAchievement('flex_card');

  const rank = getPlayerRank();
  const winrate = userStats.games > 0 ? Math.round((userStats.wins / userStats.games) * 100) : 0;
  const symX = getSymbol('X');
  const symO = getSymbol('O');

  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1080;
  const ctx = canvas.getContext('2d');

  const bgGrad = ctx.createRadialGradient(540, 200, 50, 540, 540, 750);
  bgGrad.addColorStop(0, '#172750');
  bgGrad.addColorStop(0.5, '#090d20');
  bgGrad.addColorStop(1, '#050710');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1080, 1080);

  ctx.strokeStyle = '#55f6ff';
  ctx.lineWidth = 10;
  ctx.strokeRect(40, 40, 1000, 1000);

  ctx.strokeStyle = '#ff4fd8';
  ctx.lineWidth = 2;
  ctx.strokeRect(55, 55, 970, 970);

  ctx.fillStyle = '#55f6ff';
  ctx.font = 'bold 28px sans-serif';
  ctx.textAlign = 'center';
  ctx.letterSpacing = '6px';
  ctx.fillText('AR PLAYGROUND · CYBER DOSSIER', 540, 140);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 90px sans-serif';
  ctx.fillText('NEON MORPION', 540, 240);

  ctx.font = '120px sans-serif';
  ctx.fillText(rank.badge, 540, 390);

  ctx.fillStyle = '#ffe78a';
  ctx.font = 'bold 44px sans-serif';
  ctx.fillText(`${rank.tier} — ${rank.name}`, 540, 470);

  const statsY = 540;
  const boxWidth = 210;
  const boxHeight = 160;
  const gap = 30;
  const startX = 540 - (boxWidth * 4 + gap * 3) / 2;

  const stats = [
    { label: 'PARTIES', val: userStats.games },
    { label: 'VICTOIRES', val: userStats.wins },
    { label: 'WINRATE', val: `${winrate}%` },
    { label: 'STREAK MAX', val: `🔥 ${maxStreak}` }
  ];

  stats.forEach((s, i) => {
    const x = startX + i * (boxWidth + gap);
    ctx.fillStyle = 'rgba(18, 28, 57, 0.85)';
    ctx.strokeStyle = '#55f6ff55';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(x, statsY, boxWidth, boxHeight, 18);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 48px sans-serif';
    ctx.fillText(s.val, x + boxWidth / 2, statsY + 75);

    ctx.fillStyle = '#9db2db';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(s.label, x + boxWidth / 2, statsY + 125);
  });

  const gridStartX = 390;
  const gridStartY = 740;
  const cellSize = 100;

  ctx.strokeStyle = '#53668e88';
  ctx.lineWidth = 4;
  for (let r = 1; r < 3; r++) {
    ctx.beginPath();
    ctx.moveTo(gridStartX, gridStartY + r * cellSize);
    ctx.lineTo(gridStartX + 300, gridStartY + r * cellSize);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(gridStartX + r * cellSize, gridStartY);
    ctx.lineTo(gridStartX + r * cellSize, gridStartY + 300);
    ctx.stroke();
  }

  cells.forEach((val, idx) => {
    if (!val) return;
    const col = idx % 3;
    const row = Math.floor(idx / 3);
    const cx = gridStartX + col * cellSize + cellSize / 2;
    const cy = gridStartY + row * cellSize + cellSize / 2 + 25;

    ctx.fillStyle = val === 'X' ? '#55f6ff' : '#ff4fd8';
    ctx.font = '850 70px sans-serif';
    ctx.fillText(val === 'X' ? symX : symO, cx, cy);
  });

  ctx.fillStyle = '#cad5f0';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('DÉFIE-MOI SUR NEON MORPION', 540, 1010);

  const a = document.createElement('a');
  a.download = `neon-morpion-${rank.name.toLowerCase().replace(/\s+/g, '-')}.png`;
  a.href = canvas.toDataURL('image/png');
  a.click();

  showToast('Carte Cyber HD générée et téléchargée ! 📸');
}

// ==========================================
// 12. CYCLE DE VIE & ÉVÉNEMENTS
// ==========================================

function newGame(broadcast = true, advanceRound = false) {
  stopBlitzTimer();

  const isTwoPlayerMode = modeEl.value === 'two' || modeEl.value === 'online';
  if (advanceRound && isTwoPlayerMode) {
    roundNumber++;
    startingPlayer = roundNumber % 2 === 1 ? 'X' : 'O';
  } else if (!isTwoPlayerMode) {
    roundNumber = 1;
    startingPlayer = 'X';
  }

  cells = Array(9).fill('');
  playerMoves = { X: [], O: [] };
  moveSeq = 0;
  turn = startingPlayer;
  over = false;
  winningLine = [];
  render();

  const symTurn = getSymbol(turn);

  if (modeEl.value === 'online') {
    if (!isOnlineConnected) {
      say('Aucun adversaire connecté. Ouvre un salon depuis <span class="accent">← RÉGLAGES</span>.');
      return;
    }
    say(myOnlineSymbol === turn
      ? `Manche ${roundNumber} — À toi de commencer (<span class="accent">${symTurn}</span>) !`
      : `Manche ${roundNumber} — En attente du premier coup de <span class="accent">${symTurn}</span>...`
    );
    if (broadcast) {
      publishOnlineEvent('new_game', {
        rules: rulesEl.value,
        blitz: blitzTimerEl.value,
        starter: startingPlayer,
        roundNumber
      });
    }
  } else if (modeEl.value === 'two') {
    say(`Manche ${roundNumber} — Au joueur <span class="accent">${symTurn}</span> de commencer.`);
  } else {
    say(`Au joueur <span class="accent">${symTurn}</span> de commencer.`);
  }

  startBlitzTimer();
}

function resetScore() {
  score = { X: 0, O: 0 };
  roundNumber = 1;
  startingPlayer = 'X';
  currentStreak = 0;
  localStorage.setItem('neon_streak', '0');
  updateStreakDisplay();

  if (modeEl.value === 'online' && isOnlineConnected) {
    publishOnlineEvent('reset_score', {});
    newGame(false, false);
  } else {
    newGame(false, false);
  }

  showToast('Scores et séries réinitialisés !');
}

// Navigation Écrans (Start & Back)
startBtn.addEventListener('click', () => {
  sound.init();

  if (modeEl.value === 'online' && !isOnlineConnected) {
    openMultiModal(true);
    return;
  }

  sound.playAnnounce();
  roundNumber = 1;
  startingPlayer = 'X';
  score = { X: 0, O: 0 };
  showScreen('game');
  newGame(false, false);
});

backToMenuBtn.addEventListener('click', () => {
  if (modeEl.value === 'online' && isOnlineConnected) {
    const confirmLeave = window.confirm('Tu es en duel en ligne. Quitter la partie et fermer le salon ?');
    if (!confirmLeave) return;
    disconnectOnline(true);
  } else if (!over && cells.some(Boolean)) {
    const confirmLeave = window.confirm('Une partie est en cours. Veux-tu vraiment revenir aux réglages ?');
    if (!confirmLeave) return;
  }
  showScreen('home');
});

homeMultiBtn.addEventListener('click', () => {
  sound.init();
  modeEl.value = 'online';
  tabletopBtn.style.display = 'none';
  openMultiModal(true);
});

// Boutons In-Game
restartBtn.addEventListener('click', () => {
  if (modeEl.value === 'online' && !isOnlineConnected) {
    openMultiModal(true);
    return;
  }
  newGame(true, true);
});

resetScoreBtn.addEventListener('click', resetScore);

tabletopBtn.addEventListener('click', () => {
  isTabletop = !isTabletop;
  stageEl.classList.toggle('tabletop-active', isTabletop);
  tabletopBtn.classList.toggle('primary', isTabletop);
  tabletopBtn.textContent = isTabletop ? '✓ Table ON' : '🔄 Table 180°';
  render();
  say(`Au joueur <span class="accent">${getSymbol(turn)}</span> de jouer.`);
  showToast(isTabletop ? 'Mode Tabletop actif (180°) 📱' : 'Mode normal restauré');
});

modeEl.addEventListener('change', () => {
  if (modeEl.value === 'two') {
    tabletopBtn.style.display = 'inline-flex';
  } else {
    tabletopBtn.style.display = 'none';
    isTabletop = false;
    stageEl.classList.remove('tabletop-active');
  }

  if (modeEl.value === 'online') {
    openMultiModal(true);
  } else {
    if (mqttClient || onlineState !== 'idle') {
      disconnectOnline(true);
    }
  }
});

rulesEl.addEventListener('change', () => {
  updateRuleInfoBox();
  if (onlineRole === 'host' && !isOnlineConnected && mqttClient && mqttClient.connected) {
    publishHostMeta('waiting');
  }
  showToast(`Règle : ${rulesEl.options[rulesEl.selectedIndex].text}`);
});

blitzTimerEl.addEventListener('change', () => {
  if (onlineRole === 'host' && !isOnlineConnected && mqttClient && mqttClient.connected) {
    publishHostMeta('waiting');
  }
  showToast(`Chrono Blitz : ${blitzTimerEl.options[blitzTimerEl.selectedIndex].text}`);
});

skinSelect.addEventListener('change', (e) => {
  currentSkin = e.target.value;
  localStorage.setItem('neon_skin', currentSkin);
  render();
  showToast(`Skin : ${skinSelect.options[skinSelect.selectedIndex].text}`);
});

levelEl.addEventListener('change', () => {
  if (modeEl.value === 'ai') newGame(false, false);
});

themeSelect.addEventListener('change', (e) => {
  const chosen = e.target.value;
  document.documentElement.dataset.theme = chosen;
  localStorage.setItem('neon_theme', chosen);
  showToast(`Thème : ${themeSelect.options[themeSelect.selectedIndex].text}`);
});

// Synchronisation des boutons Audio (Home & Game)
function syncSoundUI(isEnabled) {
  document.querySelectorAll('.sound-icon').forEach((el) => {
    el.textContent = isEnabled ? '🔊' : '🔇';
  });
  document.querySelectorAll('.sound-text').forEach((el) => {
    el.textContent = isEnabled ? 'SFX ON' : 'SFX OFF';
  });
}

function syncBgmUI(isBgmOn) {
  document.querySelectorAll('.bgm-icon').forEach((el) => {
    el.textContent = isBgmOn ? '🎵' : '🔇';
  });
  document.querySelectorAll('.bgm-text').forEach((el) => {
    el.textContent = isBgmOn ? 'Musique ON' : 'Musique OFF';
  });
  [homeBgmToggle, gameBgmToggle].forEach((btn) => {
    if (btn) btn.classList.toggle('active-music', isBgmOn);
  });
}

function handleSoundToggle() {
  sound.init();
  const isEnabled = sound.toggle();
  syncSoundUI(isEnabled);
  showToast(isEnabled ? 'Effets sonores activés ! 🔊' : 'SFX coupés 🔇');
}

function handleBgmToggle() {
  sound.init();
  const isBgmOn = sound.toggleBgm();
  syncBgmUI(isBgmOn);
  showToast(isBgmOn ? 'Musique Synthwave Lo-Fi lancée ! 🎵' : 'Musique en pause 🔇');
}

homeSoundToggle.addEventListener('click', handleSoundToggle);
gameSoundToggle.addEventListener('click', handleSoundToggle);

homeBgmToggle.addEventListener('click', handleBgmToggle);
gameBgmToggle.addEventListener('click', handleBgmToggle);

// Modals Multijoueur
closeMultiModal.addEventListener('click', () => multiModal.classList.remove('open'));
multiModal.addEventListener('click', (e) => {
  if (e.target === multiModal) multiModal.classList.remove('open');
});

async function copyTextSafe(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {}
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (_) {
    return false;
  }
}

refreshRoomBtn.addEventListener('click', () => {
  const nextBroker = activeBrokerKey === 'E' ? 'H' : 'E';
  createOnlineRoom(nextBroker);
});

myRoomCode.addEventListener('click', async () => {
  if (!currentRoomId || onlineState !== 'waiting') return;
  const copied = await copyTextSafe(currentRoomId);
  showToast(copied ? `Code ${currentRoomId} copié ! 📋` : `Code salon : ${currentRoomId}`);
});

copyInviteLinkBtn.addEventListener('click', async () => {
  if (!currentRoomId) return;
  const inviteUrl = getInviteUrl();
  const copied = await copyTextSafe(inviteUrl);
  showToast(copied ? 'Lien copié ! Envoie-le à ton ami 📋' : `Code salon : ${currentRoomId}`);
});

shareInviteBtn.addEventListener('click', async () => {
  if (!currentRoomId) return;
  const inviteUrl = getInviteUrl();
  const shareText = `⚡ Rejoins mon duel NEON MORPION !\nCode du salon : ${currentRoomId}`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Duel NEON MORPION',
        text: shareText,
        url: inviteUrl
      });
      return;
    } catch (_) {}
  }

  const copied = await copyTextSafe(`${shareText}\n${inviteUrl}`);
  showToast(copied ? 'Invitation copiée dans le presse-papier ! 📤' : `Partage ce code : ${currentRoomId}`);
});

joinRoomBtn.addEventListener('click', () => {
  const raw = joinRoomInput.value.trim();
  if (raw) joinOnlineRoom(raw);
  else setJoinHelperState('Entre un code de salon ou colle un lien.', 'error');
});

joinRoomInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    joinRoomBtn.click();
  }
});

// Modal Stats
homeStatsBtn.addEventListener('click', () => {
  updateStatsModal();
  statsModal.classList.add('open');
});

closeStatsModal.addEventListener('click', () => statsModal.classList.remove('open'));
statsModal.addEventListener('click', (e) => {
  if (e.target === statsModal) statsModal.classList.remove('open');
});

downloadCardBtn.addEventListener('click', exportCyberCard);

resetStatsBtn.addEventListener('click', () => {
  userStats = { games: 0, wins: 0, losses: 0, draws: 0 };
  currentStreak = 0;
  maxStreak = 0;
  unlockedAchievements = [];
  localStorage.setItem('neon_stats', JSON.stringify(userStats));
  localStorage.setItem('neon_streak', '0');
  localStorage.setItem('neon_max_streak', '0');
  localStorage.setItem('neon_achievements', '[]');
  updateStatsModal();
  updateStreakDisplay();
  showToast('Profil, statistiques et succès réinitialisés !');
});

// Partage Score
shareBtn.addEventListener('click', shareScore);
modalShareBtn.addEventListener('click', shareScore);

async function shareScore() {
  const rank = getPlayerRank();
  const winrate = userStats.games > 0 ? Math.round((userStats.wins / userStats.games) * 100) : 0;
  const shareText = `🎮 NEON MORPION\nMon Rang : ${rank.badge} ${rank.name}\n🏆 Succès : ${unlockedAchievements.length}/${ACHIEVEMENTS.length} | 🔥 Streak : ${maxStreak} | Winrate : ${winrate}%\nViens tester :`;
  const shareUrl = `${window.location.origin}${window.location.pathname}`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: 'NEON MORPION — Cyberpunk Arcade',
        text: shareText,
        url: shareUrl
      });
      return;
    } catch (_) {}
  }

  try {
    await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
    showToast('Rang copié dans le presse-papier ! 🔥');
  } catch (_) {
    showToast('Partage indisponible sur ce navigateur.');
  }
}

// Caméra AR
cameraBtn.addEventListener('click', async () => {
  if (stream) {
    stream.getTracks().forEach((track) => track.stop());
    stream = null;
    video.srcObject = null;
    document.body.classList.remove('camera-on');
    cameraBtn.textContent = '◎ Caméra AR';
    return;
  }

  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' },
      audio: false
    });
    video.srcObject = stream;
    await video.play();
    document.body.classList.add('camera-on');
    cameraBtn.textContent = '✕ Couper caméra';
  } catch (err) {
    say('Caméra indisponible ou permission refusée.');
  }
});

// ==========================================
// 13. CHARGEMENT INITIAL & PWA
// ==========================================

function detectInviteCodeFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const queryCode = params.get('room');
  if (queryCode) return parseRoomCode(queryCode);

  const hash = window.location.hash;
  if (hash && hash.toLowerCase().includes('room=')) {
    return parseRoomCode(hash);
  }
  return '';
}

function initApp() {
  if ('serviceWorker' in navigator) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    let swReloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (hadController && !swReloading) {
        swReloading = true;
        window.location.reload();
      }
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then((registration) => {
        registration.update().catch(() => {});
      }).catch(() => {});
    });
  }

  const savedTheme = localStorage.getItem('neon_theme') || 'cyber';
  document.documentElement.dataset.theme = savedTheme;
  themeSelect.value = savedTheme;

  currentSkin = localStorage.getItem('neon_skin') || 'classic';
  skinSelect.value = currentSkin;

  rulesEl.value = 'classic';
  updateRuleInfoBox();

  syncSoundUI(!sound.muted);
  syncBgmUI(false);
  updateStreakDisplay();

  // Détection lien d'invitation (?room=CODE ou #room=CODE)
  const inviteCode = detectInviteCodeFromUrl();
  if (inviteCode) {
    showScreen('home');
    modeEl.value = 'online';
    openMultiModal(false);
    joinOnlineRoom(inviteCode);
    return;
  }

  // Restauration de l'écran actif en cas de rechargement (hors mode en ligne)
  const savedScreen = sessionStorage.getItem('neon_active_screen');
  if (savedScreen === 'game' && modeEl.value !== 'online') {
    showScreen('game');
    render();
  } else {
    showScreen('home');
  }
}

// Support changement de hash en direct
window.addEventListener('hashchange', () => {
  const code = detectInviteCodeFromUrl();
  if (code && code !== currentRoomId) {
    modeEl.value = 'online';
    openMultiModal(false);
    joinOnlineRoom(code);
  }
});

initApp();
