import { ROUTE, TRAIN, TUNING } from './tuning.js';
import { formatClock } from './ui.js';
import { CAMPAIGN_LEVELS, CAMPAIGN_STORAGE_KEY } from './campaign.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const ACHIEVEMENTS = {
  first_lap: { name: 'First loop', desc: 'Finish one loop' },
  s_grade: { name: 'Textbook driver', desc: 'Earn an S grade' },
  perfect_stop: { name: 'To the millimetre', desc: 'Stop within 0.5 m' },
  rain_master: { name: 'Steady in the rain', desc: 'Finish Autumn Rain' },
  express: { name: 'Express on time', desc: 'Finish the Express' },
  no_emergency: { name: 'No emergencies', desc: 'Finish a loop without the emergency brake' },
  all_stops: { name: 'Every stop made', desc: 'Stop at every station on the run' },
  night_owl: { name: 'Night driver', desc: 'Finish the Night Run' },
  passenger_star: { name: 'Happy passengers', desc: 'Average happiness of 95% in a run' },
  shunter: { name: 'Shunter', desc: 'Finish one shunting job' },
  weekly_champion: { name: 'Star of the week', desc: 'Finish one weekly challenge' },
  freight_delivery: { name: 'Freight pro', desc: 'Meet one freight contract' },
  master_mechanic: { name: 'Well kept', desc: 'Service the train once' },
  campaign_first: { name: 'First step', desc: 'Finish the first career level' },
  campaign_all: { name: 'Akiyama graduate', desc: 'Finish all 10 career levels' },
  branch_runner: { name: 'Branch driver', desc: 'Finish one Mine Branch run' },
  freight_loader: { name: 'Load and deliver', desc: 'Load and unload once' },
  codex_collector: { name: 'Akiyama collection', desc: 'Complete the collection' },
  medal_collector: { name: 'Medal collector', desc: 'Earn a medal at all six stations' },
  gold_line: { name: 'Golden line', desc: 'Earn gold at all six stations' },
};

const ACHIEVEMENT_CATEGORY = {
  line: ['first_lap', 's_grade', 'perfect_stop', 'rain_master', 'express', 'no_emergency', 'all_stops', 'night_owl', 'passenger_star', 'medal_collector', 'gold_line'],
  freight: ['shunter', 'freight_delivery', 'freight_loader', 'branch_runner'],
  career: ['weekly_champion', 'master_mechanic', 'campaign_first', 'campaign_all'],
  codex: ['codex_collector'],
};

const CODEX_ENTRIES = [
  { id: 'vehicle-transperth', tag: 'VEHICLE', title: 'Transperth A-series', desc: 'The line\'s four-car commuter train.' },
  { id: 'vehicle-branch', tag: 'VEHICLE', title: 'Mine Branch freight train', desc: 'Two cars between Matsutani and the mine.', hint: 'Take the junction at Matsutani.' },
  { id: 'line-main', tag: 'LINE', title: 'Akiyama Loop', desc: 'Six stations around the lake, from 16:20 at dusk.' },
  { id: 'line-branch', tag: 'LINE', title: 'Mine Branch', desc: 'Matsutani to Mine End, single track, 430 m.', hint: 'Take the junction at Matsutani.' },
  { id: 'cargo-container', tag: 'CARGO', title: 'Containers', desc: 'Standard boxes. 8 s to load, 6 s to unload.', hint: 'Load containers once.' },
  { id: 'cargo-coil', tag: 'CARGO', title: 'Steel coils', desc: 'Heavy. 10 s to load, 8 s to unload, and easily damaged by bumps.', hint: 'Load steel coils once.' },
  { id: 'cargo-precision', tag: 'CARGO', title: 'Precision gear', desc: 'Light. 12 s to load, 10 s to unload. No bumps at all.', hint: 'Load precision gear once.' },
];

const CODEX_REWARDS = [
  { count: 3, credits: 80, label: 'First look' },
  { count: 6, credits: 160, label: 'Regular' },
  { count: 9, credits: 260, label: 'Freight files' },
  { count: 13, credits: 500, label: 'The whole book' },
];

const TUTORIAL_STEPS = [
  { title: 'Hold W to set off', text: 'Hold W for power and let go at about 5 km/h. S takes power off.' },
  { title: 'Read signals, brake early', text: 'Signals and limits are at the top right. Near a station, brake with A and release with D. Aim to stop within 0.5 m.' },
  { title: 'Open the doors', text: 'Once stopped, open the doors with T and watch the boarding time.' },
  { title: 'Close up and go', text: 'When boarding is done, close the doors with T, then add power with W. Press ? for tips.' },
];

const BRANCH_CARGO = [
  { name: 'Ore', bonus: 180, unloadSec: 5, codex: 'cargo-coil' },
  { name: 'Mining gear', bonus: 220, unloadSec: 6, codex: 'cargo-precision' },
];

const WEEKLY_GOALS = [
  { id: 'services', label: 'Finish 10 runs', target: 10, reward: 400 },
  { id: 'cleanStops', label: 'Make 20 clean stops', target: 20, reward: 500 },
  { id: 'credits', label: 'Earn ¥3000', target: 3000, reward: 600 },
];

const DAILY_GOALS = [
  { id: 'services', label: 'Finish 2 runs', target: 2, reward: 120 },
  { id: 'cleanStops', label: 'Make 5 clean stops', target: 5, reward: 150 },
  { id: 'credits', label: 'Earn ¥600', target: 600, reward: 200 },
];

const GOAL_HISTORY_LIMIT = 60;

const MEDAL_THRESHOLDS = [{ key: 'gold', max: 0.45 }, { key: 'silver', max: 0.9 }, { key: 'bronze', max: 1.5 }];

const MEDAL_REWARDS = [
  { id: 'medal-3', label: 'Collect 3 medals', credits: 150, metric: 'recorded', target: 3 },
  { id: 'medal-6', label: 'A medal at all six', credits: 300, metric: 'recorded', target: 6 },
  { id: 'gold-6', label: 'Gold at all six', credits: 500, metric: 'gold', target: 6 },
];

const STREAK_REWARDS = [
  { days: 3, credits: 100 },
  { days: 7, credits: 250 },
  { days: 14, credits: 400 },
  { days: 30, credits: 800 },
];

const STATION_BASE_DEMAND = { qingchuan: 95, chaba: 35, yunling: 80, hupan: 55, xiqiao: 25, songgu: 68 };
const TRAIN_CAPACITY = 520;
const CAREER_RANKS = [
  { xp: 0, title: 'Trainee' },
  { xp: 400, title: 'Second driver' },
  { xp: 1000, title: 'Driver' },
  { xp: 2000, title: 'Senior driver' },
  { xp: 3500, title: 'Instructor' },
];
const CAREER_SHIFT_SCENARIOS = ['loop', 'rain', 'express'];
const CAREER_PAY = { loop: 220, rain: 280, night: 320, express: 320, fog: 300 };
const CAREER_CONTRACTS = {
  loop: { label: '8 or fewer left behind', bonus: 120, penalty: 60, check: (r) => r.leftBehindTotal <= 8 },
  rain: { label: 'No emergencies', bonus: 120, penalty: 60, check: (r) => r.emergencies === 0 },
  express: { label: 'Punctuality 70 or more', bonus: 140, penalty: 70, check: (r) => r.puncAvg >= 70 },
  night: { label: 'Happiness 90% or more', bonus: 140, penalty: 70, check: (r) => r.passengerAvg >= 90 },
  fog: { label: 'No speeding', bonus: 130, penalty: 65, check: (r) => r.overspeedEvents === 0 },
};
const CAREER_BADGES = {
  storm_runner: { name: 'Storm pioneer', desc: 'Finish a gold storm special' },
  night_rescue: { name: 'Fog rescuer', desc: 'Finish a night fog rescue special' },
};
const LEADERBOARD_LABELS = {
  loop: 'Dusk Loop',
  express: 'Express',
  rain: 'Autumn Rain',
  night: 'Night Run',
  fog: 'Fog Loop',
  shunt: 'Yard Shunting',
  daily: 'Daily challenge',
  weekly: 'Weekly challenge',
  'special-storm': 'Gold special · Storm',
  'special-night-fog': 'Gold special · Fog rescue',
};
const CAREER_UPGRADES = {
  eco: { name: 'Energy pack', cost: 400, desc: '30% lower energy cost on every run' },
  brakes: { name: 'Stronger brake pads', cost: 650, desc: 'Brakes build 18% faster and pull 6% harder' },
  traction: { name: 'Better traction', cost: 800, desc: '6% more pull, easier starts uphill' },
  suspension: { name: 'Comfort suspension', cost: 700, desc: '35% less penalty for rough driving' },
};
const SHUNT_CARGO_TYPES = [
  { name: 'Containers', massKg: 35000, damageLimit: 10, bonus: 120, penalty: 40, loadSec: 8, unloadSec: 6, impactLimit: 0.7 },
  { name: 'Steel coils', massKg: 45000, damageLimit: 6, bonus: 160, penalty: 50, loadSec: 10, unloadSec: 8, impactLimit: 0.45 },
  { name: 'Precision gear', massKg: 20000, damageLimit: 4, bonus: 100, penalty: 35, loadSec: 12, unloadSec: 10, impactLimit: 0.3 },
];

const INCIDENT_DEFS = {
  signal: {
    title: 'Signal fault · red',
    body: 'The signal ahead has gone dark. Control asks what you want to do.',
    options: [
      { label: 'Wait for the repair', detail: 'About 35 s late · no fine', delay: 35, penalty: 0, satisfaction: 0, result: 'Control confirms the fault and lets you go after 35 seconds.' },
      { label: 'Ask to pass it slowly', detail: '40 km/h for 70 s · 5 s late · 12 point fine', delay: 5, penalty: 12, satisfaction: -4, limitKmh: 40, limitSec: 70, danger: true, result: 'You pass the dead signal at 40 km/h. Control notes the risk.' },
    ],
  },
  traction: {
    title: 'Power unit overheating',
    body: 'The traction system keeps getting hotter. Full power may shut it down.',
    options: [
      { label: 'Run on low power', detail: 'Less power for 45 s · 8 point fine', delay: 0, penalty: 8, satisfaction: 0, derateSec: 45, result: 'Low power for 45 seconds cools the unit down.' },
      { label: 'Stop and cool for 25 s', detail: 'About 25 s late · no fine · happiness +1', delay: 25, penalty: 0, satisfaction: 1, result: 'The train stops to cool, then carries on.' },
    ],
  },
  passenger: {
    title: 'Unwell passenger',
    body: 'A passenger has been taken ill. The guard asks you to decide.',
    options: [
      { label: 'Stop at the nearest station', detail: 'About 30 s late · happiness -2', delay: 30, penalty: 0, satisfaction: -2, result: 'The train stops at the nearest station and the passenger gets help.' },
      { label: 'Ask for a doctor and carry on', detail: 'No delay · happiness -10 · 5 point fine', delay: 0, penalty: 5, satisfaction: -10, danger: true, result: 'The guard calls for a doctor on board as you carry on.' },
    ],
  },
  crossing: {
    title: 'Blocked crossing',
    body: 'A car is stuck on the crossing ahead and the barriers are down.',
    options: [
      { label: 'Emergency stop', detail: 'Emergency brake · no fine · happiness -2', delay: 20, penalty: 0, satisfaction: -2, emergency: true, result: 'You stop before the crossing and go once it is clear.' },
      { label: 'Sound the horn and creep past', detail: 'No delay · 15 point fine · happiness -8', delay: 0, penalty: 15, satisfaction: -8, danger: true, result: 'You creep over the crossing with the horn on. Control notes the risk.' },
    ],
  },
  catenary: {
    title: 'Overhead power lost',
    body: 'The wire ahead has no power. Control asks what you want to do.',
    options: [
      { label: 'Coast through and restart', detail: 'No power for 25 s · happiness -2', delay: 0, penalty: 0, satisfaction: -2, tractionCutSec: 25, result: 'The pantograph is back up after about 25 seconds.' },
      { label: 'Wait for backup power', detail: 'About 70 s late · happiness +1', delay: 70, penalty: 0, satisfaction: 1, result: 'Backup power is on, about 70 seconds late.' },
    ],
  },
  door: {
    title: 'Door fault · will not close',
    body: 'A door on car 2 has jammed and will not lock.',
    options: [
      { label: 'Reset it and close again', detail: 'About 15 s late · no fine', delay: 15, penalty: 0, satisfaction: 0, result: 'The guard resets the door and you set off.' },
      { label: 'Lock that door and carry on', detail: 'Room for 40 fewer · 8 point fine · happiness -6', delay: 0, penalty: 8, satisfaction: -6, capacityPenalty: 40, danger: true, result: 'The door on car 2 is locked off and you carry on with less room.' },
    ],
  },
  slip: {
    title: 'Wheels slipping',
    body: 'The wheels spin on the wet rails and the train loses pull.',
    options: [
      { label: 'Sand the rails, less power', detail: 'Less power for 8 s · 6 km/h lost · happiness -1', delay: 0, penalty: 0, satisfaction: -1, speedLossKmh: 6, tractionCutSec: 8, result: 'Sand brings the grip back.' },
      { label: 'Keep the power on', detail: '15 km/h lost · 5 point fine · happiness -3', delay: 0, penalty: 5, satisfaction: -3, speedLossKmh: 15, danger: true, result: 'The wheels keep spinning, the train slows and maintenance takes note.' },
    ],
  },
  connection: {
    title: 'Connecting passengers',
    body: 'Eight passengers are running to change trains. Can you wait a moment?',
    options: [
      { label: 'Wait 18 seconds', detail: 'About 18 s late · happiness +4 · no fine', delay: 18, penalty: 0, satisfaction: 4, result: 'All eight make it, and thank you from the carriage.' },
      { label: 'Leave on time', detail: 'No delay · happiness −6 · 3 point fine', delay: 0, penalty: 3, satisfaction: -6, danger: true, result: 'You leave on time and they take the next train.' },
    ],
  },
  wheelchair: {
    title: 'Wheelchair passenger',
    body: 'A passenger with a wheelchair needs time for the ramp.',
    options: [
      { label: 'Put down the ramp', detail: 'About 15 s late · happiness +3 · no fine', delay: 15, penalty: 0, satisfaction: 3, result: 'The staff put the ramp down and the passenger is safely aboard.' },
      { label: 'Close at the usual time', detail: 'No delay · happiness −5 · 2 point fine', delay: 0, penalty: 2, satisfaction: -5, danger: true, result: 'The doors close as usual and the passenger takes the next train.' },
    ],
  },
  railfan: {
    title: 'Train photographers',
    body: 'Two people are photographing trains and hope you will slow down a little.',
    options: [
      { label: 'Slow down for the photo', detail: 'About 8 s late · happiness +2 · no fine', delay: 8, penalty: 0, satisfaction: 2, result: 'You roll gently past to the sound of shutters.' },
      { label: 'Pass at normal speed', detail: 'No delay · happiness −1 · no fine', delay: 0, penalty: 0, satisfaction: -1, result: 'You pass as normal and they put their cameras away.' },
    ],
  },
};

const SCENARIOS = {
  loop: {
    id: 'loop', name: 'Dusk Loop', stops: [1, 2, 3, 4, 5, 0], speedFactor: 1, rain: false, night: false,
    clockBase: 16 * 3600 + 20 * 60, timeLabel: '16:20', demandFactor: 1,
    intro: 'Six-station loop · to the timetable',
    departStart: 'pa_depart_0',
    departFiles: { 0: 'pa_depart_0', 1: 'pa_depart_1', 2: 'pa_depart_2', 3: 'pa_depart_3', 4: 'pa_depart_4', 5: 'pa_depart_5' },
  },
  express: {
    id: 'express', name: 'Express', stops: [5, 0], speedFactor: 1.15, rain: false, night: false,
    clockBase: 16 * 3600 + 20 * 60, timeLabel: '16:20', demandFactor: 1.2,
    intro: 'Aokawa, Matsutani and back · two stops · tight times',
    departStart: 'pa_express_out',
    departFiles: { 5: 'pa_express_return' },
  },
  rain: {
    id: 'rain', name: 'Autumn Rain', stops: [1, 2, 3, 4, 5, 0], speedFactor: 1, rain: true, night: false,
    clockBase: 16 * 3600 + 20 * 60, timeLabel: '16:20', demandFactor: 0.9,
    intro: 'Six stations · steady rain · longer braking',
    departStart: 'pa_depart_0',
    departFiles: { 0: 'pa_depart_0', 1: 'pa_depart_1', 2: 'pa_depart_2', 3: 'pa_depart_3', 4: 'pa_depart_4', 5: 'pa_depart_5' },
  },
  fog: {
    id: 'fog', name: 'Fog Loop', stops: [1, 2, 3, 4, 5, 0], speedFactor: 0.9, rain: false, night: false, fog: true,
    clockBase: 16 * 3600 + 20 * 60, timeLabel: '16:20', demandFactor: 0.85,
    intro: 'Fog Loop · poor visibility · six stops',
    departStart: 'pa_depart_0',
    departFiles: { 0: 'pa_depart_0', 1: 'pa_depart_1', 2: 'pa_depart_2', 3: 'pa_depart_3', 4: 'pa_depart_4', 5: 'pa_depart_5' },
  },
  night: {
    id: 'night', name: 'Night Run', stops: [1, 2, 3, 4, 5, 0], speedFactor: 0.94, rain: false, night: true,
    clockBase: 21 * 3600 + 40 * 60, timeLabel: '21:40', demandFactor: 0.45,
    intro: 'Night run · low visibility · six stops',
    departStart: 'pa_depart_0',
    departFiles: { 0: 'pa_depart_0', 1: 'pa_depart_1', 2: 'pa_depart_2', 3: 'pa_depart_3', 4: 'pa_depart_4', 5: 'pa_depart_5' },
  },
  branch: {
    id: 'branch', type: 'branch', name: 'Mine Branch', stops: [], speedFactor: 1, rain: false, night: false,
    clockBase: 16 * 3600 + 20 * 60, timeLabel: '16:20', demandFactor: 0,
    intro: 'Mine Branch · single track · mind the buffer stop',
    departStart: null,
    departFiles: {},
  },
  shunt: {
    id: 'shunt', type: 'shunt', name: 'Yard Shunting', stops: [5], speedFactor: 1, rain: false, night: false,
    clockBase: 16 * 3600 + 20 * 60, timeLabel: '16:20', demandFactor: 0,
    intro: 'Shunting · couple → pull out → push in → brake test',
    departStart: null,
    departFiles: {},
  },
};

function scoreFromTable(value, table, key) {
  for (const row of table) {
    if (value <= row[key]) return row.score;
  }
  return 0;
}

function labelFromTable(value, table, key, labelKey = 'label') {
  for (const row of table) {
    if (value <= row[key]) return row[labelKey];
  }
  return '';
}

export class Game {
  constructor({ route, train, audio, ui, world }) {
    this.route = route;
    this.train = train;
    this.audio = audio;
    this.ui = ui;
    this.world = world;

    this.mode = 'menu';
    this.prevMode = 'running';
    this.clockBase = 16 * 3600 + 20 * 60;
    this.clockElapsed = 0;
    this.initialDoors = true;
    this.doorsMinDwell = 0;
    this.dwellTime = 0;
    this.doorReleaseAt = null;
    this.lastDoorUi = 0;
    this.hudTimer = 0;
    this.lastAlertTime = 0;

    this.onboardPassengers = 0;
    this.train?.setPassengerLoad?.(0);
    this.comfortPenaltySum = 0;
    this.leftBehindTotal = 0;
    this.passengersServed = 0;
    this.scheduleArrivals = [];
    this.volumeLevels = { master: 0.7, music: 0.55, voice: 0.9 };
    try {
      const saved = JSON.parse(localStorage.getItem('akiyama-volumes') || 'null');
      if (saved && typeof saved === 'object') {
        for (const key of ['master', 'music', 'voice']) {
          if (Number.isFinite(saved[key])) this.volumeLevels[key] = Math.max(0, Math.min(1, saved[key]));
        }
      }
    } catch { /* keep defaults */ }
    this.approachAnnounced = false;
    this.stopCueStage = 0;
    this.announceTimer = null;
    let scenarioId = 'loop';
    try { scenarioId = localStorage.getItem('akiyama-scenario') || 'loop'; } catch { /* ignore */ }
    this.scenario = SCENARIOS[scenarioId] ?? SCENARIOS.loop;
    this.scenarioId = this.scenario.id;
    this.stopSequence = this.scenario.stops;
    this.stopCursor = 0;
    this.targetAverageKmh = ROUTE.targetAverageKmh * this.scenario.speedFactor;
    this.rainMode = !!this.scenario.rain;
    this.fogMode = !!this.scenario.fog;
    this.clockBase = this.scenario.clockBase ?? 16 * 3600 + 20 * 60;
    this.achievements = this.loadAchievements();
    this.career = this.loadCareer();
    this.stationMedals = this.loadStationMedals();
    this.medalRewards = this.loadMedalRewards();
    this.daily = this.loadDailyGoals();
    this.dailyStreak = this.loadDailyStreak();
    this.weekly = this.loadWeeklyGoals();
    this.codex = this.loadCodex();
    this.codexRewards = this.loadCodexRewards();
    this.unlockCodex('vehicle-transperth', true);
    this.unlockCodex('line-main', true);
    this.unlockCodex('station-qingchuan', true);
    this.audio.setMusicTrack?.('menu');
    this.train.setUpgrades?.(this.career.upgrades);
    this.resetLapState();
    this.bindUi();
    this.applyVolumes();
    this.world.setWeather(this.rainMode);
    this.world.setNightMode?.(!!this.scenario.night);
    this.world.setFogMode?.(!!this.scenario.fog);
    this.world.setClock?.(this.clockBase / 3600);
    this.train.setRainMode(this.rainMode);
    this.train.setNightMode?.(!!this.scenario.night);
    this.train.setFogMode?.(!!this.scenario.fog);
    this.ui.setWeatherLabel(this.rainMode ? 'rain' : this.fogMode ? 'fog' : false);
    this.ui.setScenario(this.scenarioId);
    this.ui.setAchievementCount?.(this.achievements.size, Object.keys(ACHIEVEMENTS).length);
    this.ui.setStationMedals?.(this.stationMedals);
    this.ui.setCareerButton?.(this.careerUiData());
    this.train.setRouteInfo(this.routeInfo());
  }

  resetLapState() {
    this.mode = 'menu';
    this.clockElapsed = 0;
    this.stopSequence = this.scenario?.stops ?? [1, 2, 3, 0];
    this.stopCursor = 0;
    this.targetAverageKmh = ROUTE.targetAverageKmh * (this.scenario?.speedFactor ?? 1);
    this.targetIndex = this.stopSequence[0];
    this.targetStation = this.route.stations[this.targetIndex];
    this.targetArrival = null;
    this.arrivalDelta = null;
    this.stationResults = [];
    this.combo = 0;
    this.bestCombo = 0;
    this.comboOverspeed = 0;
    this.comboEmergency = 0;
    this.incidentHistory = [];
    this.apologyBonus = 0;
    this.apologyCooldownUntil = 0;
    this.totalScore = 0;
    this.overspeedActive = false;
    this.overspeedEpisode = false;
    this.overspeedEvents = 0;
    this.overspeedTime = 0;
    this.emergencyCount = 0;
    this.maxBrakeDecel = 0;
    this.initialDoors = true;
    this.doorsMinDwell = 0;
    this.dwellTime = 0;
    this.doorReleaseAt = null;
    this.arrivedThisStop = null;
    this.doorsOpen = true;
    this.onboardPassengers = 0;
    this.train?.setPassengerLoad?.(0);
    this.comfortPenaltySum = 0;
    this.leftBehindTotal = 0;
    this.passengersServed = 0;
    this.passengerHistory = [];
    this.scheduleArrivals = [];
    this.approachAnnounced = false;
    this.stopCueStage = 0;
    this.assistOverride = '';
    this.lastGuide = null;
    this.lastSignalMap = new Map();
    this.lastInterlockAt = 0;
    this.atpTimer = 0;
    this.atpBraking = false;
    this.derateUntil = 0;
    this.tractionCutUntil = 0;
    this.doorCapacityPenalty = 0;
    this.doorObstructionCooldown = 0;
    this.doorObstructions = 0;
    this.platformAssistExtra = 0;
    this.redLightEvents = 0;
    this.redLightPassed = new Set();
    this.incidentSpeedLimit = 0;
    this.incidentLimitUntil = 0;
    this.train.setRouteInfo(this.routeInfo());
  }

  bindUi() {
    this.ui.bind({
      onStart: () => this.startFromMenu(),
      onCampaign: () => this.openCampaign(),
      onCampaignLevel: (index) => this.selectCampaignLevel(index),
      onCampaignNext: () => this.nextCampaignLevel(),
      onRestart: () => this.restart(),
      onResume: () => this.resume(),
      onMenu: () => this.toMenu(),
      onToggleSound: () => this.toggleSound(),
      onCycleQuality: () => this.cycleQuality(),
      onToggleWeather: () => this.toggleWeather(),
      onDoor: () => this.toggleDoors(),
      onHorn: (on) => this.setHorn(on),
      onVolumeChange: (key, value) => this.setVolume(key, value),
      onScenario: (id) => this.selectScenario(id),
      onCodex: () => this.openCodex(),
      onIncidentChoice: (index) => this.resolveIncident(index),
      onShuntAction: () => this.shuntAction(),
      onShuntLoad: () => this.loadFreight(),
      onShuntUnload: () => this.unloadFreight(),
      onJunction: () => this.tryBranchJunction(),
      onTutorialNext: () => this.nextTutorial(),
      onTutorialGuide: () => this.showTutorialGuide(),
      onDailyGoals: () => this.openDailyGoals(),
      onWeeklyGoals: () => this.openWeeklyGoals(),
      onGoalsPeriod: (period) => {
        if (period === 'weekly') return this.openWeeklyGoals();
        if (period === 'history') return this.openGoalHistory();
        return this.openDailyGoals();
      },
      onMedals: () => this.openMedals(),
      onMedalClaim: (id) => this.claimMedalReward(id),
      onDailyClaim: (id, period) => period === 'weekly' ? this.claimWeeklyGoal(id) : this.claimDailyGoal(id),
      onTutorialSkip: () => this.finishTutorial(),
      onCustomStart: (settings) => this.selectCustom(settings),
      onCustom: () => this.openCustom(),
      onCustomSavePreset: (name, settings) => this.saveCustomPreset(name, settings),
      onCustomDeletePreset: (name) => this.deleteCustomPreset(name),
      onDaily: () => this.selectDaily(),
      onWeekly: () => this.selectWeekly(),
      onAIDispatch: (action) => this.setAIDispatch(action),
      onPlatform: (platform) => this.setPlatform(platform),
      onStationSelect: (index) => this.inspectStation(index),
      onCabSwitch: (action) => this.handleCabSwitch(action),
      onNotchChange: (kind, value) => this.setNotchDirect(kind, value),
      onDispatchClose: () => this.closeDispatchConsole(),
      onGarage: () => this.openGarage(),
      onRepairTrain: () => this.repairTrain(),
      onLeaderboard: () => this.openLeaderboard(),
      onSpecial: () => this.startSpecialService(),
      onAchievements: () => this.openAchievements(),
      onBuyUpgrade: (id) => this.purchaseUpgrade(id),
      onContinue: () => this.restoreGame(),
      onTouchAction: (action) => this.handleTouchAction(action),
      onHelpClosed: () => {
        if (this.mode === 'paused') this.ui.showPause();
      },
    });
    this.ui.setCampaignProgress?.(this.campaignUiData());
  }

  musicTrackForScenario() {
    if (this.scenario?.type === 'shunt') return 'shunt';
    if (this.scenario?.night) return 'night';
    if (this.scenario?.rain) return 'rain';
    if (this.scenario?.fog) return 'fog';
    return 'day';
  }

  startGame({ keepCareerShift = false, campaign = null } = {}) {
    this.branchMode = this.scenario?.type === 'branch';
    this.ui.setLineMap?.(this.branchMode ? 'branch' : 'main', this.world.branch);
    this.train.route = this.branchMode ? this.world.branch.asRoute() : this.route;
    if (this.world.branch?.branchTrain) this.world.branch.branchTrain.visible = !this.branchMode;
    if (!keepCareerShift) this.clearCareerShift();
    this.campaignLevel = campaign?.level ?? null;
    this.campaignIndex = campaign?.index ?? -1;
    this.lastCampaignResult = null;
    this.clearSave();
    this.carryLeftBehind = 0;
    this.serviceContract = null;
    this.specialService = false;
    this.specialWeather = false;
    this.specialNight = false;
    this.specialFog = false;
    this.specialDemandFactor = 1;
    this.specialTier = null;
    this.ui.hideIncident?.();
    this.ui.hideCustom?.();
    this.ui.hideCareerBriefing?.();
    this.ui.hideDispatchConsole?.();
    this.ui.setContinueAvailable?.(false);
    this.ui.hideHelp?.();
    this.ui.hideResults?.();
    this.ui.hidePause?.();
    this.ui.hideIncident?.();
    this.ui.hideMenu();
    this.ui.showHud();
    this.ui.clearToasts();
    this.ui.showDepartHint(false);
    this.rainMode = !!this.scenario.rain;
    this.fogMode = !!this.scenario.fog;
    this.clockBase = this.scenario.clockBase ?? 16 * 3600 + 20 * 60;
    this.ui.setScenario(this.scenarioId);
    this.ui.setWeatherLabel(this.rainMode ? 'rain' : this.fogMode ? 'fog' : false);
    this.ui.setBestScore(this.bestScore());
    this.audio.setMusicTrack?.(this.musicTrackForScenario());
    this.audio.start();
    this.applyVolumes();
    this.audio.setRain(this.rainMode ? 1 : 0);
    this.world.setWeather(this.rainMode);
    this.world.setNightMode?.(!!this.scenario.night);
    this.world.setFogMode?.(!!this.scenario.fog);
    this.world.setClock?.(this.clockBase / 3600);
    this.train.setRainMode(this.rainMode);
    this.train.setNightMode?.(!!this.scenario.night);
    this.train.setFogMode?.(!!this.scenario.fog);

    this.resetLapState();
    const startStation = this.route.stations[this.scenario.startIndex ?? 0] ?? this.route.stations[0];
    this.train.reset({ s: this.branchMode ? 12 : startStation.stopS, doorsOpen: false, speed: 0 });
    this.mode = 'running';
    if (this.branchMode) {
      this.startBranchMode();
      return;
    }
    if (this.scenario.type === 'shunt') {
      this.startShuntMode();
      return;
    }
    this.targetIndex = this.stopSequence[0];
    this.targetStation = this.route.stations[this.targetIndex];
    this.scheduleArrivals = this.buildSchedule();
    this.scheduleBase = null;
    this.targetArrival = null;
    this.incidentUsed = false;
    this.incidentPenalty = 0;
    this.incidentSatisfactionPenalty = 0;
    this.derateUntil = 0;
    this.tractionCutUntil = 0;
    this.doorCapacityPenalty = 0;
    this.doorObstructionCooldown = 0;
    this.doorObstructions = 0;
    this.platformAssistExtra = 0;
    this.redLightEvents = 0;
    this.redLightPassed = new Set();
    this.incidentSpeedLimit = 0;
    this.incidentLimitUntil = 0;
    this.nextIncidentAt = this.scenario.faultMode === 'off'
      ? Infinity
      : this.scenario.faultMode === 'high'
        ? 12 + Math.random() * 18
        : 35 + Math.random() * 55;
    this.initialDoors = false;
    this.doorsMinDwell = 6;
    this.dwellTime = 0;
    this.arrivedThisStop = null;
    // 固定班次时刻表：停站延误会影响后续区间准点
    this.ui.hideDoors();
    this.ui.toast(`${this.scenario.name} · ${this.scenario.intro}`, 'info', 4400);
    const startName = this.route.stations[this.scenario.startIndex ?? 0]?.name ?? 'Aokawa';
    this.ui.toast(`${startName} · add power gently to depart`, 'info', 4200);
    try {
      if (!localStorage.getItem('akiyama-coach-v1')) {
        localStorage.setItem('akiyama-coach-v1', '1');
        this.ui.toast('W power / A brake / T doors · ? or Tip for help', 'good', 5600);
      }
    } catch { /* ignore */ }
    this.ui.showDepartHint(false);
    this.updateHud(this.signalStates());
    this.approachAnnounced = false;
    this.stopCueStage = 0;
    const lead = this.scenarioId === 'express' ? `${startName}. Doors closed. The express is about to depart.` : `${startName}. Doors closed. The train is about to depart.`;
    this.scheduleAnnouncement(`${lead} The next station is ${this.targetStation.name}.`, 700, this.scenario.custom ? null : this.scenario.departStart);
    this.maybeStartTutorial();
    this.startNetworkService();
  }

  startNetworkService() {
    this.networkEventUsed = false;
    this.networkWarningShown = false;
    this.networkCollision = false;
    this.platformAssignment = this.scenarioId === 'express' ? '2' : '1';
    const startS = this.train.state.s;
    this.aiTrain = {
      s: this.route.wrapS(startS + 640),
      speed: 12,
      baseSpeed: 12,
      dwell: 0,
      nextStopIndex: null,
      active: true,
    };
    this.world.setAITrain?.(true, this.aiTrain.s);
    this.updateHud(this.signalStates());
  }

  updateNetwork(dt) {
    const ai = this.aiTrain;
    if (!ai || !ai.active) return;
    if (ai.dwell > 0) {
      ai.dwell = Math.max(0, ai.dwell - dt);
      if (ai.dwell === 0) {
        ai.s = this.route.wrapS(ai.s + 6);
        ai.speed = ai.baseSpeed;
      }
    } else {
      ai.s = this.route.wrapS(ai.s + ai.speed * dt);
      const ahead = this.route.stationAhead(ai.s, false);
      if (ahead && ahead.distance < 2.5) {
        ai.speed = 0;
        ai.dwell = 14;
        ai.nextStopIndex = ahead.station.index;
      }
    }
    this.world.setAITrain?.(true, ai.s);
    if (this.mode !== 'running') return;
    const distance = this.route.ahead(this.train.state.s, ai.s);
    if (distance > 0 && distance < 90 && this.train.state.v > 1.5 && !this.networkWarningShown) {
      this.networkWarningShown = true;
      this.ui.toast(`Train only ${Math.round(distance)} m ahead · keep your distance`, 'warn', 3600);
    }
    if (distance > 0 && distance < 24 && this.train.state.v > 2 && !this.networkCollision) {
      this.networkCollision = true;
      this.incidentPenalty = (this.incidentPenalty ?? 0) + 25;
      if (!this.train.state.emergency) this.train.toggleEmergency();
      this.emergencyCount += 1;
      this.audio?.emergencyHiss?.();
      this.ui.toast('Too close to the train ahead · emergency brake applied', 'bad', 4600);
    }
    if (this.networkEventUsed) return;
    if (distance > 0 && distance < 520 && this.train.state.v > 4) {
      this.triggerNetworkDispatch(distance);
    }
  }

  triggerNetworkDispatch(distance = 480) {
    if (!this.aiTrain || this.networkEventUsed) return false;
    this.networkEventUsed = true;
    this.incidentUsed = true;
    const def = {
      key: 'network',
      network: true,
      prevMode: this.mode,
      title: 'Track ahead is busy · Control',
      body: `A train is on the track ${Math.round(distance)} m ahead. Follow at a distance, ask it to wait in the siding, or slow down.`,
      options: [
        { label: 'Follow at a distance', detail: 'Limited speed · no fine · no stop', delay: 0, penalty: 0, satisfaction: 0, aiAction: 'hold', result: 'Follow at a distance. The train ahead keeps moving.' },
        { label: 'Ask it to wait', detail: 'Control moves it aside · no delay', delay: 0, penalty: 0, satisfaction: 0, aiAction: 'pass', result: 'The train ahead takes the siding. You may pass.' },
        { label: 'Slow down and wait', detail: 'About 25 s late · happiness -2', delay: 25, penalty: 0, satisfaction: -2, aiAction: 'pass', result: 'You slow down and carry on once the track is clear.' },
      ],
    };
    this.incident = def;
    this.mode = 'incident';
    this.audio?.stopAnnouncement?.();
    this.audio?.alertBeep?.();
    this.ui.showIncident({ title: def.title, body: def.body, options: def.options });
    return true;
  }


  buildCustomScenario(settings = {}) {
    const base = settings.base === 'express' ? SCENARIOS.express : SCENARIOS.loop;
    const rain = settings.weather === 'rain';
    const fog = settings.weather === 'fog';
    const night = settings.time === 'night';
    const tight = settings.difficulty === 'tight';
    const startIndex = Math.max(0, Math.min(5, Number.parseInt(settings.start ?? 0, 10) || 0));
    const stopCount = base.id === 'express' ? 2 : Math.max(2, Math.min(6, Number.parseInt(settings.stops ?? '6', 10) || 6));
    const stops = base.id === 'express'
      ? (startIndex === 0 ? [...base.stops] : [(startIndex + 3) % 6, startIndex])
      : [1, 2, 3, 4, 5, 6].slice(0, stopCount).map((offset) => (startIndex + offset) % 6);
    return {
      ...base,
      id: 'custom',
      custom: true,
      startIndex,
      name: 'Custom run',
      stops,
      rain,
      fog,
      night,
      speedFactor: (base.speedFactor ?? 1) * (tight ? 1.12 : 1),
      clockBase: night ? 21 * 3600 + 40 * 60 : 16 * 3600 + 20 * 60,
      timeLabel: night ? '21:40' : '16:20',
      demandFactor: base.demandFactor ?? 1,
      faultMode: settings.faults ?? 'normal',
      stopCount,
      intro: `${base.id === 'express' ? 'Express' : 'Six stops'} · ${rain ? 'Rain' : 'Clear'} · ${night ? 'Night' : 'Dusk'}${tight ? ' · tight times' : ''}`,
      departStart: null,
      departFiles: {},
    };
  }

  openCustom() {
    this.ui.showCustom?.(this.customPresets());
    return true;
  }

  customPresets() {
    try {
      const raw = JSON.parse(localStorage.getItem('akiyama-custom-presets') || '[]');
      return Array.isArray(raw) ? raw.filter((item) => item && typeof item.name === 'string' && item.settings) : [];
    } catch {
      return [];
    }
  }

  saveCustomPreset(name, settings = {}) {
    const list = this.customPresets();
    const label = (name || '').trim().slice(0, 24) || `Preset ${list.length + 1}`;
    const normalized = {
      base: settings.base ?? 'loop',
      weather: settings.weather ?? 'clear',
      time: settings.time ?? 'dusk',
      difficulty: settings.difficulty ?? 'standard',
      faults: settings.faults ?? 'normal',
      stops: String(settings.stops ?? '6'),
      start: String(settings.start ?? '0'),
    };
    const existing = list.findIndex((item) => item.name === label);
    const entry = { name: label, settings: normalized, at: Date.now() };
    if (existing >= 0) list[existing] = entry;
    else list.unshift(entry);
    const next = list.slice(0, 8);
    try { localStorage.setItem('akiyama-custom-presets', JSON.stringify(next)); } catch { /* ignore */ }
    this.ui.updateCustomPresets?.(next);
    this.ui.toast?.(`Preset saved · ${label}`, 'good', 2600);
    return next;
  }

  deleteCustomPreset(name) {
    const next = this.customPresets().filter((item) => item.name !== name);
    try { localStorage.setItem('akiyama-custom-presets', JSON.stringify(next)); } catch { /* ignore */ }
    this.ui.updateCustomPresets?.(next);
    this.ui.toast?.(`Preset deleted · ${name}`, 'info', 2400);
    return next;
  }

  startFromMenu() {
    let seen = false;
    try { seen = !!localStorage.getItem('akiyama-coach-v1'); } catch { /* ignore */ }
    if (seen) {
      this.startGame();
      return;
    }
    const begin = () => {
      try { localStorage.setItem('akiyama-coach-v1', '1'); } catch { /* ignore */ }
      this.ui.hideCoach?.();
      this.startGame();
    };
    this.ui.showCoach?.({ onStart: begin, onSkip: begin });
  }

  campaignProgress() {
    const fallback = { completed: {}, unlocked: 1 };
    try {
      const raw = JSON.parse(localStorage.getItem(CAMPAIGN_STORAGE_KEY) || 'null');
      if (!raw || typeof raw !== 'object') return fallback;
      const completed = raw.completed && typeof raw.completed === 'object' ? raw.completed : {};
      const unlocked = Math.max(1, Math.min(CAMPAIGN_LEVELS.length, Number(raw.unlocked) || 1));
      return { completed, unlocked };
    } catch {
      return fallback;
    }
  }

  campaignUiData() {
    const progress = this.campaignProgress();
    const levels = CAMPAIGN_LEVELS.map((level, index) => ({
      ...level,
      index,
      number: index + 1,
      unlocked: index + 1 <= progress.unlocked,
      stars: Math.max(0, Math.min(3, Number(progress.completed[level.id]?.stars) || 0)),
      bestScore: Number(progress.completed[level.id]?.bestScore) || 0,
    }));
    return {
      levels,
      unlocked: progress.unlocked,
      completed: Object.keys(progress.completed).length,
      total: CAMPAIGN_LEVELS.length,
      stars: levels.reduce((sum, level) => sum + level.stars, 0),
      maxStars: CAMPAIGN_LEVELS.length * 3,
      allComplete: Object.keys(progress.completed).length >= CAMPAIGN_LEVELS.length,
      nextIndex: Math.min(progress.unlocked - 1, CAMPAIGN_LEVELS.length - 1),
    };
  }

  openCampaign() {
    this.ui.showCampaign?.(this.campaignUiData());
    return true;
  }

  selectCampaignLevel(index) {
    const level = CAMPAIGN_LEVELS[index];
    if (!level) return false;
    const progress = this.campaignProgress();
    if (index + 1 > progress.unlocked) {
      this.ui.toast?.('Finish the level before this one first', 'warn', 2600);
      return false;
    }
    this.scenario = this.buildCustomScenario(level.settings);
    this.scenario.id = 'campaign';
    this.scenario.custom = true;
    this.scenario.name = level.title;
    this.scenario.intro = `Level ${index + 1}/${CAMPAIGN_LEVELS.length} · ${level.subtitle}`;
    this.scenarioId = 'campaign';
    this.faultMode = this.scenario.faultMode ?? 'normal';
    this.stopSequence = this.scenario.stops;
    this.rainMode = !!this.scenario.rain;
    this.fogMode = !!this.scenario.fog;
    this.clockBase = this.scenario.clockBase;
    this.stopCursor = 0;
    this.targetAverageKmh = ROUTE.targetAverageKmh * this.scenario.speedFactor;
    this.targetIndex = this.stopSequence[0];
    this.targetStation = this.route.stations[this.targetIndex];
    this.world.setWeather(this.rainMode);
    this.world.setNightMode?.(!!this.scenario.night);
    this.world.setFogMode?.(!!this.scenario.fog);
    this.world.setClock?.(this.clockBase / 3600);
    this.train.setRainMode(this.rainMode);
    this.train.setNightMode?.(!!this.scenario.night);
    this.train.setFogMode?.(!!this.scenario.fog);
    this.ui.setWeatherLabel(this.rainMode ? 'rain' : this.fogMode ? 'fog' : false);
    this.ui.setScenario('campaign');
    this.ui.hideCampaign?.();
    this.ui.hideMenu?.();
    this.startGame({ campaign: { level, index } });
    return true;
  }

  nextCampaignLevel() {
    const next = this.lastCampaignResult?.nextIndex;
    if (next == null) return false;
    this.ui.hideResults?.();
    return this.selectCampaignLevel(next);
  }

  evaluateCampaign({ total, scoreMax, results = [], failed = false, puncAvg = 0, passengerAvg = 100, overspeedEvents = 0, emergencies = 0 } = {}) {
    const level = this.campaignLevel;
    if (!level) return null;
    const stopErrorAvg = results.length
      ? results.reduce((sum, row) => sum + Math.abs(Number.isFinite(row.stopError) ? row.stopError : 999), 0) / results.length
      : 999;
    const values = {
      complete: !failed,
      score: total,
      stop: stopErrorAvg,
      punc: puncAvg,
      satisfaction: passengerAvg,
      overspeed: overspeedEvents,
      emergency: emergencies,
      incident: this.incidentHistory?.length ?? 0,
    };
    const goals = (level.goals ?? []).map((goal) => {
      let met = false;
      if (goal.key === 'complete') met = values.complete;
      else if (goal.key === 'score') met = values.score >= goal.value;
      else if (goal.key === 'stop') met = values.complete && values.stop <= goal.value;
      else if (goal.key === 'punc') met = values.punc >= goal.value;
      else if (goal.key === 'satisfaction') met = values.satisfaction >= goal.value;
      else if (goal.key === 'overspeed') met = values.overspeed === 0;
      else if (goal.key === 'emergency') met = values.emergency === 0;
      else if (goal.key === 'incident') met = values.incident >= goal.value;
      return { ...goal, met };
    });
    const passed = goals.filter((goal) => goal.required).every((goal) => goal.met);
    const optionalMet = goals.filter((goal) => !goal.required && goal.met).length;
    const byKey = Object.fromEntries(goals.map((goal) => [goal.key, goal]));
    const tips = [];
    if (!values.complete) {
      tips.push('You missed a stop. Brake earlier and check the front of the train is within 30 m of the mark.');
    } else {
      if (byKey.stop && !byKey.stop.met) tips.push(`Average stop error ${values.stop.toFixed(1)} m. Start light braking 100–200 m out and finish with small changes.`);
      if (byKey.punc && !byKey.punc.met) tips.push('Not punctual enough. Set off as soon as the doors close and hold a steady speed.');
      if (byKey.satisfaction && !byKey.satisfaction.met) tips.push('Happiness was low. Brake more gently and give people time to board.');
      if (byKey.overspeed && !byKey.overspeed.met) tips.push('Speeding costs points. Watch the limit on screen.');
      if (byKey.emergency && !byKey.emergency.met) tips.push('You used the emergency brake. Brake earlier and avoid the last moment.');
      if (byKey.incident && !byKey.incident.met) tips.push('This level needs one incident. Watch for calls from control, or press Y to call them.');
    }
    if (!tips.length) tips.push('All goals met. Try for more stars.');
    return {
      levelId: level.id,
      level: level.title,
      subtitle: level.subtitle,
      index: this.campaignIndex,
      goals,
      passed,
      stars: passed ? Math.min(3, 1 + optionalMet) : 0,
      score: Math.round(total),
      scoreMax,
      stopErrorAvg,
      tips,
      nextIndex: this.campaignIndex + 1 < CAMPAIGN_LEVELS.length ? this.campaignIndex + 1 : null,
    };
  }

  recordCampaignResult(result) {
    if (!result?.passed) return;
    const progress = this.campaignProgress();
    const previous = progress.completed[result.levelId] ?? {};
    progress.completed[result.levelId] = {
      stars: Math.max(Number(previous.stars) || 0, result.stars),
      bestScore: Math.max(Number(previous.bestScore) || 0, result.score),
      at: Date.now(),
    };
    progress.unlocked = Math.max(progress.unlocked, Math.min(CAMPAIGN_LEVELS.length, result.index + 2));
    try { localStorage.setItem(CAMPAIGN_STORAGE_KEY, JSON.stringify(progress)); } catch { /* ignore */ }
    this.unlockAchievement('campaign_first');
    if (Object.keys(progress.completed).length >= CAMPAIGN_LEVELS.length) this.unlockAchievement('campaign_all');
    this.ui.setCampaignProgress?.(this.campaignUiData());
    if (result.passed) {
      this.ui.celebrate?.({ title: result.level, stars: result.stars });
    }
    this.ui.toast?.(result.nextIndex == null
      ? `Level complete · ${'★'.repeat(result.stars)} · that was the last one!`
      : `Level complete · ${'★'.repeat(result.stars)} · next level open`, 'good', 4200);
  }

  selectCustom(settings = {}) {
    this.scenario = this.buildCustomScenario(settings);
    this.scenarioId = 'custom';
    this.faultMode = this.scenario.faultMode ?? 'normal';
    this.stopSequence = this.scenario.stops;
    this.rainMode = !!this.scenario.rain;
    this.fogMode = !!this.scenario.fog;
    this.clockBase = this.scenario.clockBase;
    this.stopCursor = 0;
    this.targetAverageKmh = ROUTE.targetAverageKmh * this.scenario.speedFactor;
    this.targetIndex = this.stopSequence[0];
    this.targetStation = this.route.stations[this.targetIndex];
    this.world.setWeather(this.rainMode);
    this.world.setNightMode?.(!!this.scenario.night);
    this.world.setFogMode?.(!!this.scenario.fog);
    this.world.setClock?.(this.clockBase / 3600);
    this.train.setRainMode(this.rainMode);
    this.train.setNightMode?.(!!this.scenario.night);
    this.train.setFogMode?.(!!this.scenario.fog);
    this.ui.setWeatherLabel(this.rainMode ? 'rain' : this.fogMode ? 'fog' : false);
    this.ui.setScenario('custom');
    this.ui.hideCustom?.();
    try { localStorage.setItem('akiyama-custom', JSON.stringify(settings)); } catch { /* ignore */ }
    this.startGame();
  }

  selectDaily() {
    return this.selectChallenge('daily');
  }

  selectWeekly() {
    return this.selectChallenge('weekly');
  }

  selectChallenge(type = 'daily') {
    const now = new Date();
    const weekly = type === 'weekly';
    let key;
    let name;
    let bases;
    let modifier;
    if (weekly) {
      const start = new Date(now.getFullYear(), 0, 1);
      const week = Math.ceil((((now - start) / 86400000) + start.getDay() + 1) / 7);
      key = `${now.getFullYear()}-W${String(week).padStart(2, '0')}`;
      name = `Weekly challenge · W${week}`;
      bases = [SCENARIOS.loop, SCENARIOS.rain, SCENARIOS.night, SCENARIOS.express, SCENARIOS.fog];
      modifier = ' · harder this week';
    } else {
      key = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      name = `Daily challenge · ${now.getMonth() + 1}/${now.getDate()}`;
      bases = [SCENARIOS.loop, SCENARIOS.express, SCENARIOS.rain, SCENARIOS.night];
      modifier = ' · tight times today';
    }
    let hash = 0;
    for (const ch of key) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
    const base = bases[hash % bases.length];
    const tight = (hash >> 4) % 3 === 0;
    const hard = weekly && (hash >> 7) % 2 === 0;
    this.scenario = {
      ...base,
      id: type,
      name,
      stops: [...base.stops],
      speedFactor: (base.speedFactor ?? 1) * (tight ? 1.1 : 1) * (hard ? 1.05 : 1),
      intro: `${base.intro}${tight || hard ? modifier : ''}`,
    };
    this.scenarioId = type;
    this.stopSequence = this.scenario.stops;
    this.rainMode = !!this.scenario.rain;
    this.fogMode = !!this.scenario.fog;
    this.clockBase = this.scenario.clockBase ?? 16 * 3600 + 20 * 60;
    this.targetAverageKmh = ROUTE.targetAverageKmh * this.scenario.speedFactor;
    this.stopCursor = 0;
    this.targetIndex = this.stopSequence[0];
    this.targetStation = this.route.stations[this.targetIndex];
    this.world.setWeather(this.rainMode);
    this.world.setNightMode?.(!!this.scenario.night);
    this.world.setFogMode?.(!!this.scenario.fog);
    this.world.setClock?.(this.clockBase / 3600);
    this.train.setRainMode(this.rainMode);
    this.train.setNightMode?.(!!this.scenario.night);
    this.train.setFogMode?.(!!this.scenario.fog);
    this.ui.setWeatherLabel(this.rainMode ? 'rain' : this.fogMode ? 'fog' : false);
    this.ui.setScenario(type);
    this.startGame();
    return true;
  }

  aiStatus() {
    const ai = this.aiTrain;
    if (!ai || !ai.active) return null;
    const ahead = this.route.stationAhead(ai.s, false);
    return {
      nextStation: ahead?.station?.name ?? null,
      nextDistance: ahead?.distance ?? null,
      dwell: ai.dwell ?? 0,
      speedKmh: (ai.speed ?? 0) * 3.6,
    };
  }

  openDispatchConsole() {
    if (!this.aiTrain || (this.mode !== 'running' && this.mode !== 'doors')) return false;
    this.dispatchPrevMode = this.mode;
    this.mode = 'dispatch';
    const ai = this.aiStatus();
    this.dispatchData = {
      distance: this.route.ahead(this.train.state.s, this.aiTrain.s),
      speed: this.aiTrain.speed * 3.6,
      platform: this.platformAssignment,
      nextStation: ai?.nextStation,
      nextDistance: ai?.nextDistance,
      dwell: ai?.dwell ?? 0,
    };
    this.ui.showDispatchConsole?.(this.dispatchData);
    return true;
  }

  setPlatform(platform) {
    const value = String(platform);
    if (!['1', '2'].includes(value) || this.mode !== 'dispatch') return false;
    this.platformAssignment = value;
    if (this.dispatchData) this.dispatchData.platform = value;
    this.ui.showDispatchConsole?.(this.dispatchData ?? { platform: value });
    this.updateHud(this.signalStates());
    return true;
  }

  closeDispatchConsole() {
    if (this.mode !== 'dispatch') return;
    this.mode = this.dispatchPrevMode ?? 'running';
    this.ui.hideDispatchConsole?.();
  }

  setAIDispatch(action) {
    if (this.mode !== 'dispatch') return;
    if (this.aiTrain) {
      if (action === 'hold') {
        this.aiTrain.s = this.route.wrapS(this.train.state.s + 540);
        this.aiTrain.speed = 10;
        this.ui.toast('Control: the train ahead will wait in the siding', 'info', 3000);
      } else if (action === 'overtake') {
        this.aiTrain.s = this.route.wrapS(this.train.state.s + 1200);
        this.aiTrain.speed = 16;
        this.ui.toast('Control: the other train goes first', 'info', 3000);
      } else {
        this.aiTrain.speed = 12;
        this.ui.toast('Control: the other train is back on automatic', 'info', 3000);
      }
      this.world.setAITrain?.(true, this.aiTrain.s);
      this.networkWarningShown = false;
      this.networkCollision = false;
    }
    this.closeDispatchConsole();
  }

  garageData() {
    const wear = this.career.wear ?? 0;
    const repairCost = Math.max(0, Math.round(40 + wear * 3));
    return {
      credits: this.career.credits,
      wear,
      repairCost,
      canRepair: wear > 0 && this.career.credits >= repairCost,
      upgrades: Object.entries(CAREER_UPGRADES).map(([id, def]) => ({
        id,
        ...def,
        owned: this.career.upgrades.includes(id),
      })),
    };
  }

  openGarage() {
    this.ui.showGarage?.(this.garageData());
    return true;
  }

  repairTrain() {
    const wear = this.career.wear ?? 0;
    const repairCost = Math.max(0, Math.round(40 + wear * 3));
    if (wear <= 0) {
      this.ui.toast?.('The train is in good shape', 'info', 2600);
      return false;
    }
    if (this.career.credits < repairCost) {
      this.ui.toast?.(`Not enough money · service costs ¥${repairCost}`, 'warn', 3000);
      return false;
    }
    this.career.credits -= repairCost;
    this.career.wear = 0;
    this.saveCareer();
    this.unlockAchievement('master_mechanic');
    this.ui.showGarage?.(this.garageData());
    this.ui.toast?.(`Serviced · -¥${repairCost}`, 'good', 3000);
    return true;
  }

  loadLeaderboard() {
    try {
      const raw = JSON.parse(localStorage.getItem('akiyama-leaderboard') || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch {
      return {};
    }
  }

  recordLeaderboard({ key, score, max, grade, label }) {
    const boardKey = key || 'loop';
    const boards = this.loadLeaderboard();
    const rows = Array.isArray(boards[boardKey]) ? boards[boardKey] : [];
    rows.push({
      score: Math.round(Number(score) || 0),
      max: Math.round(Number(max) || 600),
      grade: grade || 'D',
      label: label || LEADERBOARD_LABELS[boardKey] || boardKey,
      at: Date.now(),
    });
    rows.sort((a, b) => b.score - a.score);
    boards[boardKey] = rows.slice(0, 5);
    try { localStorage.setItem('akiyama-leaderboard', JSON.stringify(boards)); } catch { /* ignore */ }
    return boards[boardKey];
  }

  leaderboardData() {
    const boards = this.loadLeaderboard();
    const order = ['loop', 'express', 'rain', 'night', 'fog', 'shunt', 'daily', 'special-storm', 'special-night-fog'];
    const keys = [...new Set([...order.filter((key) => boards[key]), ...Object.keys(boards).filter((key) => Array.isArray(boards[key]))])];
    return keys.map((key) => ({
      key,
      label: LEADERBOARD_LABELS[key] || key,
      rows: boards[key].slice().sort((a, b) => b.score - a.score).slice(0, 5),
    }));
  }

  openLeaderboard() {
    this.ui.showLeaderboard?.(this.leaderboardData());
    return true;
  }

  achievementSummary() {
    const categories = Object.entries(ACHIEVEMENT_CATEGORY).reduce((map, [category, ids]) => {
      for (const id of ids) map[id] = category;
      return map;
    }, {});
    return Object.entries(ACHIEVEMENTS).map(([id, def]) => ({
      id,
      name: def.name,
      desc: def.desc,
      category: categories[id] ?? 'career',
      unlocked: this.achievements?.has(id) ?? false,
    }));
  }

  openAchievements() {
    this.ui.showAchievements?.(this.achievementSummary());
    return true;
  }

  purchaseUpgrade(id) {
    const def = CAREER_UPGRADES[id];
    if (!def || this.career.upgrades.includes(id) || this.career.credits < def.cost) return false;
    this.career.credits -= def.cost;
    this.career.upgrades.push(id);
    this.saveCareer();
    this.train.setUpgrades?.(this.career.upgrades);
    this.ui.setCareerButton?.(this.careerUiData());
    this.ui.showGarage?.(this.garageData());
    this.ui.toast(`Fitted · ${def.name}`, 'good', 3000);
    return true;
  }

  loadCareer() {
    try {
      const raw = JSON.parse(localStorage.getItem('akiyama-career') || 'null');
      if (raw && Number.isFinite(raw.credits) && Number.isFinite(raw.xp)) {
        return {
          credits: Math.max(0, Math.round(raw.credits)),
          xp: Math.max(0, Math.round(raw.xp)),
          services: Math.max(0, Math.round(raw.services || 0)),
          upgrades: Array.isArray(raw.upgrades) ? raw.upgrades.filter((id) => id in CAREER_UPGRADES) : [],
          shift: raw.shift && Array.isArray(raw.shift.scenarios) ? raw.shift : null,
          carryLeftBehind: Math.max(0, Math.min(40, Math.round(raw.carryLeftBehind || 0))),
          contractStreak: Math.max(0, Math.round(raw.contractStreak || 0)),
          bestContractStreak: Math.max(0, Math.round(raw.bestContractStreak || 0)),
          specialRuns: Math.max(0, Math.round(raw.specialRuns || 0)),
          bestSpecial: Math.max(0, Math.round(raw.bestSpecial || 0)),
          badges: Array.isArray(raw.badges) ? raw.badges.filter((id) => id in CAREER_BADGES) : [],
          wear: Math.max(0, Math.min(100, Math.round(raw.wear || 0))),
        };
      }
    } catch { /* ignore */ }
    return { credits: 0, xp: 0, services: 0, upgrades: [], shift: null, carryLeftBehind: 0, contractStreak: 0, bestContractStreak: 0, specialRuns: 0, bestSpecial: 0, badges: [], wear: 0 };
  }

  saveCareer() {
    try { localStorage.setItem('akiyama-career', JSON.stringify(this.career)); } catch { /* ignore */ }
  }

  rankInfo(xp = this.career.xp) {
    let index = 0;
    for (let i = 0; i < CAREER_RANKS.length; i++) if (xp >= CAREER_RANKS[i].xp) index = i;
    const current = CAREER_RANKS[index];
    const next = CAREER_RANKS[index + 1] ?? null;
    const span = next ? next.xp - current.xp : 1;
    return {
      level: index + 1,
      title: current.title,
      nextTitle: next?.title ?? 'Top rank',
      nextXp: next?.xp ?? null,
      progress: next ? Math.min(1, (xp - current.xp) / span) : 1,
    };
  }

  careerTitle() {
    const best = this.career?.bestContractStreak ?? 0;
    if (best >= 10) return 'Akiyama legend';
    if (best >= 6) return 'Gold driver';
    if (best >= 3) return 'Service star';
    if (best >= 1) return 'Reliable driver';
    return 'Trainee';
  }

  careerUiData() {
    const rank = this.rankInfo();
    const shift = this.career.shift;
    return {
      credits: this.career.credits,
      xp: this.career.xp,
      services: this.career.services,
      contractStreak: this.career.contractStreak ?? 0,
      serviceTitle: this.careerTitle(),
      bestContractStreak: this.career.bestContractStreak ?? 0,
      badgeCount: this.career.badges?.length ?? 0,
      ...rank,
      nextTitle: rank.nextTitle,
      nextXp: rank.nextXp,
      shift: shift ? { index: shift.index, total: shift.total } : null,
    };
  }

  clearCareerShift(persist = true) {
    if (!this.career?.shift) return;
    this.career.shift = null;
    if (persist) this.saveCareer();
    this.ui.setCareerButton?.(this.careerUiData());
  }

  defaultCareerPlan() {
    return [...CAREER_SHIFT_SCENARIOS];
  }

  openCareerBriefing() {
    if (this.career.shift) return false;
    const options = ['loop', 'rain', 'night', 'express', 'fog'].map((id) => ({
      id,
      name: SCENARIOS[id].name,
      pay: CAREER_PAY[id] ?? 220,
      risk: SCENARIOS[id].fog ? 'Thick fog' : SCENARIOS[id].rain ? 'Slippery rails' : SCENARIOS[id].night ? 'Dark, low visibility' : id === 'express' ? 'Two stops, tight times' : 'Standard',
    }));
    this.ui.showCareerBriefing?.({
      plan: this.defaultCareerPlan(),
      options,
      wallet: this.career.credits,
      rank: this.rankInfo(),
      contractStreak: this.career.contractStreak ?? 0,
      serviceTitle: this.careerTitle(),
      badgeCount: this.career.badges?.length ?? 0,
    });
    return true;
  }

  startSpecialService() {
    if (this.career.shift) {
      this.ui.toast('Finish or give up your career shift first', 'warn', 3000);
      return false;
    }
    if ((this.career.bestContractStreak ?? 0) < 3) return false;
    this.selectScenario('loop');
    this.startGame();
    this.specialService = true;
    this.specialWeather = true;
    this.specialDemandFactor = 1.5;
    this.specialTier = (this.career.bestContractStreak ?? 0) >= 6 ? 'night-fog' : 'storm';
    this.ui.setBestScore?.(this.bestScore());
    this.rainMode = true;
    this.world.setWeather(true);
    this.audio.setRain(1);
    this.audio.setMusicTrack('rain');
    this.train.setRainMode(true);
    this.ui.setWeatherLabel('rain');
    const elite = (this.career.bestContractStreak ?? 0) >= 6;
    if (elite) {
      this.specialNight = true;
      this.specialFog = true;
      this.fogMode = true;
      this.clockBase = 23 * 3600 + 10 * 60;
      this.world.setClock(this.clockBase / 3600);
      this.world.setNightMode(true);
      this.world.setFogMode(true);
      this.train.setNightMode(true);
      this.train.setFogMode(true);
      this.audio.setMusicTrack('fog');
      this.ui.setWeatherLabel('fog');
    }
    this.serviceContract = {
      label: elite ? 'Gold fog special · 6 or fewer left behind' : 'Gold storm special · 6 or fewer left behind',
      bonus: 180,
      penalty: 90,
      check: (r) => r.leftBehindTotal <= 6,
    };
    this.ui.toast(elite ? 'Gold special · Night fog rescue · 50% more passengers' : 'Gold special · Storm rush hour · 50% more passengers', 'warn', 5200);
    this.ui.setCareerButton?.(this.careerUiData());
    return true;
  }

  startCareerShift(plan = null) {
    let shift = this.career.shift;
    if (!shift) {
      const chosen = Array.isArray(plan) && plan.length ? plan : this.defaultCareerPlan();
      const scenarios = chosen.map((id) => (SCENARIOS[id] ? id : 'loop')).slice(0, 3);
      while (scenarios.length < 3) scenarios.push('loop');
      shift = {
        scenarios,
        index: 0,
        total: 3,
        credits: 0,
        xp: 0,
        results: [],
      };
      this.career.shift = shift;
      this.saveCareer();
    }
    const scenarioId = shift.scenarios[shift.index] ?? 'loop';
    this.selectScenario(scenarioId);
    this.startGame({ keepCareerShift: true });
    this.carryLeftBehind = this.career.carryLeftBehind ?? 0;
    if (this.carryLeftBehind > 0) this.ui.toast(`${this.carryLeftBehind} people left from the last run join this one · busier first stop`, 'warn', 4000);
    const baseContract = CAREER_CONTRACTS[this.scenarioId] ?? null;
    this.serviceContract = baseContract && (this.career.bestContractStreak ?? 0) >= 3
      ? { ...baseContract, label: `Gold · ${baseContract.label}`, bonus: baseContract.bonus + 80, penalty: baseContract.penalty + 40 }
      : baseContract;
    this.specialService = (this.career.bestContractStreak ?? 0) >= 3 && shift.index >= shift.total - 1;
    this.specialDemandFactor = this.specialService ? 1.4 : 1;
    this.specialTier = this.specialService ? ((this.career.bestContractStreak ?? 0) >= 6 ? 'night-fog' : 'storm') : null;
    if (this.specialTier) this.ui.setBestScore?.(this.bestScore());
    if (this.specialService) {
      this.specialWeather = true;
      this.rainMode = true;
      this.world.setWeather(true);
      this.audio.setRain(1);
      this.audio.setMusicTrack('rain');
      this.train.setRainMode(true);
      this.ui.setWeatherLabel('rain');
      this.ui.toast('Gold storm run · 40% more passengers · brake early', 'warn', 5200);
      if ((this.career.bestContractStreak ?? 0) >= 6) {
        this.specialNight = true;
        this.specialFog = true;
        this.fogMode = true;
        this.clockBase = 23 * 3600 + 10 * 60;
        this.world.setClock(this.clockBase / 3600);
        this.world.setNightMode(true);
        this.world.setFogMode(true);
        this.train.setNightMode(true);
        this.train.setFogMode(true);
        this.audio.setMusicTrack('fog');
        this.ui.setWeatherLabel('fog');
        this.ui.toast('Night storm and fog · rescue run · very low visibility', 'warn', 5200);
      }
    }
    if (this.serviceContract) this.ui.toast(`This run's contract: ${this.serviceContract.label}`, 'info', 4200);
    this.ui.hideCareerBriefing?.();
    this.ui.setCareerButton?.(this.careerUiData());
    this.ui.toast(`Career shift ${shift.index + 1}/${shift.total} · ${this.scenario.name}`, 'good', 4200);
    return true;
  }

  startNextCareerService() {
    const shift = this.career.shift;
    if (!shift || shift.index >= shift.total) {
      this.clearCareerShift();
      return false;
    }
    const scenarioId = shift.scenarios[shift.index] ?? 'loop';
    this.selectScenario(scenarioId);
    this.startGame({ keepCareerShift: true });
    this.carryLeftBehind = this.career.carryLeftBehind ?? 0;
    if (this.carryLeftBehind > 0) this.ui.toast(`${this.carryLeftBehind} people left from the last run join this one · busier first stop`, 'warn', 3800);
    const baseContract = CAREER_CONTRACTS[this.scenarioId] ?? null;
    this.serviceContract = baseContract && (this.career.bestContractStreak ?? 0) >= 3
      ? { ...baseContract, label: `Gold · ${baseContract.label}`, bonus: baseContract.bonus + 80, penalty: baseContract.penalty + 40 }
      : baseContract;
    this.specialService = (this.career.bestContractStreak ?? 0) >= 3 && shift.index >= shift.total - 1;
    this.specialDemandFactor = this.specialService ? 1.4 : 1;
    this.specialTier = this.specialService ? ((this.career.bestContractStreak ?? 0) >= 6 ? 'night-fog' : 'storm') : null;
    if (this.specialTier) this.ui.setBestScore?.(this.bestScore());
    if (this.specialService) {
      this.specialWeather = true;
      this.rainMode = true;
      this.world.setWeather(true);
      this.audio.setRain(1);
      this.audio.setMusicTrack('rain');
      this.train.setRainMode(true);
      this.ui.setWeatherLabel('rain');
      this.ui.toast('Gold storm run · 40% more passengers · brake early', 'warn', 5200);
      if ((this.career.bestContractStreak ?? 0) >= 6) {
        this.specialNight = true;
        this.specialFog = true;
        this.fogMode = true;
        this.clockBase = 23 * 3600 + 10 * 60;
        this.world.setClock(this.clockBase / 3600);
        this.world.setNightMode(true);
        this.world.setFogMode(true);
        this.train.setNightMode(true);
        this.train.setFogMode(true);
        this.audio.setMusicTrack('fog');
        this.ui.setWeatherLabel('fog');
        this.ui.toast('Night storm and fog · rescue run · very low visibility', 'warn', 5200);
      }
    }
    if (this.serviceContract) this.ui.toast(`This run's contract: ${this.serviceContract.label}`, 'info', 3800);
    this.ui.setCareerButton?.(this.careerUiData());
    this.ui.toast(`Next run · ${shift.index + 1}/${shift.total} · ${this.scenario.name}`, 'good', 3800);
    return true;
  }

  awardCareer({ total, scoreMax, grade, passengerAvg, overspeedEvents, emergencies, energy, failed = false, leftBehindTotal = 0, dwellOverruns = 0, contractMet = null, contractLabel = null, contractBonus = 0, specialBonus = 0, specialTier = null, comboBonus = 0 }) {
    const avg = scoreMax > 0 ? (total / scoreMax) * 100 : 0;
    const ecoFactor = this.career.upgrades?.includes('eco') ? 0.70 : 1;
    const energyCost = Math.max(0, Math.round((energy ?? 0) * 0.25 * ecoFactor));
    const base = CAREER_PAY[this.scenarioId] ?? 220;
    const currentRank = this.rankInfo();
    const rankBonus = 1 + Math.max(0, currentRank.level - 1) * 0.05;
    const measuredStreak = contractLabel ? (contractMet ? (this.career.contractStreak ?? 0) + 1 : 0) : (this.career.contractStreak ?? 0);
    const streakBonus = contractMet ? Math.min(200, measuredStreak * 20) : 0;
    const maintenance = failed ? 0 : Math.max(0, Math.round(20 + emergencies * 8 + overspeedEvents * 3));
    const payout = failed ? 0 : Math.max(0, Math.round(
      (base + avg * 2.1 + (passengerAvg ?? 100) * 0.8 - overspeedEvents * 10 - emergencies * 15 - energyCost - maintenance) * rankBonus
    ) + (contractBonus ?? 0) + streakBonus + (specialBonus ?? 0) + (comboBonus ?? 0));
    const xp = failed ? 0 : Math.round(30 + avg * 1.15 + (passengerAvg ?? 100) * 0.35);
    const beforeRank = this.rankInfo();
    this.career.credits += payout;
    this.career.xp += xp;
    this.career.services += 1;
    this.career.wear = clamp((this.career.wear ?? 0) + Math.round(emergencies * 3 + overspeedEvents * 1.5 + (dwellOverruns ?? 0) * 0.5), 0, 100);
    const afterRank = this.rankInfo();
    let shiftInfo = null;
    if (this.career.shift) {
      const shift = this.career.shift;
      shift.credits = (shift.credits ?? 0) + payout;
      shift.xp = (shift.xp ?? 0) + xp;
      shift.results = [...(shift.results ?? []), { scenario: this.scenario.name, grade, score: Math.round(total), max: scoreMax, failed }];
      if (failed) {
        shiftInfo = {
          index: shift.index,
          total: shift.total,
          credits: shift.credits,
          xp: shift.xp,
          completed: false,
          failed: true,
          hasNext: false,
          nextScenario: null,
        };
        this.career.shift = null;
      } else {
        shift.index += 1;
        const completed = shift.index >= shift.total;
        shiftInfo = {
          index: completed ? shift.total : shift.index,
          total: shift.total,
          credits: shift.credits,
          xp: shift.xp,
          results: shift.results,
          completed,
          failed: false,
          hasNext: !completed,
          nextScenario: completed ? null : (SCENARIOS[shift.scenarios[shift.index]]?.name ?? 'Next run'),
        };
        if (completed) this.career.shift = null;
      }
    }
    this.career.carryLeftBehind = failed ? 0 : Math.min(40, Math.round((leftBehindTotal ?? 0) * 0.6 + (dwellOverruns ?? 0) * 2));
    this.career.contractStreak = measuredStreak;
    this.career.bestContractStreak = Math.max(this.career.bestContractStreak ?? 0, measuredStreak);
    let newBadge = null;
    if (specialTier && !failed) {
      const badgeId = specialTier === 'night-fog' ? 'night_rescue' : 'storm_runner';
      this.career.badges ??= [];
      if (!this.career.badges.includes(badgeId)) {
        this.career.badges.push(badgeId);
        newBadge = CAREER_BADGES[badgeId];
      }
    }
    if (specialTier) {
      this.career.specialRuns = (this.career.specialRuns ?? 0) + 1;
      this.career.bestSpecial = Math.max(this.career.bestSpecial ?? 0, Math.round(total));
    }
    this.saveCareer();
    this.ui.setCareerButton?.(this.careerUiData());
    if (failed) this.ui.toast('Run not completed · no pay', 'bad', 4200);
    if (afterRank.level > beforeRank.level) {
      this.ui.toast(`Promoted · ${afterRank.title} (Lv${afterRank.level})`, 'good', 4200);
    }
    return {
      payout,
      maintenance,
      contractMet,
      contractLabel,
      contractBonus,
      contractStreak: measuredStreak,
      streakBonus,
      serviceTitle: this.careerTitle(),
      specialBonus,
      specialTier,
      newBadge,
      xp,
      credits: this.career.credits,
      services: this.career.services,
      bestContractStreak: this.career.bestContractStreak ?? 0,
      badgeCount: this.career.badges?.length ?? 0,
      level: afterRank.level,
      rank: afterRank.title,
      nextRank: afterRank.nextTitle,
      nextXp: afterRank.nextXp,
      progress: afterRank.progress,
      rankBonus,
      failed,
      shift: shiftInfo,
    };
  }

  junctionAvailable() {
    if (!this.world.branch) return false;
    const near = Math.abs(this.route.signedDelta(this.train.state.s, this.world.branch.startS)) < 28;
    return near && this.train.state.v < 1.5 && (this.mode === 'running' || this.mode === 'doors');
  }

  tryBranchJunction() {
    if (this.branchMode) {
      if (this.train.state.s > 22 || this.train.state.v > 1.5) {
        this.ui.toast('Back up to the start of the branch and stop before rejoining the main line', 'warn', 3000);
        return false;
      }
      this.train.route = this.route;
      this.train.state.s = this.world.branch.startS;
      this.branchMode = false;
      this.branchTask = null;
      this.ui.setLineMap?.('main');
      this.targetStation = this.route.stations[5] ?? this.route.stations[0];
      this.targetIndex = this.targetStation.index;
      this.world.branch.branchTrain.visible = true;
      this.ui.toast('Back on the Akiyama Loop · mind the signals', 'good', 3800);
      this.updateHud(this.signalStates());
      return true;
    }
    if (!this.junctionAvailable()) {
      this.ui.toast('Stop near the Matsutani junction to take the branch', 'warn', 3000);
      return false;
    }
    this.train.route = this.world.branch.asRoute();
    this.train.state.s = 0.5;
    this.branchMode = true;
    this.ui.setLineMap?.('branch', this.world.branch);
    this.unlockCodex('line-branch');
    this.unlockCodex('vehicle-branch');
    this.branchTask = this.makeBranchTask(0.5, this.clockElapsed);
    this.stopSequence = [];
    this.targetStation = null;
    this.targetIndex = 0;
    this.scheduleArrivals = [];
    this.world.branch.branchTrain.visible = false;
    this.ui.toast('On the Mine Branch · stop at Mine End to finish', 'good', 4200);
    this.updateBranchHud();
    return true;
  }

  makeBranchTask(startS, startedAt) {
    this.branchCargoIndex = ((this.branchCargoIndex ?? -1) + 1) % BRANCH_CARGO.length;
    const cargo = BRANCH_CARGO[this.branchCargoIndex];
    return {
      startS,
      startedAt,
      targetS: Math.max(1, this.train.route.length - 35),
      plannedSec: Math.max(45, Math.round(this.train.route.length / 7)),
      cargo,
      unloading: false,
      unloadProgress: 0,
      complete: false,
      result: null,
    };
  }

  startBranchMode() {
    this.ui.setLineMap?.('branch', this.world.branch);
    this.unlockCodex('line-branch');
    this.unlockCodex('vehicle-branch');
    this.stopSequence = [];
    this.targetStation = null;
    this.targetIndex = 0;
    this.targetArrival = null;
    this.scheduleArrivals = [];
    this.doorsMinDwell = 0;
    this.dwellTime = 0;
    this.lastBranchHud = -1;
    this.branchTask = this.makeBranchTask(this.train.state.s, this.clockElapsed);
    this.ui.hideDoors();
    this.ui.showHud();
    this.ui.setScenario('branch');
    this.ui.toast('Mine Branch · single track to Mine End · stop before the buffers', 'info', 5200);
    this.updateBranchHud();
  }

  updateBranchHud() {
    this.ui.updateHud(this.branchHudData());
  }

  branchHudData() {
    const route = this.train.route;
    const st = this.train.state;
    return {
      clock: this.clockBase + this.clockElapsed,
      s: st.s,
      speedKmh: this.train.speedKmh,
      limit: 40,
      nextLimit: null,
      nextStation: this.branchTask ? { name: 'Mine End', key: 'branch-mine', stopS: this.branchTask.targetS } : null,
      platform: null,
      nextStationDistance: this.branchTask ? Math.max(0, this.branchTask.targetS - st.s) : Math.max(0, route.length - st.s),
      signal: { aspect: 'green', distance: 0 },
      grade: route.gradeAt(st.s),
      tractiveForce: st.tractiveForce,
      tractionNotch: st.tractionNotch,
      brakeNotch: st.brakeNotch,
      brakeDecel: st.brakeDecel,
      emergency: st.emergency,
      doorsOpen: st.doorsOpen,
      brakePipe: st.brakePipe,
      brakeCylinder: st.brakeCylinder,
      score: 0,
      scheduleDelta: this.branchTask && !this.branchTask.complete ? this.branchTask.plannedSec - (this.clockElapsed - this.branchTask.startedAt) : null,
      passedStationKeys: new Set(),
      careerShift: null,
      safety: 'Branch safety',
      junction: this.branchMode && st.s < 22 && st.v < 1.5,
      junctionLabel: 'Back to main line',
    };
  }

  showTutorialGuide() {
    this.ui.showCoach?.({
      onStart: () => { this.ui.hideCoach?.(); this.startGame(); },
      onSkip: () => { this.ui.hideCoach?.(); },
    });
  }

  maybeStartTutorial() {
    let seen = false;
    try { seen = !!localStorage.getItem('akiyama-tutorial-v2'); } catch { /* ignore */ }
    if (seen) return;
    this.tutorialActive = true;
    this.tutorialIndex = 0;
    this.ui.showTutorial?.({ ...TUTORIAL_STEPS[0], index: 0, total: TUTORIAL_STEPS.length });
  }

  nextTutorial() {
    if (!this.tutorialActive) return;
    this.tutorialIndex = (this.tutorialIndex ?? 0) + 1;
    if (this.tutorialIndex >= TUTORIAL_STEPS.length) {
      this.finishTutorial();
      return;
    }
    this.ui.showTutorial?.({ ...TUTORIAL_STEPS[this.tutorialIndex], index: this.tutorialIndex, total: TUTORIAL_STEPS.length });
  }

  finishTutorial() {
    this.tutorialActive = false;
    this.ui.hideTutorial?.();
    try { localStorage.setItem('akiyama-tutorial-v2', '1'); } catch { /* ignore */ }
  }

  startShuntMode() {
    this.audio.setMusicTrack?.('shunt');
    const station = this.route.stations[5];
    const startS = station.stopS - 140;
    const wagonS = station.stopS - 35;
    const couplingS = wagonS - 5.8;
    this.train.reset({ s: startS, doorsOpen: false, speed: 0 });
    this.train.state.reverser = 1;
    this.train.state.direction = 1;
    this.shuntCargoIndex = ((this.shuntCargoIndex ?? -1) + 1) % SHUNT_CARGO_TYPES.length;
    const cargo = SHUNT_CARGO_TYPES[this.shuntCargoIndex];
    this.mode = 'running';
    this.shuntState = {
      phase: 'approach',
      station,
      startS,
      wagonS,
      couplingS,
      pushTargetS: station.stopS - 6.0,
      pushError: 0,
      startTime: this.clockElapsed,
      phaseStarted: this.clockElapsed,
      couplingSpeed: 0,
      maxImpact: 0,
      cargoDamage: 0,
      collisions: 0,
      collisionRecorded: false,
      hoseConnected: false,
      cargo,
      freightContract: { label: `${cargo.name} · deliver safely (damage ≤ ${cargo.damageLimit}%, within 240 s)`, bonus: cargo.bonus, penalty: cargo.penalty },
      impactPenalty: 0,
      coupled: false,
      dock: (this.shuntCargoIndex % 2) + 1,
      queue: (this.shuntCargoIndex + 2) % 3,
      craneBusy: false,
      loadDuration: (cargo.loadSec ?? 8) + ((this.shuntCargoIndex + 2) % 3) * 1.5,
      unloadDuration: cargo.unloadSec ?? 6,
      loading: false,
      loadProgress: 0,
      loaded: false,
      loadingBonus: 0,
      unloading: false,
      unloadProgress: 0,
      unloaded: false,
      unloadingBonus: 0,
      brakeHold: 0,
      overspeedEvents: 0,
      overspeedTime: 0,
      completed: false,
    };
    this.targetIndex = 5;
    this.targetStation = station;
    this.scheduleArrivals = [];
    this.targetArrival = null;
    this.doorsMinDwell = 0;
    this.dwellTime = 0;
    this.doorReleaseAt = null;
    this.arrivedThisStop = null;
    this.world.setShuntWagon?.(true, wagonS);
    this.ui.hideDoors();
    this.ui.showDepartHint(false);
    this.ui.showShuntPanel?.(true);
    this.ui.toast(`Yard limit 15 km/h · ${cargo.name} ${Math.round(cargo.massKg / 1000)} t · damage ≤ ${cargo.damageLimit}% · couple up, then R to reverse`, 'info', 6800);
    this.updateHud(this.signalStates());
    this.ui.updateShuntPanel?.(this.shuntPanelData());
  }

  shuntPanelData() {
    const s = this.shuntState;
    if (!s) return null;
    const elapsed = this.clockElapsed - s.startTime;
    const instructions = {
      approach: 'W to roll up, stop just before the coupler (< 0.5 m/s)',
      hose: 'Coupled · press U to connect the brake hose',
      pull: 'R for reverse, then W to pull out at least 35 m',
      push: 'R for forward, then W to push the wagons to the Matsutani mark',
      brake: 'Hold brake notch 3 or more to finish the brake test',
      uncouple: 'Brake test passed · press U or Uncouple to finish',
    };
    const phaseNames = { approach: '01 Couple', hose: '02 Hose', pull: '03 Pull out', push: '04 Push in', brake: '05 Brake test', uncouple: '06 Uncouple' };
    const gap = s.coupled ? 0 : Math.max(0, s.couplingS - this.train.state.s);
    const pullDistance = Math.max(0, Math.min(35, s.couplingS - this.train.state.s));
    const pushGap = Math.max(0, (s.pushTargetS ?? s.couplingS) - this.train.state.s);
    const liveInstructions = {
      ...instructions,
      approach: `W to roll up, ${Math.max(0, Math.round(gap))} m to the coupler, then stop (< 0.5 m/s)`,
      pull: `R for reverse, then W to pull out ${Math.round(pullDistance)} / 35 m`,
      push: `R for forward, then W to push, ${Math.round(pushGap)} m to the mark`,
      brake: `Hold brake notch 3 or more ${Math.min(3, s.brakeHold ?? 0).toFixed(1)} / 3.0 s`,
    };
    return {
      phase: phaseNames[s.phase] ?? s.phase,
      phaseKey: s.phase,
      instruction: liveInstructions[s.phase] ?? '',
      gap,
      pullDistance,
      pullTarget: 35,
      pushGap,
      impact: s.couplingSpeed,
      elapsed,
      overspeed: s.overspeedEvents,
      brakeHold: s.brakeHold,
      cargo: s.cargo?.name ?? '',
      cargoMass: s.cargo?.massKg ?? 35000,
      cargoDamage: s.cargoDamage ?? 0,
      loading: !!s.loading,
      loadProgress: s.loadProgress ?? 0,
      loadDuration: s.loadDuration ?? 8,
      loaded: !!s.loaded,
      canLoad: !s.loading && !s.loaded && ['hose', 'pull', 'push'].includes(s.phase) && this.train.state.v < 0.3,
      unloading: !!s.unloading,
      unloadProgress: s.unloadProgress ?? 0,
      unloadDuration: s.unloadDuration ?? 6,
      unloaded: !!s.unloaded,
      canUnload: !!s.loaded && !s.unloading && !s.unloaded && this.train.state.v < 0.3,
      dock: s.dock ?? 1,
      queue: s.queue ?? 0,
      craneBusy: !!s.craneBusy,
      baseFreight: s.cargo?.bonus ?? 0,
      loadBonus: s.loadingBonus ?? 0,
      unloadBonus: s.unloadingBonus ?? 0,
      damagePenalty: Math.round(Math.max(0, s.cargoDamage ?? 0) * (s.cargo?.penalty ?? 40) / Math.max(1, s.cargo?.damageLimit ?? 10)),
      estimatedPayout: Math.max(0, (s.cargo?.bonus ?? 0) + (s.loadingBonus ?? 0) + (s.unloadingBonus ?? 0) - Math.round(Math.max(0, s.cargoDamage ?? 0) * (s.cargo?.penalty ?? 40) / Math.max(1, s.cargo?.damageLimit ?? 10))),
    };
  }

  updateShunt(dt) {
    const s = this.shuntState;
    if (!s || s.completed) return;
    const tr = this.train.state;
    if (s.loading) {
      s.loadProgress = (s.loadProgress ?? 0) + dt;
      this.world.animateFreightLoading?.(Math.min(1, s.loadProgress / (s.loadDuration ?? 8)));
      if (s.loadProgress >= (s.loadDuration ?? 8)) {
        s.loading = false;
        s.craneBusy = false;
        s.loaded = true;
        s.loadingBonus = 80;
        s.freightContract.bonus = (s.freightContract.bonus ?? 0) + s.loadingBonus;
        const cargoCodex = { 'Containers': 'cargo-container', 'Steel coils': 'cargo-coil', 'Precision gear': 'cargo-precision' }[s.cargo?.name];
        if (cargoCodex) this.unlockCodex(cargoCodex);
        this.ui.toast(`Loaded · freight pay +¥${s.loadingBonus}`, 'good', 4200);
      }
    }
    if (s.unloading) {
      s.unloadProgress = (s.unloadProgress ?? 0) + dt;
      this.world.animateFreightLoading?.(Math.max(0, 1 - s.unloadProgress / (s.unloadDuration ?? 6)));
      if (s.unloadProgress >= (s.unloadDuration ?? 6)) {
        s.unloading = false;
        s.craneBusy = false;
        s.unloaded = true;
        s.unloadingBonus = 120;
        s.freightContract.bonus = (s.freightContract.bonus ?? 0) + s.unloadingBonus;
        s.freightContract.delivered = true;
        this.unlockAchievement('freight_loader');
        this.ui.toast(`Delivered · freight pay +¥${s.unloadingBonus}`, 'good', 4400);
      }
    }
    if (s.phase === 'approach') {
      const gap = s.couplingS - tr.s;
      if (gap <= 0.65 && gap > -1.2 && tr.v < 1.2) {
        s.coupled = true;
        s.couplingSpeed = tr.v;
        s.maxImpact = Math.max(s.maxImpact ?? 0, tr.v);
        const impactLimit = s.cargo?.impactLimit ?? 0.7;
        s.impactPenalty = tr.v > impactLimit ? 18 : tr.v > impactLimit * 0.7 ? 8 : 0;
        if (tr.v > impactLimit * 1.3) s.cargoDamage += 15;
        else if (tr.v > impactLimit) s.cargoDamage += 6;
        this.train.attachedMassKg = s.cargo?.massKg ?? 35000;
        s.phase = 'hose';
        s.phaseStarted = this.clockElapsed;
        this.audio.chime();
        this.ui.toast(`Coupled · impact ${tr.v.toFixed(2)} m/s${s.impactPenalty ? ' · points lost for impact' : ''}${s.cargoDamage ? ' · cargo damaged' : ''} · connect the hose`, s.impactPenalty ? 'warn' : 'good', 4400);
      }
    } else if (s.phase === 'pull') {
      if (tr.s <= s.couplingS - 35 && tr.v < 0.5) {
        s.phase = 'push';
        s.phaseStarted = this.clockElapsed;
        this.ui.toast('Clear · go forward and push the wagons into place', 'good', 3800);
      }
    } else if (s.phase === 'push') {
      const targetS = s.pushTargetS ?? (s.couplingS + 35);
      if (!s.collisionRecorded && tr.s > targetS + 2 && tr.v > 0.5) {
        s.collisionRecorded = true;
        s.collisions += 1;
        s.cargoDamage += 20;
        tr.v = Math.min(tr.v, 0.2);
        this.audio.alertBeep?.();
        this.ui.toast('Past the mark · the wagons hit the buffers and the cargo is damaged', 'bad', 4200);
      }
      if (tr.s >= targetS - 0.6 && tr.v < 0.35) {
        s.pushError = Math.max(0, tr.s - targetS);
        s.phase = 'brake';
        s.phaseStarted = this.clockElapsed;
        this.ui.toast(`In place · ${s.pushError.toFixed(1)} m off · hold brake notch 3 or more for the test`, 'good', 4200);
      }
    } else if (s.phase === 'brake') {
      if (tr.brakeNotch >= 3 && tr.v < 0.1) {
        s.brakeHold += dt;
        if (s.brakeHold >= 3) {
          s.phase = 'uncouple';
          s.phaseStarted = this.clockElapsed;
          this.ui.toast('Brake test passed · press U to uncouple and finish', 'good', 4200);
        }
      } else {
        s.brakeHold = 0;
      }
    } else if (s.phase === 'uncouple') {
      // 等待司机按 U 摘钩
    }
    if (s.coupled && s.phase !== 'brake' && s.phase !== 'complete') {
      this.world.setShuntWagon?.(true, tr.s + 6.0);
    }
    if (tr.v * 3.6 > 15 && !this.overspeedActive) {
      s.overspeedEvents += 1;
      this.ui.toast('Too fast for the yard · limit 15 km/h', 'bad', 2600);
    }
    if (tr.v * 3.6 > 15) s.overspeedTime += dt;
    this.overspeedActive = tr.v * 3.6 > 15;
    this.ui.updateShuntPanel?.(this.shuntPanelData());
  }

  loadFreight() {
    const s = this.shuntState;
    if (!s || s.loading || s.loaded) return false;
    if (!['hose', 'pull', 'push'].includes(s.phase)) return false;
    if (this.train.state.v > 0.3) {
      this.ui.toast('Stop before loading', 'warn', 2200);
      return false;
    }
    s.loading = true;
    s.craneBusy = true;
    s.loadProgress = 0;
    this.ui.toast(`Loading · ${s.cargo?.name ?? 'Cargo'} · about ${s.loadDuration ?? 8} s`, 'info', 3200);
    this.ui.updateShuntPanel?.(this.shuntPanelData());
    return true;
  }

  unloadFreight() {
    const s = this.shuntState;
    if (!s || !s.loaded || s.unloading || s.unloaded) return false;
    if (this.train.state.v > 0.3) {
      this.ui.toast('Stop before unloading', 'warn', 2200);
      return false;
    }
    s.unloading = true;
    s.craneBusy = true;
    s.unloadProgress = 0;
    this.ui.toast(`Unloading · about ${s.unloadDuration ?? 6} s`, 'info', 3000);
    this.ui.updateShuntPanel?.(this.shuntPanelData());
    return true;
  }

  connectBrakeHose() {
    const s = this.shuntState;
    if (!s || s.phase !== 'hose') return false;
    s.hoseConnected = true;
    s.phase = 'pull';
    s.phaseStarted = this.clockElapsed;
    this.audio.chime();
    this.ui.toast('Hose connected · R for reverse, then W to pull out 35 m', 'good', 4400);
    this.ui.updateShuntPanel?.(this.shuntPanelData());
    return true;
  }

  toggleWipers() {
    const on = this.train.setWipers(!this.train.wipersOn);
    this.ui.toast(`Wipers ${on ? 'on' : 'off'}${!this.rainMode ? ' · no rain now' : ''}`, 'info', 2200);
    return on;
  }

  inspectStation(index) {
    const station = this.route.stations[index];
    if (!station) return null;
    const distance = this.route.ahead(this.train.state.s, station.stopS);
    const isTarget = this.targetStation?.index === index;
    const scheduled = isTarget && this.targetArrival != null ? formatClock(this.clockBase + this.targetArrival) : '—';
    const data = {
      index,
      name: station.name,
      en: station.en,
      distanceKm: distance / 1000,
      isTarget,
      scheduled,
      limit: this.route.limitAt(station.stopS),
    };
    this.ui.showStationInfo?.(data);
    return data;
  }

  setNotchDirect(kind, value) {
    const notch = Math.max(0, Math.round(Number(value) || 0));
    if (this.train.state.emergency) {
      this.ui.toast('Emergency brake is on · power and brake are locked', 'warn', 2200);
      return false;
    }
    if (kind === 'traction') {
      if (this.train.state.doorsOpen) {
        this.notifyInterlock();
        return false;
      }
      this.train.changeTraction(notch - this.train.state.tractionNotch);
    } else if (kind === 'brake') {
      this.train.changeBrake(notch - this.train.state.brakeNotch);
    } else {
      return false;
    }
    this.updateHud(this.signalStates());
    return true;
  }

  cabSwitchState() {
    return {
      headlights: this.train.headlightsOn,
      wipers: this.train.wipersOn,
      cabLight: (this.train.cabLightLevel ?? 2) > 0,
      pantograph: this.train.pantographOn !== false,
    };
  }

  contextTip() {
    if (this.mode === 'doors') {
      return this.train.state.doorsOpen
        ? 'People are boarding. Close the doors with T when the time is up.'
        : 'Doors closed. When the signal clears, add power with W.';
    }
    if (this.mode !== 'running') return 'Once you are moving, the Tip button gives advice for your speed, signals and next station.';
    const st = this.train.state;
    if (st.emergency) return 'The emergency brake is on. Stop, then press Space again to release it.';
    if (st.v > this.route.limitAt(st.s) + 3) return 'Too fast. Take off power or brake down to the limit.';
    const target = this.targetStation;
    if (target) {
      const distance = this.route.ahead(st.s, target.stopS);
      if (distance < 80) return `${target.name} mark in ${Math.max(0, Math.round(distance))} m. Brake lightly and line up.`;
      if (distance < 300) return `${target.name} ahead. Think about your braking distance and watch for the mark.`;
    }
    if (st.v < 0.2) return 'Stopped. Add power with W. At stations, open the doors with T.';
    return 'Keep to the limit and watch for signals and new limits.';
  }

  showTip() {
    const tip = this.contextTip();
    this.ui.toast(`Tip · ${tip}`, 'info', 3400);
    return tip;
  }

  handleCabSwitch(action) {
    if (action === 'headlights') this.toggleHeadlights();
    else if (action === 'wipers') this.toggleWipers();
    else if (action === 'cabLight') this.cycleCabLight();
    else if (action === 'pantograph') this.togglePantograph();
    else if (action === 'tip') this.showTip();
    this.ui.setCabSwitches?.(this.cabSwitchState());
    return this.cabSwitchState();
  }

  togglePantograph() {
    if (this.mode !== 'running' && this.mode !== 'doors') return false;
    const on = this.train.setPantograph(!this.train.pantographOn);
    if (!on) {
      this.train.changeTraction(-8);
      this.ui.toast('Pantograph down · no power', 'warn', 2800);
    } else {
      this.ui.toast('Pantograph up · power ready', 'good', 2400);
    }
    return on;
  }

  cycleCabLight() {
    const level = this.train.cycleCabLight();
    const labels = ['Close', 'dim', 'bright'];
    this.ui.toast(`Cab light · ${labels[level]}`, 'info', 1800);
    return level;
  }

  toggleHeadlights() {
    const on = this.train.setHeadlights(!this.train.headlightsOn);
    this.ui.toast(`Headlights ${on ? 'on' : 'off'}`, 'info', 1800);
    return on;
  }

  recoverFault() {
    if (this.mode !== 'running' && this.mode !== 'doors') return false;
    const now = this.clockElapsed;
    if (now < (this.tractionCutUntil ?? 0) || now < (this.derateUntil ?? 0)) {
      this.tractionCutUntil = 0;
      this.derateUntil = 0;
      this.train.tractionFactor = 1;
      this.audio?.chime?.();
      this.ui.toast('Power fault reset · back to normal', 'good', 3200);
      this.updateHud(this.signalStates());
      return true;
    }
    if ((this.doorCapacityPenalty ?? 0) > 0 && this.mode === 'doors') {
      this.clockElapsed += 8;
      this.dwellTime += 8;
      this.doorCapacityPenalty = 0;
      this.audio?.chime?.();
      this.ui.toast('Door reset · full room again (+8 s)', 'good', 3400);
      this.showDoorsPanel();
      return true;
    }
    this.ui.toast('Nothing to reset', 'info', 2200);
    return false;
  }

  shuntAction() {
    const s = this.shuntState;
    if (!s) return false;
    if (s.phase === 'hose') return this.connectBrakeHose();
    if (s.phase === 'uncouple') return this.uncoupleShunt();
    return false;
  }

  uncoupleShunt() {
    const s = this.shuntState;
    if (!s || s.phase !== 'uncouple') return false;
    s.completed = true;
    this.train.attachedMassKg = 0;
    this.finishShunt();
    return true;
  }

  finishShunt() {
    const s = this.shuntState;
    if (!s) return;
    this.train.attachedMassKg = 0;
    const elapsed = this.clockElapsed - s.startTime;
    const score = clamp(100 - s.impactPenalty - s.overspeedEvents * 14 - s.overspeedTime * 2 - Math.round((s.pushError ?? 0) * 2 + (s.cargoDamage ?? 0) * 0.35 + (s.collisions ?? 0) * 10) - Math.max(0, elapsed - 240) * 0.18, 0, 100);
    let grade = 'D';
    let sub = 'Job done, but bumps, speed or time could be better.';
    if (score >= 92) { grade = 'S'; sub = 'A clean job: gentle coupling, steady push, brake test first time.'; }
    else if (score >= 82) { grade = 'A'; sub = 'Smooth shunting with good control of bumps and time.'; }
    else if (score >= 70) { grade = 'B'; sub = 'Done. Couple and push a little more gently.'; }
    else if (score >= 55) { grade = 'C'; sub = 'Done. Watch your speed and the coupler.'; }
    if ((s.cargoDamage ?? 0) > 0) sub += ` ${Math.round(s.cargoDamage)}% of the cargo damaged.`;
    if ((s.pushError ?? 0) > 1) sub += ` ${s.pushError.toFixed(1)} m off the mark.`;
    const cargoCondition = Math.max(0, 100 - Math.round((s.cargoDamage ?? 0) + (s.collisions ?? 0) * 15));
    const contract = s.freightContract ?? { label: 'Safe delivery', bonus: 120, penalty: 40 };
    const contractMet = (s.cargoDamage ?? 0) <= (s.cargo?.damageLimit ?? 10) && elapsed <= 240;
    const contractBonus = contractMet ? contract.bonus : -contract.penalty;
    sub += contractMet
      ? ` Freight contract met +¥${contractBonus}.`
      : ` Freight contract missed (damage ${100 - cargoCondition}%, ${Math.round(elapsed)} s) · ¥${Math.abs(contractBonus)}.`;
    if (s.loaded) sub += ` Loaded +¥${s.loadingBonus ?? 80}.`;
    if (s.unloaded) sub += ` Delivered +¥${s.unloadingBonus ?? 120}.`;
    const boardKey = this.specialTier ? `special-${this.specialTier}` : 'shunt';
    this.recordLeaderboard({ key: boardKey, score, max: 100, grade, label: LEADERBOARD_LABELS[boardKey] ?? 'Yard Shunting' });
    this.unlockAchievement('shunter');
    if (contractMet) this.unlockAchievement('freight_delivery');
    this.mode = 'results';
    this.sessionShuntResult = { score: Math.round(score), elapsed };
    const energyUsed = Math.max(0, this.train.state.energyKwh - this.train.state.regenKwh);
    const rankBefore = this.rankInfo();
    const rankBonus = 1 + Math.max(0, rankBefore.level - 1) * 0.05;
    const payout = Math.max(0, Math.round((160 + score * 2.4) * rankBonus) + contractBonus);
    const xp = Math.round(25 + score * 0.8);
    this.career.credits += payout;
    this.career.xp += xp;
    this.career.services += 1;
    this.career.wear = clamp((this.career.wear ?? 0) + Math.round((s.cargoDamage ?? 0) * 0.15 + (s.collisions ?? 0) * 5 + s.impactPenalty * 0.2), 0, 100);
    this.saveCareer();
    const rankAfter = this.rankInfo();
    this.ui.setCareerButton?.(this.careerUiData());
    const career = {
      payout,
      xp,
      credits: this.career.credits,
      level: rankAfter.level,
      rank: rankAfter.title,
      rankBonus,
      failed: false,
      freight: true,
      freightContract: { met: contractMet, bonus: contractBonus, label: contract.label, condition: cargoCondition },
      shift: null,
    };
    this.audio.playCue?.(grade === 'D' || grade === 'C' ? 'akiyama_result_fail.mp3' : 'akiyama_result_success.mp3');
    this.ui.showShuntPanel?.(false);
    this.world.setShuntWagon?.(false);
    this.ui.hideDoors();
    this.ui.showResults({
      grade,
      sub,
      incidents: [],
      stop: `${s.couplingSpeed.toFixed(2)} m/s`,      punc: `${Math.round(elapsed)} s`,
      speed: `Too fast ${s.overspeedEvents} times`,
      comfort: s.brakeHold >= 3 ? 'Passed' : 'Not finished',
      passenger: '—',
      score: `${Math.round(score)} / 100`,
      energy: `${energyUsed.toFixed(0)} kWh`,
      scenario: this.specialTier === 'night-fog' ? 'Gold special · Night fog rescue' : this.specialTier === 'storm' ? 'Gold special · Storm rush hour' : this.scenario.name,
      career,
    });
    this.audio.horn(false);
    this.clearSave();
    this.ui.setContinueAvailable?.(false);
  }

  restart() {
    this.ui.hideResults();
    this.ui.hidePause();
    const campaign = this.campaignLevel ? { level: this.campaignLevel, index: this.campaignIndex } : null;
    this.startGame({ campaign });
  }

  debugStartAt(index = 1, speedKmh = 0) {
    this.startGame();
    const station = this.route.stations[((index % this.route.stations.length) + this.route.stations.length) % this.route.stations.length];
    this.train.reset({ s: station.stopS, doorsOpen: false, speed: speedKmh / 3.6 });
    this.mode = 'running';
    this.initialDoors = false;
    this.arrivedThisStop = null;
    this.dwellTime = 0;
    const seqPos = this.stopSequence.indexOf(station.index);
    if (seqPos >= 0 && seqPos < this.stopSequence.length - 1) {
      this.stopCursor = seqPos + 1;
      this.targetIndex = this.stopSequence[this.stopCursor];
    } else {
      this.stopCursor = 0;
      this.targetIndex = this.stopSequence[0];
    }
    this.targetStation = this.route.stations[this.targetIndex];
    this.targetArrival = this.clockElapsed + this.route.ahead(station.stopS, this.targetStation.stopS) / (this.targetAverageKmh / 3.6);
    this.approachAnnounced = false;
    this.stopCueStage = 0;
    this.ui.hideDoors();
    this.ui.showDepartHint(false);
    return station.name;
  }

  toMenu() {
    this.audio.setMusicTrack?.('menu');
    this.ui.hideIncident?.();
    this.shuntState = null;
    this.aiTrain = null;
    this.world.setShuntWagon?.(false);
    this.world.setAITrain?.(false);
    this.ui.hideShuntPanel?.();
    this.ui.hideDispatchConsole?.();
    this.ui.hideCustom?.();
    if (this.mode === 'running' || this.mode === 'doors' || this.mode === 'paused') this.saveGame();
    this.mode = 'menu';
    this.ui.showMenu();
    this.ui.hidePause();
    this.ui.hideResults();
    this.ui.hideDoors();
    this.ui.showDepartHint(false);
    this.ui.clearToasts();
    this.ui.clearAnnouncement();
    this.audio.horn(false);
    this.audio.stopAnnouncement?.();
    this.train.reset({ s: this.route.stations[0].stopS, doorsOpen: false, speed: 0 });
    this.clockElapsed = 0;
    this.targetIndex = 1;
    this.targetStation = this.route.stations[1];
    this.targetArrival = null;
    this.stationResults = [];
    this.incidentHistory = [];
    this.apologyBonus = 0;
    this.apologyCooldownUntil = 0;
    this.totalScore = 0;
    this.ui.setBestScore(this.bestScore());
    this.ui.setCareerButton?.(this.careerUiData());
    this.ui.setContinueAvailable?.(this.hasSave());
  }

  pause() {
    if (this.mode !== 'running' && this.mode !== 'doors') return;
    this.prevMode = this.mode;
    this.mode = 'paused';
    this.audio.horn(false);
    this.audio.stopAnnouncement?.();
    this.audio.setMuted?.(this.muted);
    this.ui.showPause();
    this.saveGame();
  }

  resume() {
    if (this.mode !== 'paused') return;
    this.mode = this.prevMode;
    this.ui.hidePause();
    this.ui.hideHelp();
  }

  toggleWeather() {
    this.fogMode = false;
    this.rainMode = !this.rainMode;
    this.world.setWeather(this.rainMode);
    this.world.setNightMode?.(!!this.scenario.night);
    this.world.setFogMode?.(false);
    this.world.setClock?.(this.clockBase / 3600);
    this.train.setRainMode(this.rainMode);
    this.train.setNightMode?.(!!this.scenario.night);
    this.train.setFogMode?.(false);
    this.audio.setRain(this.rainMode ? 1 : 0);
    this.audio.setMusicTrack?.(this.rainMode ? 'rain' : this.scenario?.night ? 'night' : 'day');
    this.ui.setWeatherLabel(this.rainMode ? 'rain' : false);
    try { localStorage.setItem('akiyama-rain', this.rainMode ? '1' : '0'); } catch {}
    this.ui.toast(this.rainMode ? 'Rain is starting · allow for wet rails' : 'The rain has stopped', this.rainMode ? 'warn' : 'good', 2800);
  }

  toggleSound() {
    this.muted = !this.muted;
    this.audio.setMuted(this.muted);
    this.ui.setSoundLabel(this.muted);
    try { localStorage.setItem('akiyama-muted', this.muted ? '1' : '0'); } catch {}
  }

  openCodex() {
    const entries = this.codexEntries().map((entry) => ({ ...entry, unlocked: this.codex?.has(entry.id) ?? false }));
    this.ui.openCodex({ entries });
    this.saveCodex();
  }

  selectScenario(id) {
    const scenario = SCENARIOS[id];
    if (!scenario) return;
    this.scenario = scenario;
    this.scenarioId = scenario.id;
    this.stopSequence = scenario.stops;
    this.stopCursor = 0;
    this.targetAverageKmh = ROUTE.targetAverageKmh * scenario.speedFactor;
    this.targetIndex = scenario.stops[0];
    this.targetStation = this.route.stations[this.targetIndex];
    this.rainMode = !!scenario.rain;
    this.fogMode = !!scenario.fog;
    this.clockBase = scenario.clockBase ?? 16 * 3600 + 20 * 60;
    this.world.setWeather(this.rainMode);
    this.world.setNightMode?.(!!this.scenario.night);
    this.world.setFogMode?.(!!this.scenario.fog);
    this.world.setClock?.(this.clockBase / 3600);
    this.train.setRainMode(this.rainMode);
    this.train.setNightMode?.(!!this.scenario.night);
    this.train.setFogMode?.(!!this.scenario.fog);
    this.ui.setWeatherLabel(this.rainMode ? 'rain' : this.fogMode ? 'fog' : false);
    this.ui.setScenario(scenario.id);
    this.shuntState = null;
    this.aiTrain = null;
    this.world.setAITrain?.(false);
    this.world.setShuntWagon?.(false);
    this.ui.hideShuntPanel?.();
    this.ui.setBestScore(this.bestScore());
    try { localStorage.setItem('akiyama-scenario', scenario.id); } catch { /* ignore */ }
  }

  setVolume(key, value) {
    if (!(key in this.volumeLevels)) return;
    this.volumeLevels[key] = Math.max(0, Math.min(1, value));
    this.applyVolumes();
    try { localStorage.setItem('akiyama-volumes', JSON.stringify(this.volumeLevels)); } catch { /* ignore */ }
  }

  applyVolumes() {
    const { master, music, voice } = this.volumeLevels;
    this.audio.setVolume?.(master);
    this.audio.setMusicVolume?.(music);
    this.audio.setVoiceVolume?.(voice);
    this.ui.setVolumeValues?.({ master, music, voice });
  }

  scheduleAnnouncement(text, delay = 0, file = null) {
    if (this.announceTimer) clearTimeout(this.announceTimer);
    const fire = () => {
      if (this.mode !== 'running' && this.mode !== 'doors') return;
      this.ui.announce?.(text);
      if (file) this.audio.playAnnouncement?.(file, text);
      else this.audio.speak?.(text);
    };
    if (delay > 0) this.announceTimer = setTimeout(fire, delay);
    else fire();
  }

  cycleQuality() {
    const order = ['high', 'balanced', 'low'];
    const current = this.quality ?? 'high';
    const next = order[(order.indexOf(current) + 1) % order.length];
    try { localStorage.setItem('akiyama-quality', next); } catch {}
    window.location.reload();
  }

  setHorn(on) {
    if (this.mode !== 'running' && this.mode !== 'doors') on = false;
    this.audio.horn(on);
  }

  cycleReverser() {
    if (!this.shuntState) {
      this.ui.toast('Direction is locked in passenger service', 'warn', 2800);
      return this.train.state.reverser;
    }
    const reverser = this.train.cycleReverser();
    this.ui.toast(`Direction: ${reverser > 0 ? 'Forward' : reverser < 0 ? 'Reverse · side view' : 'Neutral'}`, 'info', 1800);
    return reverser;
  }

  handleTouchAction(action) {
    if (this.mode === 'paused') return;
    if ((action === 'tractionUp' || action === 'tractionDown') && this.train.state.doorsOpen) {
      this.notifyInterlock();
    }
    switch (action) {
      case 'tractionUp':
        if (this.train.state.emergency && this.train.state.v < 0.35) {
          this.train.state.emergency = false;
          this.train.state.brakeNotch = 0;
          this.ui.toast?.('Emergency brake released · add power gently', 'info', 2600);
        }
        this.train.changeTraction(1);
        break;
      case 'tractionDown': this.train.changeTraction(-1); break;
      case 'brakeUp': this.train.changeBrake(1); break;
      case 'brakeDown': this.train.changeBrake(-1); break;
      case 'emergency': this.applyEmergency(); break;
      case 'door': this.toggleDoors(); break;
      case 'reverser': this.cycleReverser(); break;
      case 'horn': this.setHorn(true); break;
      default: break;
    }
  }

  notifyInterlock() {
    const now = performance.now();
    if (now - this.lastInterlockAt < 2600) return;
    this.lastInterlockAt = now;
    this.ui.toast('Doors open · close them first (T)', 'warn', 2800);
  }

  applyEmergency() {
    const result = this.train.toggleEmergency();
    if (result === 'apply') {
      this.emergencyCount += 1;
      this.audio.emergencyHiss();
      this.ui.toast('Emergency brake on', 'bad', 3500);
    } else if (result === 'release') {
      this.ui.toast('Emergency brake released · brake notch held', 'warn', 2600);
    } else {
      this.ui.toast('The train must stop before the emergency brake can be released', 'bad', 2800);
    }
  }

  toggleDoors() {
    if (this.mode !== 'doors') {
      if (this.mode === 'running' && this.train.speedMs < 0.2) {
        this.ui.toast('Stop on the mark to open the doors', 'warn', 2600);
      }
      return;
    }
    if (!this.train.state.doorsOpen) {
      if (this.arrivedThisStop) {
        this.train.setDoors(true);
        this.doorReleaseAt = null;
        this.audio.doorSound?.(true);
        this.showDoorsPanel();
      }
      return;
    }
    if (this.dwellTime < this.doorsMinDwell) {
      this.ui.toast(`Please wait for passengers (${Math.ceil(this.doorsMinDwell - this.dwellTime)} s more)`, 'warn', 2400);
      return;
    }
    if (this.clockElapsed < (this.doorObstructionCooldown ?? 0)) {
      this.ui.toast('Clearing the doors · one moment', 'warn', 2200);
      return;
    }
    this.closeDoorsAndDepart();
  }

  checkDoorObstruction() {
    if (window.__AKIYAMA_QA__) return false;
    if (this.clockElapsed < (this.doorObstructionCooldown ?? 0)) return false;
    const arrived = this.arrivedThisStop;
    if (!arrived) return false;
    const crowd = (arrived.boarding ?? 0) + (arrived.leftBehind ?? 0) + (arrived.alighting ?? 0) * 0.5;
    const chance = clamp(0.02 + crowd * 0.0012 + (this.rainMode ? 0.02 : 0) + (arrived.alignFactor < 0.9 ? 0.03 : 0), 0.02, 0.16);
    if (Math.random() >= chance) return false;
    return this.triggerDoorObstruction();
  }

  triggerDoorObstruction() {
    if (this.mode !== 'doors' || !this.train.state.doorsOpen) return false;
    this.clockElapsed += 5;
    this.dwellTime += 5;
    this.doorObstructionCooldown = this.clockElapsed + 4;
    this.doorObstructions = (this.doorObstructions ?? 0) + 1;
    this.incidentPenalty = (this.incidentPenalty ?? 0) + 3;
    this.incidentSatisfactionPenalty = (this.incidentSatisfactionPenalty ?? 0) + 4;
    this.train.setDoors(true);
    this.audio.alertBeep?.();
    this.ui.toast('Something is caught in the doors · they opened again, close them once more', 'bad', 4200);
    this.showDoorsPanel();
    return true;
  }

  showDoorsPanel() {
    const arrived = this.arrivedThisStop;
    if (!arrived) return;
    const absErr = Math.abs(arrived.stopError);
    const badge = arrived.initial
      ? 'the first station'
      : labelFromTable(absErr, TUNING.scoring.stop, 'maxError');
    const badgeKind = arrived.initial ? 'good' : absErr <= 2 ? 'good' : absErr <= 5 ? 'warn' : 'bad';
    const canClose = this.dwellTime >= this.doorsMinDwell;
    this.ui.showDoors({
      stationName: arrived.station.name,
      badge,
      badgeKind,
      stopError: arrived.stopError,
      punc: arrived.punc ?? 0,
      dwell: this.dwellTime,
      boarding: arrived.boarding ?? 0,
      alighting: arrived.alighting ?? 0,
      leftBehind: arrived.leftBehind ?? 0,
      satisfaction: arrived.satisfaction ?? 0,
      comfortPenalty: arrived.comfortPenalty ?? 0,
      alignFactor: arrived.alignFactor ?? 1,
      assistExtra: arrived.assistExtra ?? 0,
      onboard: this.onboardPassengers,
      minDwell: arrived.minDwell ?? this.doorsMinDwell,
      doorsOpen: this.train.state.doorsOpen,
      canClose,
      remaining: Math.max(0, this.doorsMinDwell - this.dwellTime),
      overstay: Math.max(0, this.dwellTime - this.doorsMinDwell - 15),
      note: this.dwellNote(),
    });
  }

  dwellNote() {
    if (this.clockElapsed < (this.doorObstructionCooldown ?? 0)) return 'Doors blocked · one moment, then close them';
    const align = this.arrivedThisStop?.alignFactor;
    if (!this.train.state.doorsOpen) {
      const limited = align !== undefined && align < 0.9 ? ` · fewer can board (${Math.round(align * 100)}%)` : '';
      return `Stopped · doors releasing, T opens them (automatic in 1.6 s)${limited}`;
    }
    if (align !== undefined && align < 0.9) {
      return `Off the mark · some doors miss the platform, fewer can board (${Math.round(align * 100)}%)`;
    }
    if (this.arrivedThisStop?.initial) {
      return this.dwellTime < this.doorsMinDwell
        ? 'First station · passengers are boarding…'
        : 'Everyone is aboard. Close the doors to go.';
    }
    if (this.arrivedThisStop?.assistExtra > 0) {
      return `Helping a passenger aboard · ${this.arrivedThisStop.assistExtra} s longer${this.rainMode ? ' · slower in the rain' : ''}`;
    }
    const arrived = this.arrivedThisStop;
    const flow = arrived ? `On ${arrived.boarding ?? 0} · off ${arrived.alighting ?? 0}` : '';
    const overstay = this.dwellTime - this.doorsMinDwell - 15;
    if (overstay > 0) return `${flow} · doors open too long, control is waiting (+${Math.round(overstay)} s)`;
    if (this.dwellTime < this.doorsMinDwell) {
      return `${flow} · ${Math.ceil(this.doorsMinDwell - this.dwellTime)} s more`;
    }
    return `${flow} · boarding done, T closes the doors.`;
  }

  closeDoorsAndDepart() {
    const arrived = this.arrivedThisStop;
    if (!arrived) return;
    if (this.checkDoorObstruction()) return;
    const overstay = Math.max(0, this.dwellTime - this.doorsMinDwell - 15);
    if (overstay > 0) {
      const penalty = Math.min(8, Math.ceil(overstay / 5));
      this.incidentPenalty = (this.incidentPenalty ?? 0) + penalty;
      this.dwellOverruns = (this.dwellOverruns ?? 0) + 1;
      this.ui.toast(`Doors open too long · ${penalty} point fine`, 'warn', 3200);
    }
    this.train.setDoors(false);
    this.doorReleaseAt = null;
    this.audio.chime();
    this.ui.hideDoors();
    this.ui.showDepartHint(true);
    setTimeout(() => this.ui.showDepartHint(false), 2600);

    if (arrived.final) {
      this.finishLap();
      return;
    }

    this.stopCursor += 1;
    this.targetIndex = this.stopSequence[this.stopCursor] ?? 0;
    this.targetStation = this.route.stations[this.targetIndex];
    this.mode = 'running';
    this.dwellTime = 0;
    this.initialDoors = false;
    this.arrivedThisStop = null;
    this.overspeedEvents = 0;
    this.overspeedTime = 0;
    this.overspeedActive = false;
    this.overspeedEpisode = false;
    this.emergencyCount = 0;
    this.maxBrakeDecel = 0;
    this.doorsMinDwell = 6;
    this.train.resetOverspeed();

    this.targetArrival = this.scheduleBase != null && this.scheduleArrivals?.[this.stopCursor] != null
      ? this.scheduleBase + this.scheduleArrivals[this.stopCursor]
      : null;
    this.lastGuide = null;
    this.approachAnnounced = false;
    this.stopCueStage = 0;
    this.ui.toast(`Doors closed · next ${this.targetStation.name}`, 'good', 2800);
    const departFile = this.scenario.custom ? null : (this.scenario.departFiles?.[arrived.station.index] ?? `pa_depart_${arrived.station.index}`);
    const expressPrefix = this.scenarioId === 'express' ? 'Doors closed. The express is about to depart.' : 'Doors closed. The train is about to depart.';
    this.scheduleAnnouncement(`${expressPrefix} The next station is ${this.targetStation.name}.`, 650, departFile);
  }

  arriveAtTarget() {
    if (this.targetStation?.key) this.unlockCodex(`station-${this.targetStation.key}`);
    const station = this.targetStation;
    const stopError = this.route.signedDelta(this.train.state.s, station.stopS);
    const scheduled = this.targetArrival;
    const punc = scheduled != null ? this.clockElapsed - scheduled : 0;
    const absErr = Math.abs(stopError);
    const absPunc = Math.abs(punc);
    const stopScore = Number.isFinite(scoreFromTable(absErr, TUNING.scoring.stop, 'maxError'))
      ? scoreFromTable(absErr, TUNING.scoring.stop, 'maxError') : 0;
    const puncScore = Number.isFinite(scoreFromTable(absPunc, TUNING.scoring.punctuality, 'maxDelta'))
      ? scoreFromTable(absPunc, TUNING.scoring.punctuality, 'maxDelta') : 0;
    const penalties =
      this.overspeedEvents * TUNING.scoring.overspeedEventPenalty +
      Math.min(30, this.overspeedTime * 3) +
      (this.emergencyCount > 0 ? TUNING.scoring.emergencyPenalty : 0);
    const demandFactor = this.scenario.demandFactor ?? 1;
    const baseDemand = STATION_BASE_DEMAND[station.key] ?? 50;
    const weatherFactor = this.rainMode ? 0.9 : 1;
    const carry = this.stopCursor === 0 ? (this.carryLeftBehind ?? 0) : 0;
    const waiting = Math.max(0, Math.round(baseDemand * demandFactor * weatherFactor * (this.specialDemandFactor ?? 1) * (0.78 + Math.random() * 0.44)) + carry);
    const alighting = Math.min(this.onboardPassengers, Math.round(this.onboardPassengers * (0.26 + Math.random() * 0.34)));
    const assistExtra = this.platformAssistExtra ?? ((!window.__AKIYAMA_QA__ && Math.random() < 0.1) ? 4 : 0);
    this.platformAssistExtra = 0;
    const rainBoardingFactor = this.rainMode ? 0.9 : 1;
    const capacity = Math.max(0, TRAIN_CAPACITY - (this.doorCapacityPenalty ?? 0));
    const space = Math.max(0, capacity - (this.onboardPassengers - alighting));
    const alignFactor = absErr <= 2.5 ? 1 : absErr <= 6 ? 0.9 : absErr <= 12 ? 0.7 : absErr <= 20 ? 0.45 : 0.2;
    const boarding = Math.min(waiting, Math.round(space * alignFactor * rainBoardingFactor));
    const leftBehind = waiting - boarding;
    const onboardAfter = this.onboardPassengers - alighting + boarding;
    const segmentJerk = this.train.state.maxJerk ?? 0;
    const comfortFactor = this.career.upgrades?.includes('suspension') ? 0.65 : 1;
    const comfortPenalty = clamp(Math.round(Math.max(0, segmentJerk - 2.0) * 2.2 * comfortFactor), 0, 15);
    this.comfortPenaltySum = (this.comfortPenaltySum ?? 0) + comfortPenalty;
    const apology = this.apologyBonus ?? 0;
    this.apologyBonus = 0;
    const satisfaction = clamp(Math.round(
      100 - absErr * 2.6 - leftBehind * 0.28 - Math.max(0, onboardAfter - 420) * 0.07 - (this.rainMode ? 2 : 0) - (this.incidentSatisfactionPenalty ?? 0) - comfortPenalty + apology
    ), 0, 100);
    this.incidentSatisfactionPenalty = 0;
    const minDwell = clamp(6 + boarding * 0.055 + alighting * 0.035 + leftBehind * 0.12 + (this.rainMode ? 3 : 0) + assistExtra + (absErr > 5 ? 2 : 0), 6, 34);
    this.onboardPassengers = onboardAfter;
    this.train.setPassengerLoad(onboardAfter);
    this.train.resetComfortMetrics();
    this.world.setAlightingDemand?.(station.index, alighting);
    this.passengersServed += boarding;
    const passengerScore = satisfaction;
    const cleanCombo = absErr <= 1.2 && absPunc <= 45 &&
      this.overspeedEvents === (this.comboOverspeed ?? 0) &&
      this.emergencyCount === (this.comboEmergency ?? 0);
    this.combo = cleanCombo ? (this.combo ?? 0) + 1 : 0;
    this.bestCombo = Math.max(this.bestCombo ?? 0, this.combo);
    this.comboOverspeed = this.overspeedEvents;
    this.comboEmergency = this.emergencyCount;
    if (cleanCombo) this.recordDaily('cleanStops', 1);
    const comboBonus = Math.min(15, Math.max(0, this.combo - 1) * 3);
    let stationScore = clamp(
      (Number.isFinite(stopScore) ? stopScore : 0) * 0.35 +
      (Number.isFinite(puncScore) ? puncScore : 0) * 0.35 +
      passengerScore * 0.30 -
      (Number.isFinite(penalties) ? penalties : 0) +
      comboBonus,
      0, 100
    );

    const final = this.stopCursor >= this.stopSequence.length - 1;
    const result = {
      station,
      initial: false,
      final,
      stopError,
      punc,
      stopScore,
      puncScore,
      penalties,
      score: stationScore,
      combo: this.combo,
      overspeedEvents: this.overspeedEvents,
      overspeedTime: this.overspeedTime,
      emergencyCount: this.emergencyCount,
      boarding,
      alighting,
      leftBehind,
      onboardAfter,
      satisfaction,
      alignFactor,
      rainBoardingFactor,
      assistExtra,
      comfortPenalty,
      segmentJerk,
      minDwell,
    };
    this.stationResults.push(result);
    this.totalScore += stationScore;
    if (absErr <= 0.5) this.unlockAchievement('perfect_stop');
    this.recordStationMedal(station.key, absErr);
    this.arrivalDelta = punc;
    this.arrivedThisStop = result;
    this.dwellTime = 0;
    this.doorsMinDwell = minDwell;
    this.train.setDoors(false);
    this.doorReleaseAt = this.clockElapsed + 1.6;
    this.audio.chime();
    this.mode = 'doors';
    this.approachAnnounced = false;
    this.stopCueStage = 0;
    this.showDoorsPanel();
    this.scheduleAnnouncement(`This is ${station.name}. Please leave by the doors on the left and mind the gap.`, 900, `pa_arrive_${station.index}`);
    const comboText = this.combo >= 2 ? ` · combo ×${this.combo}` : '';
    this.ui.toast(
      `Stop ${stopError >= 0 ? '+' : ''}${stopError.toFixed(1)} m · time ${punc >= 0 ? '+' : ''}${Math.round(punc)} s · ${Math.round(stationScore)} points${comboText}`,
      absErr <= 2 && absPunc <= 20 ? 'good' : absErr <= 5 ? 'warn' : 'bad',
      4200
    );
    this.leftBehindTotal = (this.leftBehindTotal ?? 0) + leftBehind;
    if (comfortPenalty > 0) {
      this.ui.toast(`Someone grumbles about the bumpy ride · comfort −${comfortPenalty}`, 'warn', 2800);
    }
    if (leftBehind > 0) {
      this.ui.toast(`${leftBehind} people could not board and will take the next train`, 'warn', 3200);
    }
    if (assistExtra > 0) {
      this.ui.toast(`Helping a passenger aboard · ${assistExtra} s longer`, 'info', 3200);
    }
    if (!final && !window.__AKIYAMA_QA__ && !this.incidentUsed && Math.random() < 0.5) {
      const stories = ['connection', 'wheelchair', 'railfan'];
      if (this.doorCapacityPenalty === 0) stories.push('door');
      const story = stories[Math.floor(Math.random() * stories.length)];
      this.triggerIncident(story);
    }
    if (carry > 0) {
      this.carryLeftBehind = 0;
      this.career.carryLeftBehind = 0;
      this.saveCareer();
      this.ui.toast(`${carry} people from the last run have joined this one`, 'good', 3200);
    }
    if (final) {
      this.ui.toast(`${this.scenario.name} complete · adding up`, 'good', 2600);
      setTimeout(() => this.finishLap(), 1200);
    }
  }

  missTarget(reason = 'Missed the mark') {
    const station = this.targetStation;
    const final = this.stopCursor >= this.stopSequence.length - 1;
    this.stationResults.push({
      station,
      initial: false,
      final,
      missed: true,
      stopError: 0,
      punc: 0,
      stopScore: 0,
      puncScore: 0,
      penalties: TUNING.scoring.missedStopPenalty,
      score: 0,
    });
    this.ui.toast(`${station.name} ${reason} · 0 points`, 'bad', 4200);
    if (final) {
      this.finishLap();
      return;
    }
    this.stopCursor += 1;
    this.targetIndex = this.stopSequence[this.stopCursor] ?? 0;
    this.targetStation = this.route.stations[this.targetIndex];
    this.overspeedEvents = 0;
    this.overspeedTime = 0;
    this.emergencyCount = 0;
    this.targetArrival = this.scheduleBase != null && this.scheduleArrivals?.[this.stopCursor] != null
      ? this.scheduleBase + this.scheduleArrivals[this.stopCursor]
      : null;
    this.approachAnnounced = false;
    this.stopCueStage = 0;
  }

  finishLap() {
    if (this.mode === 'results') return;
    if (this.arrivedThisStop?.final) {
      this.ui.hideDoors();
    }
    const results = this.stationResults;
    if (!results.some((r) => r.final)) {
      // 没有正常到达终点，补一条
      results.push({
        station: this.route.stations[0],
        final: true,
        missed: true,
        stopScore: 0,
        puncScore: 0,
        score: 0,
        stopError: 0,
        punc: 0,
      });
    }
    const stopCount = Math.max(1, this.stopSequence.length);
    const count = stopCount;
    const stopAvg = results.reduce((a, r) => a + (Number.isFinite(r.stopScore) ? r.stopScore : 0), 0) / count;
    const puncAvg = results.reduce((a, r) => a + (Number.isFinite(r.puncScore) ? r.puncScore : 0), 0) / count;
    const overspeedEvents = results.reduce((a, r) => a + (r.overspeedEvents ?? 0), 0);
    const overspeedTime = results.reduce((a, r) => a + (r.overspeedTime ?? 0), 0);
    const emergencies = results.reduce((a, r) => a + (r.emergencyCount ?? 0), 0);
    const passengerAvg = results.reduce((a, r) => a + (Number.isFinite(r.satisfaction) ? r.satisfaction : 100), 0) / count;
    if (passengerAvg >= 95) this.unlockAchievement('passenger_star');
    const speedScore = clamp(100 - overspeedEvents * 9 - overspeedTime * 2, 0, 100);
    const comfort = clamp(100 - emergencies * 22 - Math.max(0, this.maxBrakeDecel - 1.1) * 80 - (this.comfortPenaltySum ?? 0) * 1.8, 0, 100);
    const sumScores = results.reduce((a, r) => a + (Number.isFinite(r.score) ? r.score : 0), 0);
    const scoreMax = stopCount * 100;
    const total = clamp((Number.isFinite(this.totalScore) ? this.totalScore : sumScores) - (this.incidentPenalty ?? 0), 0, scoreMax);
    const average = total / stopCount;
    let grade = 'D';
    let sub = 'A bit of a scramble. The next lap will go better.';
    if (average >= 94) { grade = 'S'; sub = 'Textbook driving: on time, smooth and exactly on the mark.'; }
    else if (average >= 85) { grade = 'A'; sub = 'Smooth and on time, like an old hand.'; }
    else if (average >= 72) { grade = 'B'; sub = 'Good overall. The stops could be a little tighter.'; }
    else if (average >= 58) { grade = 'C'; sub = 'Loop complete, but take the brakes and limits more calmly.'; }

    this.unlockAchievement('first_lap');
    if (this.scenarioId === 'weekly') this.unlockAchievement('weekly_champion');
    if (grade === 'S') this.unlockAchievement('s_grade');
    if (this.scenarioId === 'rain') this.unlockAchievement('rain_master');
    if (this.scenarioId === 'express') this.unlockAchievement('express');
    if (this.scenarioId === 'night') this.unlockAchievement('night_owl');
    if (emergencies === 0) this.unlockAchievement('no_emergency');
    const successful = results.filter((r) => !r.missed && Number.isFinite(r.stopError)).length;
    if (successful >= this.stopSequence.length) this.unlockAchievement('all_stops');
    const failed = results.some((r) => r.missed) || successful === 0;
    if (failed) sub = 'Not completed: a station was missed, so there is no pay.';
    if (!failed) {
      const boardKey = this.specialTier ? `special-${this.specialTier}` : this.scenarioId;
      this.recordLeaderboard({ key: boardKey, score: total, max: scoreMax, grade, label: LEADERBOARD_LABELS[boardKey] ?? this.scenario.name });
    }

    const energyUsed = Math.max(0, this.train.state.energyKwh - this.train.state.regenKwh);
    const metrics = { leftBehindTotal: this.leftBehindTotal ?? 0, emergencies, passengerAvg, puncAvg, overspeedEvents, comfort };
    const campaign = this.campaignLevel
      ? this.evaluateCampaign({ total, scoreMax, results, failed, puncAvg, passengerAvg, overspeedEvents, emergencies })
      : null;
    if (campaign) {
      this.lastCampaignResult = campaign;
      this.recordCampaignResult(campaign);
    }
    const contract = this.serviceContract;
    const contractMet = contract ? !!contract.check(metrics) : null;
    const contractBonus = contract ? (contractMet ? contract.bonus : -contract.penalty) : 0;
    const specialBonus = this.specialTier === 'night-fog' ? 320 : this.specialTier === 'storm' ? 180 : 0;
    const bestCombo = this.bestCombo ?? 0;
    const comboBonus = Math.min(300, Math.max(0, bestCombo - 1) * 30);
    if (comboBonus > 0) sub += ` Combo ×${bestCombo} · bonus +¥${comboBonus}.`;
    const career = this.awardCareer({ total, scoreMax, grade, passengerAvg, overspeedEvents, emergencies, energy: energyUsed, failed, leftBehindTotal: this.leftBehindTotal, dwellOverruns: this.dwellOverruns ?? 0, contractMet, contractLabel: contract?.label ?? null, contractBonus, specialBonus, specialTier: this.specialTier, comboBonus });
    if (!failed) {
      this.recordDaily('services', 1);
      this.recordDaily('credits', career.payout ?? 0);
    }
    this.audio.playCue?.(failed || grade === 'D' ? 'akiyama_result_fail.mp3' : 'akiyama_result_success.mp3');
    const best = this.bestScore();
    if (total > best) {
      const bestKey = this.specialTier ? `akiyama-best-special-${this.specialTier}` : (this.scenarioId === 'loop' ? 'akiyama-best' : `akiyama-best-${this.scenarioId}`);
      try { localStorage.setItem(bestKey, String(Math.round(total))); } catch { /* ignore */ }
      this.ui.toast('New best score!', 'good', 3200);
    }
    this.ui.setBestScore(Math.max(best, Math.round(total)));
    this.mode = 'results';
    this.clockElapsed = this.clockElapsed;
    this.ui.showResults({
      grade,
      sub,
      incidents: this.incidentHistory ?? [],
      stop: `${Math.round(stopAvg)} points`,
      punc: `${Math.round(puncAvg)} points`,
      speed: `${Math.round(speedScore)} points`,
      comfort: `${Math.round(comfort)} points`,
      passenger: `${Math.round(passengerAvg)} points${this.leftBehindTotal ? ` · ${this.leftBehindTotal} left behind` : ''}`,
      score: `${Math.round(total)} / ${scoreMax}`,
      energy: `${energyUsed.toFixed(0)} kWh`,
      scenario: this.specialTier === 'night-fog' ? 'Gold special · Night fog rescue' : this.specialTier === 'storm' ? 'Gold special · Storm rush hour' : this.scenario.name,
      career,
      campaign,
    });
    this.audio.horn(false);
    this.clearSave();
    this.ui.setContinueAvailable?.(false);
  }

  triggerIncident(type = null) {
    if (this.incidentUsed || this.incident) return false;
    if (this.mode !== 'running' && this.mode !== 'doors') return false;
    const keys = ['signal', 'traction', 'passenger', 'crossing', 'catenary'];
    if (this.rainMode) keys.push('slip');
    const key = type && INCIDENT_DEFS[type] ? type : keys[Math.floor(Math.random() * keys.length)];
    const def = INCIDENT_DEFS[key];
    this.incidentUsed = true;
    this.incident = { key, ...def, prevMode: this.mode };
    this.mode = 'incident';
    this.audio?.stopAnnouncement?.();
    this.audio?.alertBeep?.();
    this.ui.showIncident({ title: def.title, body: def.body, options: def.options });
    return true;
  }

  broadcastApology() {
    if (this.mode !== 'running' && this.mode !== 'doors') return false;
    const now = this.clockElapsed;
    if (now < (this.apologyCooldownUntil ?? 0)) {
      this.ui.toast(`You can speak again in ${Math.ceil(this.apologyCooldownUntil - now)} s`, 'warn', 2200);
      return false;
    }
    this.apologyCooldownUntil = now + 25;
    let reduced = 0;
    if ((this.incidentSatisfactionPenalty ?? 0) > 0) {
      reduced = Math.min(6, this.incidentSatisfactionPenalty);
      this.incidentSatisfactionPenalty -= reduced;
    }
    if (reduced === 0) this.apologyBonus = Math.max(this.apologyBonus ?? 0, 3);
    this.audio.beep?.(660, 0.12, 0.07);
    this.ui.toast(reduced
      ? `You apologise · passengers calm down (happiness +${reduced})`
      : 'You apologise · passengers settle (next stop +3)', 'good', 3000);
    this.updateHud(this.signalStates());
    return true;
  }

  requestRescue() {
    if (this.incident || this.incidentUsed) {
      this.ui.toast('This run\'s incident is done or under way', 'info', 2400);
      return false;
    }
    if (this.mode !== 'running' && this.mode !== 'doors') return false;
    if (this.train.state.v > 0.5) {
      this.ui.toast('Stop before calling for help', 'warn', 2600);
      return false;
    }
    const def = {
      key: 'rescue',
      title: 'Call for help · Control',
      body: 'The train has stopped. Try again, or send a rescue train?',
      options: [
        { label: 'Try again', detail: 'Cancel · happiness -3', delay: 0, penalty: 0, satisfaction: -3, result: 'Control notes a cancelled rescue.' },
        { label: 'Wait for the rescue train', detail: '90 s late · happiness -6', delay: 90, penalty: 0, satisfaction: -6, result: 'The rescue train is on its way. Wait 90 seconds.' },
      ],
    };
    this.incidentUsed = true;
    this.incident = { ...def, prevMode: this.mode };
    this.mode = 'incident';
    this.audio?.stopAnnouncement?.();
    this.audio?.alertBeep?.();
    this.ui.showIncident({ title: def.title, body: def.body, options: def.options });
    return true;
  }

  resolveIncident(index) {
    const incident = this.incident;
    if (!incident) return;
    const option = incident.options[index];
    if (!option) return;
    this.incident = null;
    this.mode = incident.prevMode === 'doors' ? 'doors' : 'running';
    this.ui.hideIncident();
    this.clockElapsed += option.delay ?? 0;
    this.incidentPenalty = (this.incidentPenalty ?? 0) + (option.penalty ?? 0);
    this.incidentSatisfactionPenalty = (this.incidentSatisfactionPenalty ?? 0) + (option.satisfaction ?? 0);
    if (option.derateSec) {
      this.derateUntil = this.clockElapsed + option.derateSec;
      this.train.tractionFactor = 0.65;
    }
    if (option.tractionCutSec) {
      this.tractionCutUntil = Math.max(this.tractionCutUntil ?? 0, this.clockElapsed + option.tractionCutSec);
      this.train.tractionFactor = 0;
    }
    if (option.speedLossKmh) {
      this.train.state.v = Math.max(0, this.train.state.v - option.speedLossKmh / 3.6);
    }
    if (option.capacityPenalty) {
      this.doorCapacityPenalty = Math.max(this.doorCapacityPenalty ?? 0, option.capacityPenalty);
    }
    if (option.limitKmh) {
      this.incidentSpeedLimit = option.limitKmh;
      this.incidentLimitUntil = this.clockElapsed + (option.limitSec ?? 60);
    }
    if (option.emergency && !this.train.state.emergency) {
      this.train.toggleEmergency();
      this.emergencyCount += 1;
      this.audio?.emergencyHiss?.();
    }
    if (incident.network && this.aiTrain) {
      if (option.aiAction === 'pass') {
        this.aiTrain.s = this.route.wrapS(this.train.state.s + 1100);
        this.aiTrain.speed = this.aiTrain.baseSpeed ?? 12;
        this.aiTrain.dwell = 0;
      } else {
        this.aiTrain.speed = 10;
      }
      this.world.setAITrain?.(true, this.aiTrain.s);
      this.networkWarningShown = false;
      this.networkCollision = false;
    }
    this.ui.toast(option.result ?? 'Understood, control.', option.danger ? 'warn' : 'good', 3600);
    this.incidentHistory.push({
      key: incident.key,
      title: incident.title,
      choice: option.label,
      result: option.result ?? '',
      delay: option.delay ?? 0,
      penalty: option.penalty ?? 0,
    });
    if (this.mode === 'doors') this.showDoorsPanel();
    this.updateHud(this.signalStates());
  }

  effectiveLimit() {
    if (this.shuntState) return 15;
    const routeLimit = this.route.limitAt(this.train.state.s);
    if (this.clockElapsed < (this.incidentLimitUntil ?? 0) && this.incidentSpeedLimit > 0) {
      return Math.min(routeLimit, this.incidentSpeedLimit);
    }
    return routeLimit;
  }

  buildSchedule() {
    const schedule = [];
    let t = 0;
    let currentS = this.route.stations[this.scenario?.startIndex ?? 0]?.stopS ?? this.route.stations[0].stopS;
    const avg = this.targetAverageKmh / 3.6;
    const plannedDwell = 18;
    // 真实列车从静止起步、进站制动都需要时间；给每段时刻加 40% 运行缓冲 + 10 s
    const paceBuffer = 1.4;
    const stopBuffer = 10;
    for (const index of this.stopSequence) {
      const station = this.route.stations[index];
      if (!station) continue;
      t += (this.route.ahead(currentS, station.stopS) / avg) * paceBuffer + stopBuffer;
      schedule.push(t);
      t += plannedDwell;
      currentS = station.stopS;
    }
    return schedule;
  }

  loadAchievements() {
    try {
      const raw = JSON.parse(localStorage.getItem('akiyama-achievements') || '[]');
      return new Set(Array.isArray(raw) ? raw.filter((id) => id in ACHIEVEMENTS) : []);
    } catch {
      return new Set();
    }
  }

  codexEntries() {
    const stations = this.route.stations.map((station) => ({
      id: `station-${station.key}`, tag: 'STATION', title: `${station.name} · ${station.en}`,
      desc: 'A station on the Akiyama Loop.', hint: `Make a stop at ${station.name}.`,
    }));
    return [...CODEX_ENTRIES, ...stations];
  }

  loadStationMedals() {
    try {
      const raw = JSON.parse(localStorage.getItem('akiyama-station-medals') || '{}');
      return raw && typeof raw === 'object' ? raw : {};
    } catch {
      return {};
    }
  }

  dailyKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  yesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  dailyResetText() {
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    const minutes = Math.max(0, Math.round((next - now) / 60000));
    const hours = Math.floor(minutes / 60);
    return hours > 0 ? `New in ${hours} h ${minutes % 60} min` : `New in ${minutes} min`;
  }

  weeklyResetText() {
    const now = new Date();
    const day = now.getDay() || 7;
    const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (8 - day));
    const minutes = Math.max(0, Math.round((next - now) / 60000));
    const days = Math.floor(minutes / 1440);
    const hours = Math.floor((minutes % 1440) / 60);
    return days > 0 ? `New in ${days} d ${hours} h` : `New in ${hours} h`;
  }

  loadDailyStreak() {
    try {
      const raw = JSON.parse(localStorage.getItem('akiyama-goal-streak') || 'null');
      if (!raw || typeof raw.date !== 'string' || !Number.isFinite(raw.count) || raw.count < 0) return { date: null, count: 0 };
      return { date: raw.date, count: Math.floor(raw.count) };
    } catch {
      return { date: null, count: 0 };
    }
  }

  loadStreakRewards() {
    try {
      const raw = JSON.parse(localStorage.getItem('akiyama-goal-streak-rewards') || '[]');
      return new Set(Array.isArray(raw) ? raw.map(Number).filter(Number.isFinite) : []);
    } catch {
      return new Set();
    }
  }

  updateDailyStreak() {
    const streak = this.dailyStreak ?? this.loadDailyStreak();
    const today = this.dailyKey();
    if (streak.date === today) return this.dailyStreakData();
    const count = streak.date === this.yesterdayKey() ? streak.count + 1 : 1;
    this.dailyStreak = { date: today, count };
    try { localStorage.setItem('akiyama-goal-streak', JSON.stringify(this.dailyStreak)); } catch { /* ignore */ }
    const earned = this.loadStreakRewards();
    let bonus = 0;
    for (const milestone of STREAK_REWARDS) {
      if (count >= milestone.days && !earned.has(milestone.days)) {
        earned.add(milestone.days);
        bonus += milestone.credits;
      }
    }
    if (bonus > 0) {
      try { localStorage.setItem('akiyama-goal-streak-rewards', JSON.stringify([...earned])); } catch { /* ignore */ }
      this.career.credits = (this.career.credits ?? 0) + bonus;
      this.saveCareer();
      this.ui.setCareerButton?.(this.careerUiData());
      this.ui.toast(`Goals met ${count} days in a row · bonus +¥${bonus}`, 'good', 4200);
    }
    return this.dailyStreakData();
  }

  dailyStreakData() {
    const streak = this.dailyStreak ?? this.loadDailyStreak();
    const today = this.dailyKey();
    const active = streak.date === today || streak.date === this.yesterdayKey();
    const count = active ? streak.count : 0;
    return {
      count,
      today: streak.date === today,
      next: STREAK_REWARDS.find((milestone) => milestone.days > count) ?? null,
    };
  }

  loadDailyGoals() {
    const empty = { date: this.dailyKey(), services: 0, cleanStops: 0, credits: 0, claimed: [] };
    try {
      const raw = JSON.parse(localStorage.getItem('akiyama-daily-goals') || 'null');
      if (!raw || raw.date !== this.dailyKey()) return empty;
      return { ...empty, ...raw, claimed: Array.isArray(raw.claimed) ? raw.claimed : [] };
    } catch {
      return empty;
    }
  }

  saveDailyGoals() {
    try { localStorage.setItem('akiyama-daily-goals', JSON.stringify(this.daily)); } catch { /* ignore */ }
  }

  weekKey() {
    const now = new Date();
    const date = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    const day = date.getUTCDay() || 7;
    date.setUTCDate(date.getUTCDate() + 4 - day);
    const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
    const week = Math.ceil((((date - yearStart) / 86400000) + 1) / 7);
    return `${date.getUTCFullYear()}-W${String(week).padStart(2, '0')}`;
  }

  loadWeeklyGoals() {
    const empty = { week: this.weekKey(), services: 0, cleanStops: 0, credits: 0, claimed: [] };
    try {
      const raw = JSON.parse(localStorage.getItem('akiyama-weekly-goals') || 'null');
      if (!raw || raw.week !== this.weekKey()) return empty;
      return { ...empty, ...raw, claimed: Array.isArray(raw.claimed) ? raw.claimed : [] };
    } catch {
      return empty;
    }
  }

  saveWeeklyGoals() {
    try { localStorage.setItem('akiyama-weekly-goals', JSON.stringify(this.weekly)); } catch { /* ignore */ }
  }

  recordWeekly(metric, amount = 1) {
    this.weekly ??= this.loadWeeklyGoals();
    if (this.weekly.week !== this.weekKey()) this.weekly = this.loadWeeklyGoals();
    this.weekly[metric] = (this.weekly[metric] ?? 0) + amount;
    this.saveWeeklyGoals();
  }

  weeklyGoalsData() {
    const weekly = this.weekly ?? this.loadWeeklyGoals();
    return {
      reset: this.weeklyResetText(),
      goals: WEEKLY_GOALS.map((goal) => ({
        ...goal,
        progress: Math.min(goal.target, weekly[goal.id] ?? 0),
        met: (weekly[goal.id] ?? 0) >= goal.target,
        claimed: weekly.claimed?.includes(goal.id) ?? false,
      })),
    };
  }

  openWeeklyGoals() {
    this.weekly = this.loadWeeklyGoals();
    this.ui.showWeeklyGoals?.(this.weeklyGoalsData());
    return true;
  }

  claimWeeklyGoal(id) {
    const goal = WEEKLY_GOALS.find((entry) => entry.id === id);
    if (!goal) return false;
    this.weekly ??= this.loadWeeklyGoals();
    if ((this.weekly[id] ?? 0) < goal.target || this.weekly.claimed?.includes(id)) return false;
    this.weekly.claimed = [...(this.weekly.claimed ?? []), id];
    this.career.credits = (this.career.credits ?? 0) + goal.reward;
    this.saveCareer();
    this.saveWeeklyGoals();
    this.recordGoalHistory('weekly', goal);
    this.ui.setCareerButton?.(this.careerUiData());
    this.ui.toast(`Weekly goal done · ${goal.label} · +¥${goal.reward}`, 'good', 3800);
    this.openWeeklyGoals();
    if (this.weekly.claimed.length >= WEEKLY_GOALS.length) {
      this.ui.celebrate?.({ title: 'All weekly goals done', eyebrow: 'WEEKLY GOALS CLEAR', stars: 3 });
    }
    return true;
  }

  loadGoalHistory() {
    try {
      const raw = JSON.parse(localStorage.getItem('akiyama-goal-history') || '[]');
      return Array.isArray(raw) ? raw.filter((entry) => entry && entry.label && Number.isFinite(entry.at)).slice(0, GOAL_HISTORY_LIMIT) : [];
    } catch {
      return [];
    }
  }

  recordGoalHistory(period, goal) {
    const history = this.loadGoalHistory();
    history.unshift({
      period,
      periodKey: period === 'weekly' ? this.weekKey() : this.dailyKey(),
      id: goal.id,
      label: goal.label,
      reward: goal.reward,
      at: Date.now(),
    });
    try { localStorage.setItem('akiyama-goal-history', JSON.stringify(history.slice(0, GOAL_HISTORY_LIMIT))); } catch { /* ignore */ }
  }

  goalHistoryData() {
    const history = this.loadGoalHistory();
    return {
      history,
      count: history.length,
      total: history.reduce((sum, entry) => sum + (entry.reward ?? 0), 0),
    };
  }

  openGoalHistory() {
    this.ui.showGoals?.('history', this.goalHistoryData());
    return true;
  }

  medalSummary() {
    const rows = this.route.stations.map((station) => {
      const error = this.stationMedals?.[station.key] ?? null;
      return {
        key: station.key,
        name: station.name,
        en: station.en,
        error,
        medal: error != null ? this.medalFor(error) : null,
      };
    });
    const recorded = rows.filter((row) => row.error != null).sort((a, b) => a.error - b.error);
    const ranked = recorded.map((row, index) => ({ ...row, rank: index + 1 }));
    const unrecorded = rows.filter((row) => row.error == null);
    const best = ranked[0] ?? null;
    return {
      stations: [...ranked, ...unrecorded],
      recorded,
      summary: {
        gold: recorded.filter((row) => row.medal === 'gold').length,
        silver: recorded.filter((row) => row.medal === 'silver').length,
        bronze: recorded.filter((row) => row.medal === 'bronze').length,
        recorded: recorded.length,
        total: rows.length,
        average: recorded.length ? recorded.reduce((sum, row) => sum + row.error, 0) / recorded.length : null,
        best,
      },
    };
  }

  loadMedalRewards() {
    try {
      const raw = JSON.parse(localStorage.getItem('akiyama-medal-rewards') || '[]');
      return new Set(Array.isArray(raw) ? raw.filter((id) => MEDAL_REWARDS.some((reward) => reward.id === id)) : []);
    } catch {
      return new Set();
    }
  }

  saveMedalRewards() {
    try { localStorage.setItem('akiyama-medal-rewards', JSON.stringify([...this.medalRewards])); } catch { /* ignore */ }
  }

  medalRewardsData(summary) {
    this.medalRewards ??= this.loadMedalRewards();
    return MEDAL_REWARDS.map((reward) => {
      const have = summary[reward.metric] ?? 0;
      return {
        ...reward,
        progress: Math.min(reward.target, have),
        met: have >= reward.target,
        claimed: this.medalRewards.has(reward.id),
      };
    });
  }

  claimMedalReward(id) {
    const reward = MEDAL_REWARDS.find((entry) => entry.id === id);
    if (!reward) return false;
    this.medalRewards ??= this.loadMedalRewards();
    if (this.medalRewards.has(id)) return false;
    const { summary } = this.medalSummary();
    if ((summary[reward.metric] ?? 0) < reward.target) return false;
    this.medalRewards.add(id);
    this.career.credits = (this.career.credits ?? 0) + reward.credits;
    this.saveCareer();
    this.saveMedalRewards();
    this.ui.setCareerButton?.(this.careerUiData());
    this.ui.toast(`Medal reward · ${reward.label} · +¥${reward.credits}`, 'good', 3800);
    this.openMedals();
    if (this.medalRewards.size >= MEDAL_REWARDS.length) {
      this.ui.celebrate?.({ title: 'All medal rewards earned', eyebrow: 'MEDAL MASTER', stars: 3 });
    }
    return true;
  }

  openMedals() {
    const { stations, summary } = this.medalSummary();
    this.ui.showMedals?.({ stations, summary, rewards: this.medalRewardsData(summary) });
    return true;
  }

  recordDaily(metric, amount = 1) {
    this.daily ??= this.loadDailyGoals();
    if (this.daily.date !== this.dailyKey()) this.daily = this.loadDailyGoals();
    this.daily[metric] = (this.daily[metric] ?? 0) + amount;
    this.saveDailyGoals();
    this.recordWeekly(metric, amount);
  }

  dailyGoalsData() {
    const daily = this.daily ?? this.loadDailyGoals();
    return {
      reset: this.dailyResetText(),
      streak: this.dailyStreakData(),
      goals: DAILY_GOALS.map((goal) => ({
        ...goal,
        progress: Math.min(goal.target, daily[goal.id] ?? 0),
        met: (daily[goal.id] ?? 0) >= goal.target,
        claimed: daily.claimed?.includes(goal.id) ?? false,
      })),
    };
  }

  openDailyGoals() {
    this.daily = this.loadDailyGoals();
    this.ui.showDailyGoals?.(this.dailyGoalsData());
    return true;
  }

  claimDailyGoal(id) {
    const goal = DAILY_GOALS.find((entry) => entry.id === id);
    if (!goal) return false;
    this.daily ??= this.loadDailyGoals();
    const progress = this.daily[id] ?? 0;
    if (progress < goal.target || this.daily.claimed?.includes(id)) return false;
    this.daily.claimed = [...(this.daily.claimed ?? []), id];
    this.career.credits = (this.career.credits ?? 0) + goal.reward;
    this.saveCareer();
    this.saveDailyGoals();
    this.recordGoalHistory('daily', goal);
    this.ui.setCareerButton?.(this.careerUiData());
    this.ui.toast(`Daily goal done · ${goal.label} · +¥${goal.reward}`, 'good', 3800);
    if (this.daily.claimed.length >= DAILY_GOALS.length) {
      this.updateDailyStreak();
    }
    this.openDailyGoals();
    if (this.daily.claimed.length >= DAILY_GOALS.length) {
      this.ui.celebrate?.({ title: 'All goals for today done', eyebrow: 'DAILY GOALS CLEAR', stars: 3 });
    }
    return true;
  }

  medalFor(error) {
    return MEDAL_THRESHOLDS.find((row) => error <= row.max)?.key ?? null;
  }

  recordStationMedal(key, error) {
    if (!key || !Number.isFinite(error)) return;
    const previous = this.stationMedals?.[key];
    if (previous != null && previous <= error) return;
    this.stationMedals ??= {};
    this.stationMedals[key] = error;
    try { localStorage.setItem('akiyama-station-medals', JSON.stringify(this.stationMedals)); } catch { /* ignore */ }
    this.ui.setStationMedals?.(this.stationMedals);
    const stationKeys = this.route.stations.map((station) => station.key);
    const allMedals = stationKeys.every((stationKey) => this.medalFor(this.stationMedals?.[stationKey] ?? 999));
    const allGold = stationKeys.every((stationKey) => this.medalFor(this.stationMedals?.[stationKey] ?? 999) === 'gold');
    if (allMedals) this.unlockAchievement('medal_collector');
    if (allGold) this.unlockAchievement('gold_line');
  }

  loadCodex() {
    const valid = new Set(this.codexEntries().map((entry) => entry.id));
    try {
      const raw = JSON.parse(localStorage.getItem('akiyama-codex') || '[]');
      return new Set(Array.isArray(raw) ? raw.filter((id) => valid.has(id)) : []);
    } catch {
      return new Set();
    }
  }

  saveCodex() {
    try { localStorage.setItem('akiyama-codex', JSON.stringify([...this.codex])); } catch { /* ignore */ }
    const total = this.codexEntries().length;
    this.ui.setCodexCount?.(this.codex.size, total);
  }

  loadCodexRewards() {
    try {
      const raw = JSON.parse(localStorage.getItem('akiyama-codex-rewards') || '[]');
      return new Set(Array.isArray(raw) ? raw.map(Number) : []);
    } catch {
      return new Set();
    }
  }

  claimCodexRewards(silent = false) {
    if (!this.codexRewards) this.codexRewards = new Set();
    const completed = this.codex.size >= this.codexEntries().length;
    for (const reward of CODEX_REWARDS) {
      if (this.codex.size < reward.count || this.codexRewards.has(reward.count)) continue;
      this.codexRewards.add(reward.count);
      this.career.credits = (this.career.credits ?? 0) + reward.credits;
      this.saveCareer();
      this.ui.setCareerButton?.(this.careerUiData());
      if (!silent) this.ui.toast(`Collection reward · ${reward.label} · +¥${reward.credits}`, 'good', 4200);
    }
    try { localStorage.setItem('akiyama-codex-rewards', JSON.stringify([...this.codexRewards])); } catch { /* ignore */ }
    if (completed && !this.codexComplete) {
      this.codexComplete = true;
      this.ui.celebrate?.({ title: 'Akiyama collection complete', eyebrow: 'CODEX COMPLETE', stars: 3 });
    }
  }

  unlockCodex(id, silent = false) {
    const valid = this.codexEntries().some((entry) => entry.id === id);
    if (!valid || this.codex?.has(id)) return;
    this.codex ??= new Set();
    this.codex.add(id);
    this.saveCodex();
    this.claimCodexRewards(silent);
    if (this.codex.size >= this.codexEntries().length) this.unlockAchievement('codex_collector');
    if (!silent) this.ui.toast(`Added to collection · ${this.codexEntries().find((entry) => entry.id === id)?.title ?? id}`, 'info', 2600);
  }

  unlockAchievement(id) {
    if (!ACHIEVEMENTS[id] || this.achievements?.has(id)) return;
    this.achievements ??= new Set();
    this.achievements.add(id);
    try { localStorage.setItem('akiyama-achievements', JSON.stringify([...this.achievements])); } catch { /* ignore */ }
    this.ui.setAchievementCount?.(this.achievements.size, Object.keys(ACHIEVEMENTS).length);
    this.ui.showAchievementUnlock?.(ACHIEVEMENTS[id]);
  }

  saveGame() {
    if (this.shuntState || this.mode === 'dispatch') return false;
    const playMode = this.mode === 'paused' ? this.prevMode : this.mode;
    if (playMode !== 'running' && playMode !== 'doors') return false;
    const st = this.train?.state;
    if (!st) return false;
    const trainState = {};
    for (const key of ['s', 'v', 'tractionNotch', 'brakeNotch', 'emergency', 'doorsOpen', 'brakePipe', 'brakeCylinder', 'energyKwh', 'regenKwh', 'odometer', 'distanceTravelled', 'maxJerk', 'tractiveForce', 'brakeDecel', 'tunnelFactor', 'reverser', 'direction']) {
      if (Number.isFinite(st[key]) || typeof st[key] === 'boolean') trainState[key] = st[key];
    }
    const payload = {
      v: 1,
      at: Date.now(),
      scenarioId: this.scenarioId,
      scenarioSnapshot: this.scenario,
      rainMode: this.rainMode,
      mode: playMode,
      clockElapsed: this.clockElapsed,
      stopCursor: this.stopCursor,
      targetIndex: this.targetIndex,
      targetArrival: this.targetArrival,
      stationResults: this.stationResults,
      totalScore: this.totalScore,
      overspeedEvents: this.overspeedEvents,
      overspeedTime: this.overspeedTime,
      overspeedActive: this.overspeedActive,
      overspeedEpisode: this.overspeedEpisode,
      emergencyCount: this.emergencyCount,
      maxBrakeDecel: this.maxBrakeDecel,
      initialDoors: this.initialDoors,
      doorsMinDwell: this.doorsMinDwell,
      dwellTime: this.dwellTime,
      onboardPassengers: this.onboardPassengers,
      passengersServed: this.passengersServed,
      scheduleArrivals: this.scheduleArrivals,
      scheduleBase: this.scheduleBase,
      incidentUsed: this.incidentUsed,
      incidentPenalty: this.incidentPenalty,
      incidentSatisfactionPenalty: this.incidentSatisfactionPenalty,
      derateUntil: this.derateUntil,
      tractionCutUntil: this.tractionCutUntil,
      doorCapacityPenalty: this.doorCapacityPenalty,
      doorObstructionCooldown: this.doorObstructionCooldown,
      doorObstructions: this.doorObstructions,
      redLightEvents: this.redLightEvents,
      redLightPassed: [...(this.redLightPassed ?? [])],
      incidentSpeedLimit: this.incidentSpeedLimit,
      incidentLimitUntil: this.incidentLimitUntil,
      arrivedThisStop: this.arrivedThisStop,
      trainState,
    };
    try {
      localStorage.setItem('akiyama-save', JSON.stringify(payload));
      return true;
    } catch {
      return false;
    }
  }

  hasSave() {
    try {
      const raw = localStorage.getItem('akiyama-save');
      if (!raw) return false;
      const save = JSON.parse(raw);
      return save?.v === 1 && save.trainState && Number.isFinite(save.trainState.s);
    } catch {
      return false;
    }
  }

  clearSave() {
    try { localStorage.removeItem('akiyama-save'); } catch { /* ignore */ }
  }

  restoreGame() {
    let save;
    try {
      const raw = localStorage.getItem('akiyama-save');
      if (!raw) return false;
      save = JSON.parse(raw);
    } catch {
      return false;
    }
    if (!save || save.v !== 1 || !save.trainState) {
      this.ui.toast('The saved run cannot be used. Please start a new one.', 'bad', 3000);
      return false;
    }
    this.ui.hideHelp?.();
    this.ui.hideResults?.();
    this.ui.hidePause?.();
    this.ui.hideIncident?.();
    this.ui.hideMenu();
    this.ui.showHud();
    this.ui.clearToasts();
    this.ui.clearAnnouncement?.();
    this.ui.showDepartHint(false);
    this.audio.setMusicTrack?.(this.musicTrackForScenario());
    this.audio.start();
    this.applyVolumes();
    this.scenario = save.scenarioSnapshot ?? SCENARIOS[save.scenarioId] ?? SCENARIOS.loop;
    this.scenarioId = this.scenario.id ?? save.scenarioId ?? 'loop';
    this.shuntState = null;
    this.aiTrain = null;
    this.world.setAITrain?.(false);
    this.world.setShuntWagon?.(false);
    this.stopSequence = this.scenario.stops;
    this.stopCursor = clamp(Number(save.stopCursor) || 0, 0, this.stopSequence.length - 1);
    this.targetAverageKmh = ROUTE.targetAverageKmh * this.scenario.speedFactor;
    this.rainMode = typeof save.rainMode === 'boolean' ? save.rainMode : !!this.scenario.rain;
    this.fogMode = !!this.scenario.fog;
    this.world.setWeather(this.rainMode);
    this.world.setNightMode?.(!!this.scenario.night);
    this.world.setFogMode?.(!!this.scenario.fog);
    this.world.setClock?.(this.clockBase / 3600);
    this.train.setRainMode(this.rainMode);
    this.train.setNightMode?.(!!this.scenario.night);
    this.train.setFogMode?.(!!this.scenario.fog);
    this.audio.setRain(this.rainMode ? 1 : 0);
    this.ui.setWeatherLabel(this.rainMode ? 'rain' : this.fogMode ? 'fog' : false);
    this.ui.setScenario(this.scenarioId);
    this.clockElapsed = Number.isFinite(save.clockElapsed) ? save.clockElapsed : 0;
    this.targetIndex = Number.isInteger(save.targetIndex) ? save.targetIndex : this.stopSequence[this.stopCursor];
    this.targetStation = this.route.stations[this.targetIndex] ?? this.route.stations[this.stopSequence[0]];
    this.targetArrival = Number.isFinite(save.targetArrival) ? save.targetArrival : null;
    this.stationResults = (Array.isArray(save.stationResults) ? save.stationResults : []).map((r) => ({
      ...r,
      station: this.route.stations[r.station?.index ?? 0] ?? this.route.stations[0],
    }));
    this.totalScore = Number.isFinite(save.totalScore) ? save.totalScore : 0;
    this.overspeedEvents = Number(save.overspeedEvents) || 0;
    this.overspeedTime = Number(save.overspeedTime) || 0;
    this.overspeedActive = !!save.overspeedActive;
    this.overspeedEpisode = !!save.overspeedEpisode;
    this.emergencyCount = Number(save.emergencyCount) || 0;
    this.maxBrakeDecel = Number(save.maxBrakeDecel) || 0;
    this.initialDoors = !!save.initialDoors;
    this.doorsMinDwell = Number.isFinite(save.doorsMinDwell) ? save.doorsMinDwell : 6;
    this.dwellTime = Number.isFinite(save.dwellTime) ? save.dwellTime : 0;
    this.onboardPassengers = Number(save.onboardPassengers) || 0;
    this.train.setPassengerLoad(this.onboardPassengers);
    this.passengersServed = Number(save.passengersServed) || 0;
    this.scheduleArrivals = Array.isArray(save.scheduleArrivals) ? save.scheduleArrivals : this.buildSchedule();
    this.scheduleBase = Number.isFinite(save.scheduleBase) ? save.scheduleBase : null;
    this.incidentUsed = !!save.incidentUsed;
    this.incidentPenalty = Number(save.incidentPenalty) || 0;
    this.incidentSatisfactionPenalty = Number(save.incidentSatisfactionPenalty) || 0;
    this.derateUntil = Number(save.derateUntil) || 0;
    this.tractionCutUntil = Number(save.tractionCutUntil) || 0;
    this.doorCapacityPenalty = Number(save.doorCapacityPenalty) || 0;
    this.doorObstructionCooldown = Number(save.doorObstructionCooldown) || 0;
    this.doorObstructions = Number(save.doorObstructions) || 0;
    this.redLightEvents = Number(save.redLightEvents) || 0;
    this.redLightPassed = new Set(Array.isArray(save.redLightPassed) ? save.redLightPassed : []);
    this.incidentSpeedLimit = Number(save.incidentSpeedLimit) || 0;
    this.incidentLimitUntil = Number(save.incidentLimitUntil) || 0;
    this.nextIncidentAt = Infinity;
    this.train.reset({ s: save.trainState.s, doorsOpen: !!save.trainState.doorsOpen, speed: save.trainState.v ?? 0 });
    Object.assign(this.train.state, save.trainState);
    this.train.setRouteInfo(this.routeInfo());
    this.train.updateVisual?.(0);
    this.arrivedThisStop = save.arrivedThisStop
      ? {
          ...save.arrivedThisStop,
          station: this.route.stations[save.arrivedThisStop.station?.index ?? 0] ?? this.route.stations[0],
        }
      : null;
    this.mode = save.mode === 'doors' && this.arrivedThisStop ? 'doors' : 'running';
    this.doorReleaseAt = this.mode === 'doors' && !this.train.state.doorsOpen ? this.clockElapsed + 1.6 : null;
    this.approachAnnounced = false;
    this.stopCueStage = 0;
    this.lastGuide = null;
    this.lastSignalMap = new Map();
    this.ui.setBestScore(this.bestScore());
    if (this.mode === 'doors') this.showDoorsPanel();
    else this.ui.hideDoors();
    this.updateHud(this.signalStates());
    this.train.setUpgrades?.(this.career.upgrades);
    this.audio.setMusicTrack?.(this.musicTrackForScenario());
    this.ui.setCareerButton?.(this.careerUiData());
    this.ui.toast('Last run restored', 'good', 2600);
    return true;
  }

  bestScore() {
    try {
      const key = this.specialTier ? `akiyama-best-special-${this.specialTier}` : (this.scenarioId === 'loop' ? 'akiyama-best' : `akiyama-best-${this.scenarioId}`);
      const raw = localStorage.getItem(key);
      return raw ? Math.round(Number(raw)) : 0;
    } catch {
      return 0;
    }
  }

  setMutedFromStorage() {
    try {
      this.muted = localStorage.getItem('akiyama-muted') === '1';
    } catch {
      this.muted = false;
    }
    this.ui.setSoundLabel(this.muted);
    if (this.muted) this.audio.setMuted(true);
  }

  routeInfo() {
    let signal = 'green';
    let signalLabel = 'Green';
    if (this.targetStation) {
      if (this.mode === 'doors' && this.train?.state?.doorsOpen) { signal = 'red'; signalLabel = 'Red'; }
      else if (this.route.ahead(this.train?.state?.s ?? 0, this.targetStation.stopS) < 900) { signal = 'yellow'; signalLabel = 'Yellow'; }
    }
    return {
      nextStation: this.targetStation?.name,
      nextDistance: this.targetStation ? this.route.ahead(this.train?.state?.s ?? 0, this.targetStation.stopS) : undefined,
      limit: this.route.limitAt(this.train?.state?.s ?? 0),
      signal,
      signalLabel,
      scheduled: this.targetArrival != null ? formatClock(this.clockBase + this.targetArrival) : '—',
      delta: this.targetArrival != null ? this.clockElapsed - this.targetArrival : 0,
      stations: this.route.stations.map((st) => ({
        name: st.name,
        current: st.index === this.train?.state?.s ? true : false,
        next: st.index === this.targetIndex,
      })),
      trainFraction: (this.route.wrapS(this.train?.state?.s ?? 0)) / this.route.length,
    };
  }

  signalStates() {
    const states = new Map();
    const status = this.mode;
    const target = this.targetStation;
    const targetDistance = target ? this.route.ahead(this.train.state.s, target.stopS) : Infinity;
    const openStationIndex = (status === 'doors' && this.arrivedThisStop)
      ? this.arrivedThisStop.station.index
      : (this.train.state.doorsOpen && target ? target.index : -1);
    for (const sig of this.route.signals) {
      if (sig.type === 'departure') {
        if (sig.stationIndex === openStationIndex) states.set(sig.id, 'red');
        else states.set(sig.id, 'green');
      } else if (sig.type === 'approach') {
        if (target && sig.stationIndex === target.index && targetDistance < 900) states.set(sig.id, 'yellow');
        else states.set(sig.id, 'green');
      } else {
        let aspect = 'green';
        if (target && targetDistance < 600) aspect = 'yellow';
        const ai = this.aiTrain;
        if (ai) {
          const aiAhead = this.route.ahead(this.train.state.s, ai.s);
          const sigAhead = this.route.ahead(this.train.state.s, sig.s);
          if (aiAhead > sigAhead && aiAhead - sigAhead < 400) aspect = 'red';
        }
        states.set(sig.id, aspect);
      }
    }
    return states;
  }

  checkRedLight(sBefore, states = this.signalStates()) {
    if (!states || this.shuntState || this.train.state.v < 0.5) return;
    const sAfter = this.train.state.s;
    for (const sig of this.route.signals) {
      if (states.get(sig.id) !== 'red') continue;
      if (this.redLightPassed?.has(sig.id)) continue;
      const before = this.route.signedDelta(sig.s, sBefore);
      const after = this.route.signedDelta(sig.s, sAfter);
      if (before > 0 && after <= 0 && before < 80) {
        this.redLightPassed.add(sig.id);
        this.applyRedLightPenalty(sig);
      }
    }
  }

  applyRedLightPenalty(sig = null) {
    this.redLightEvents = (this.redLightEvents ?? 0) + 1;
    this.incidentPenalty = (this.incidentPenalty ?? 0) + 30;
    this.incidentSatisfactionPenalty = (this.incidentSatisfactionPenalty ?? 0) + 10;
    if (!this.train.state.emergency) {
      this.train.toggleEmergency();
      this.emergencyCount += 1;
      this.audio?.emergencyHiss?.();
    }
    this.audio?.alertBeep?.();
    this.ui.toast(`Passed a red signal${sig ? ` · signal ${sig.id + 1}` : ''} · emergency brake applied · 30 point fine`, 'bad', 5000);
    this.updateHud(this.signalStates());
  }

  nextSignalInfo(states) {
    const ahead = this.route.signalAhead(this.train.state.s);
    if (!ahead) return { aspect: 'green', distance: 0 };
    const aspect = states.get(ahead.signal.id) ?? 'green';
    return { aspect, distance: ahead.distance };
  }

  guideData() {
    if (this.shuntState) return { visible: false };
    const station = this.targetStation;
    if (!station) return { visible: false };
    const distance = this.route.ahead(this.train.state.s, station.stopS);
    const visible = this.mode === 'running' && distance < 900 && distance > 0.5;
    if (!visible) return { visible: false };
    const v = this.train.state.v;
    const need = (v * v) / (2 * Math.max(12, distance - 6));
    const loadScale = TRAIN.massKg / this.train.massKg;
    const brakeCapability = TRAIN.serviceBrakeDecel * (this.rainMode ? 0.8 : 1.0) * loadScale;
    const notch = clamp(Math.round((need / brakeCapability) * TRAIN.brakeNotches), 0, TRAIN.brakeNotches);
    const brakeDistance = (v * v) / (2 * Math.max(0.2, brakeCapability));
    const brakeWarn = brakeDistance > Math.max(0, distance - 8);
    let tip = 'Keep to the limit';
    if (distance < 60) tip = 'Line up with the mark, brake lightly';
    else if (distance < 220) tip = 'Nearly there, hold the brake steady';
    else if (need > 0.4) tip = 'Start braking';
    else if (this.train.state.brakeNotch > 0) tip = 'Hold this brake';
    const scheduled = this.targetArrival != null ? formatClock(this.clockBase + this.targetArrival) : '—';
    const delta = this.targetArrival != null ? this.clockElapsed - this.targetArrival : 0;
    return {
      visible,
      stationName: station.name,
      distance,
      tip,
      notch: notch > 0 ? `Try notch ${notch}` : 'Coast',
      brakeDistance,
      brakeWarn,
      scheduled,
      deltaLabel: `On time ${delta >= 0 ? '+' : ''}${Math.round(delta)} s`,
    };
  }

  assistText(limit) {
    const st = this.train.state;
    if (this.shuntState) return this.shuntPanelData()?.instruction ?? 'Shunting in progress.';
    if (this.mode === 'doors') {
      return this.dwellTime < this.doorsMinDwell
        ? `Boarding. You can close the doors in ${Math.ceil(this.doorsMinDwell - this.dwellTime)} s.`
        : 'Everyone is aboard. Close the doors with T for the departure signal.';
    }
    if (st.emergency) return 'The emergency brake is on. Stop, then press Space again to release it.';
    if (this.overspeedActive) return 'Too fast! Take off power and brake now.';
    if (this.rainMode) return 'Wet rails · less grip, so brake early.';
    if (this.train.speedKmh > limit + 2) return 'Mind the limit. There may be checks ahead.';
    if (st.doorsOpen) return 'Doors are open, so power is locked.';
    if (st.v < 0.15 && st.tractionNotch === 0) return 'Stopped. Add power to set off; it takes a moment to build.';
    if (this.route.isInTunnel(this.train.state.s)) return '60 km/h in the tunnel. Watch the signals.';
    const guide = this.guideData();
    if (guide.visible && guide.distance < 500) return 'Brake early. The stop mark is on the right of the platform.';
    if (st.tractionNotch >= 7) return 'High power notch. Do not go over the limit.';
    if (this.train.speedKmh < 1) return 'Keep the brake on so the train cannot roll, then go on the signal.';
    return 'Keep to the limit and watch for signals and new limits.';
  }

  update(dt) {
    if (this.branchMode && (this.mode === 'running' || this.mode === 'doors')) {
      this.clockElapsed += dt;
      this.train.update(dt);
      const st = this.train.state;
      const task = this.branchTask;
      if (task && !task.complete) {
        if (!task.unloading && st.s >= task.targetS && st.v < 0.3) {
          task.unloading = true;
          task.unloadProgress = 0;
          this.ui.toast(`Mine End · unloading ${task.cargo.name} · ${task.cargo.unloadSec} s`, 'info', 3600);
        }
        if (task.unloading) {
          task.unloadProgress += dt;
          if (task.unloadProgress >= task.cargo.unloadSec) {
            task.complete = true;
            const overshoot = Math.max(0, st.s - task.targetS);
            const elapsed = this.clockElapsed - task.startedAt;
            const delta = elapsed - task.plannedSec;
            const score = Math.max(0, Math.round(100 - overshoot * 3 - Math.max(0, delta) * 1.4 - task.unloadProgress * 0));
            task.result = { score, elapsed, overshoot, delta, plannedSec: task.plannedSec, cargo: task.cargo.name };
            const payout = 150 + task.cargo.bonus;
            this.career.credits = (this.career.credits ?? 0) + payout;
            this.unlockCodex(task.cargo.codex);
            this.unlockAchievement('branch_runner');
            this.ui.toast(`Branch run done · ${task.cargo.name} · ${overshoot.toFixed(1)} m off · ${Math.round(elapsed)} s · +¥${payout}`, 'good', 6500);
            this.ui.setCareerButton?.(this.careerUiData());
            this.updateBranchHud();
          }
        }
      }
      if (this.clockElapsed - (this.lastBranchHud ?? -1) > 0.25) {
        this.lastBranchHud = this.clockElapsed;
        this.updateBranchHud();
      }
      return;
    }
    if (this.mode === 'running' || this.mode === 'doors') {
      this.clockElapsed += dt;
      const tractionCut = this.clockElapsed < (this.tractionCutUntil ?? 0);
      this.train.tractionFactor = tractionCut ? 0 : this.clockElapsed < (this.derateUntil ?? 0) ? 0.65 : 1;
      const sBefore = this.train.state.s;
      const signalBefore = this.signalStates();
      this.train.update(dt);
      const st = this.train.state;
      if (this.mode === 'running' && !this.shuntState) this.checkRedLight(sBefore, signalBefore);
      if (this.shuntState) this.updateShunt(dt);
      else this.updateNetwork(dt);
      if (this.mode === 'running' && this.targetArrival == null && st.tractionNotch > 0 && this.targetStation) {
        this.scheduleBase = this.clockElapsed;
        this.scheduleArrivals = this.buildSchedule();
        this.targetArrival = this.scheduleBase + (this.scheduleArrivals[0] ?? 0);
        this.ui.toast(`Departing · next ${this.targetStation.name}`, 'good', 2600);
      }
      if (!this.incidentUsed && this.mode === 'running' && this.clockElapsed > this.nextIncidentAt && st.v > 5) {
        const toTarget = this.targetStation ? this.route.ahead(this.train.state.s, this.targetStation.stopS) : 999;
        if (toTarget > 280) this.triggerIncident();
      }
      this.maxBrakeDecel = Math.max(this.maxBrakeDecel, st.brakeDecel);
      const limit = this.effectiveLimit();
      const over = this.train.speedKmh - limit;

      if (!this.shuntState && this.mode === 'running' && over > 8) {
        this.atpTimer += dt;
        if (this.atpTimer > 1.3 && !this.atpBraking) {
          this.atpBraking = true;
          this.train.changeTraction(-TRAIN.tractionNotches);
          const needed = Math.max(0, 5 - this.train.state.brakeNotch);
          if (needed > 0) this.train.changeBrake(needed);
          this.ui.toast('Speed control · brakes applied', 'bad', 3200);
          this.audio.alertBeep();
        }
      } else if (!this.shuntState && over < 3) {
        this.atpTimer = 0;
        this.atpBraking = false;
      }

      if (!this.shuntState && over > 2) {
        this.overspeedActive = true;
        if (!this.overspeedEpisode) {
          this.overspeedEpisode = true;
          this.overspeedEvents += 1;
          this.ui.toast(`Too fast! Limit ${limit} km/h`, 'bad', 3000);
        }
        if (over > 5) {
          this.overspeedTime += dt;
          const now = performance.now();
          if (now - this.lastAlertTime > 900) {
            this.lastAlertTime = now;
            this.audio.alertBeep();
          }
        }
      } else if (!this.shuntState && over <= 1) {
        this.overspeedActive = false;
        this.overspeedEpisode = false;
      }

      if (this.mode === 'doors') {
        if (!this.train.state.doorsOpen && this.doorReleaseAt != null && this.clockElapsed >= this.doorReleaseAt) {
          this.train.setDoors(true);
          this.doorReleaseAt = null;
          this.audio.doorSound?.(true);
          this.showDoorsPanel();
        }
        if (this.train.state.doorsOpen) this.dwellTime += dt;
        const now = performance.now();
        if (now - this.lastDoorUi > 250) {
          this.lastDoorUi = now;
          if (this.arrivedThisStop) this.showDoorsPanel();
        }
      }

      if (!this.shuntState && this.mode === 'running' && this.targetStation) {
        const distance = this.route.ahead(this.train.state.s, this.targetStation.stopS);
        const stopError = this.route.signedDelta(this.train.state.s, this.targetStation.stopS);
        if (!this.approachAnnounced && distance < 520 && distance > 30 && st.v > 1) {
          this.approachAnnounced = true;
          this.audio.chime();
          this.scheduleAnnouncement(`We will soon arrive at ${this.targetStation.name}. Please get ready to leave the train.`, 550, `pa_approach_${this.targetStation.index}`);
        }
        const cueDistances = [200, 100, 50, 20];
        while (this.stopCueStage < cueDistances.length && distance <= cueDistances[this.stopCueStage]) {
          const threshold = cueDistances[this.stopCueStage];
          this.stopCueStage += 1;
          this.audio.beep?.(threshold <= 20 ? 1320 : 880, 0.09, 0.06);
          this.ui.toast(`${threshold} m to the mark · ${threshold <= 20 ? 'get ready to stop' : threshold <= 50 ? 'brake harder' : 'watch your braking point'}`, threshold <= 20 ? 'warn' : 'info', 1800);
        }
      if (st.v < 0.16 && Math.abs(stopError) <= 30) {
        this.arriveAtTarget();
      } else if (stopError > 120 && stopError < this.route.length / 2 && st.v > 1.5) {
        this.missTarget('Missed the mark');
      }
      }
    } else if (this.mode === 'menu') {
      // 菜单里只保留最低限度的声音更新
    }

    // 世界与信号
    const states = this.signalStates();
    this.world.setSignalStates(states);
    this.world.update(dt, {
      trainPosition: this.train.position ?? this.train.root.position,
      trainS: this.train.state.s,
      cameraPosition: this.cameraPosition ?? this.train.position ?? this.train.root.position,
      timeOfDay: this.clockBase / 3600 + this.clockElapsed / 3600,
      doorsOpen: this.train.state.doorsOpen,
      trainSpeedKmh: this.train.speedKmh,
    });

    // 音频
    if (this.mode === 'running' || this.mode === 'doors') {
      this.audio.update(dt, {
        speedKmh: this.train.speedKmh,
        tractionNotch: this.train.state.tractionNotch,
        brakeNotch: this.train.state.brakeNotch,
        emergency: this.train.state.emergency,
        tractiveForce: this.train.state.tractiveForce,
        tunnelFactor: this.train.state.tunnelFactor,
      });
    } else if (this.mode !== 'paused') {
      this.audio.update(dt, {
        speedKmh: 0,
        tractionNotch: 0,
        brakeNotch: 0,
        emergency: false,
        tractiveForce: 0,
        tunnelFactor: 0,
      });
    }

    // HUD
    this.hudTimer += dt;
    if (this.hudTimer > 0.075 || this.mode === 'menu') {
      this.hudTimer = 0;
      this.updateHud(states);
    }
  }

  updateHud(states = this.signalStates()) {
    if (this.mode === 'menu' || this.mode === 'results') return;
    const st = this.train.state;
    const limit = this.effectiveLimit();
    const nextLimit = this.shuntState ? null : this.route.nextLimitChange(this.train.state.s);
    const targetDistance = this.targetStation ? this.route.ahead(this.train.state.s, this.targetStation.stopS) : 0;
    const passKeys = new Set();
    for (const r of this.stationResults) passKeys.add(r.station.key);
    const signal = this.nextSignalInfo(states);
    this.cameraPosition = this.cameraPosition ?? this.train.position;
    this.ui.updateHud({
      clock: this.clockBase + this.clockElapsed,
      s: this.route.wrapS(this.train.state.s),
      nextStation: this.targetStation,
      platform: this.shuntState ? null : this.platformAssignment,
      careerShift: this.career?.shift ? {
        index: this.career.shift.index,
        total: this.career.shift.total,
        plan: this.career.shift.scenarios.map((id) => SCENARIOS[id]?.name ?? id),
      } : null,
      nextStationDistance: targetDistance,
      passedStationKeys: passKeys,
      signal,
      limit,
      junction: !this.branchMode && this.junctionAvailable(),
      junctionLabel: 'Take the branch',
      nextLimit,
      speedKmh: this.train.speedKmh,
      grade: this.route.gradeAt(this.train.state.s),
      tractiveForce: st.tractiveForce,
      tractionNotch: st.tractionNotch,
      brakeNotch: st.brakeNotch,
      reverser: st.reverser,
      combo: this.combo ?? 0,
      emergency: st.emergency,
      doorsOpen: st.doorsOpen,
      safety: st.emergency ? 'Emergency brake' : this.clockElapsed < (this.tractionCutUntil ?? 0) ? 'No overhead power' : this.clockElapsed < (this.derateUntil ?? 0) ? 'Low power' : this.atpBraking ? 'Safety brake' : 'Safety on',
      interlock: st.doorsOpen && st.tractionNotch > 0,
      brakePipe: st.brakePipe,
      brakeCylinder: st.brakeCylinder,
      brakeDecel: st.brakeDecel,
      score: this.totalScore,
      scheduleDelta: this.targetArrival != null ? this.clockElapsed - this.targetArrival : NaN,
      guide: this.guideData(),
      assist: this.assistText(limit),
      overspeed: this.overspeedActive,
    });
    this.train.setRouteInfo({
      nextStation: this.targetStation?.name,      nextDistance: targetDistance,
      limit,
      signal: signal.aspect,
      signalLabel: signal.aspect === 'red' ? 'Red' : signal.aspect === 'yellow' ? 'Yellow' : 'Green',
      scheduled: this.targetArrival != null ? formatClock(this.clockBase + this.targetArrival) : '—',
      delta: this.targetArrival != null ? this.clockElapsed - this.targetArrival : 0,
      stations: this.route.stations.map((s) => ({
        name: s.name,
        current: false,
        next: s.index === this.targetIndex,
      })),
      trainFraction: this.route.wrapS(this.train.state.s) / this.route.length,
    });
    this.ui.setCabSwitches?.(this.cabSwitchState());
    this.ui.setMission?.(this.missionInfo());
  }

  missionInfo() {
    if (this.mode === 'menu' || !this.stopSequence || !this.train) {
      return { tag: 'Ready', text: 'Choose a run to start', hint: 'W for power, A to brake, T for the doors.' };
    }
    if (this.campaignLevel) {
      const goals = (this.campaignLevel.goals ?? []).filter((goal) => goal.required).map((goal) => goal.label).join(' / ');
      return {
        tag: `Level ${this.campaignIndex + 1} / ${CAMPAIGN_LEVELS.length}`,
        text: this.campaignLevel.title,
        hint: `${this.campaignLevel.hint}${goals ? ` To pass: ${goals}` : ''}`,
      };
    }
    if (this.scenario?.type === 'shunt' || this.shuntState) {
      return {
        tag: 'Shunting job',
        text: 'Couple → pull out → push in → brake test',
        hint: 'Follow the steps in the panel. U connects the hose, R changes direction.',
      };
    }
    if (this.mode === 'results') {
      return { tag: 'Finished', text: 'See the results and get ready for the next run', hint: 'Go to the main menu to pick a level or drive again.' };
    }
    const target = this.targetStation;
    if (!target) return { tag: 'This run', text: 'Finish this run on time', hint: 'W for power, A to brake.' };
    if (this.mode === 'doors') {
      if (this.train.state.doorsOpen) {
        return {
          tag: 'At the station',
          text: `${target.name} · boarding`,
          hint: `When the time is up, close the doors with T${this.carryLeftBehind ? ` · ${this.carryLeftBehind} left behind` : ''}`,
        };
      }
      return { tag: 'Ready to go', text: `${target.name} · doors closed`, hint: 'Wait for the signal, then add power with W.' };
    }
    const distance = this.route.ahead(this.train.state.s, target.stopS);
    return {
      tag: 'This run',
      text: `Stop at ${this.stopSequence.length} stations on time`,
      hint: `Next ${target.name} · ${Math.max(0, Math.round(distance))} m · brake with A at the mark`,
    };
  }

  snapshot() {
    const st = this.train.state;
    return {
      mode: this.mode,
      speedKmh: Number(this.train.speedKmh.toFixed(1)),
      positionS: Number(this.route.wrapS(st.s).toFixed(1)),
      targetStation: this.targetStation?.name,
      targetDistance: Number(this.route.ahead(st.s, this.targetStation?.stopS ?? 0).toFixed(1)),
      tractionNotch: st.tractionNotch,
      brakeNotch: st.brakeNotch,
      reverser: st.reverser,
      combo: this.combo ?? 0,
      emergency: st.emergency,
      doorsOpen: st.doorsOpen,
      brakePipe: Number(st.brakePipe.toFixed(0)),
      brakeCylinder: Number(st.brakeCylinder.toFixed(0)),
      score: Math.round(this.totalScore),
      clock: formatClock(this.clockBase + this.clockElapsed),
      targetArrival: this.targetArrival != null ? formatClock(this.clockBase + this.targetArrival) : null,
      doorCapacityPenalty: this.doorCapacityPenalty ?? 0,
      doorObstructions: this.doorObstructions ?? 0,
      redLightEvents: this.redLightEvents ?? 0,
    };
  }
}
