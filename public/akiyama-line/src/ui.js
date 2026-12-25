import { TUNING, TRAIN } from './tuning.js';

const $ = (id) => document.getElementById(id);
let callbackOptions = [];

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600) % 24;
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

function signed(value, digits = 1) {
  return `${value >= 0 ? '+' : ''}${value.toFixed(digits)}`;
}

export class UI {
  constructor(route) {
    this.route = route;
    this.callbacks = {};
    this.toastTimers = new Set();
    this.paTimer = null;
    this.lastSignal = null;
    this.buildLineMap();
    this.buildNotches();
    this.#bindStatic();
  }

  bind(callbacks) {
    this.callbacks = callbacks;
    $('startBtn')?.addEventListener('click', () => callbacks.onStart?.());
    $('campaignBtn')?.addEventListener('click', () => callbacks.onCampaign?.());
    $('campaignList')?.addEventListener('click', (event) => {
      const button = event.target.closest('[data-level]');
      if (!button) return;
      this.selectedCampaignIndex = Number(button.dataset.level);
      for (const row of document.querySelectorAll('.campaign-level')) {
        row.classList.toggle('selected', Number(row.dataset.level) === this.selectedCampaignIndex);
      }
      this.renderCampaignDetail();
    });
    $('campaignStartBtn')?.addEventListener('click', () => {
      if (Number.isInteger(this.selectedCampaignIndex)) callbacks.onCampaignLevel?.(this.selectedCampaignIndex);
    });
    $('resultCampaignNextBtn')?.addEventListener('click', () => callbacks.onCampaignNext?.());
    $('coachStartBtn')?.addEventListener('click', () => this.coachStart?.());
    $('coachSkipBtn')?.addEventListener('click', () => this.coachSkip?.());
    $('continueBtn')?.addEventListener('click', () => callbacks.onContinue?.());
    $('helpBtn')?.addEventListener('click', () => callbacks.onHelp?.());
    $('careerBtn')?.addEventListener('click', () => callbacks.onCareer?.());
    $('pauseHelpBtn')?.addEventListener('click', () => callbacks.onHelp?.());
    $('resumeBtn')?.addEventListener('click', () => callbacks.onResume?.());
    $('restartBtn')?.addEventListener('click', () => callbacks.onRestart?.());
    $('menuBtn')?.addEventListener('click', () => callbacks.onMenu?.());
    $('resultNextBtn')?.addEventListener('click', () => callbacks.onNextService?.());
    $('resultRestartBtn')?.addEventListener('click', () => callbacks.onRestart?.());
    $('resultMenuBtn')?.addEventListener('click', () => callbacks.onMenu?.());
    $('menuSoundBtn')?.addEventListener('click', () => callbacks.onToggleSound?.());
    $('pauseSoundBtn')?.addEventListener('click', () => callbacks.onToggleSound?.());
    $('menuWeatherBtn')?.addEventListener('click', () => callbacks.onToggleWeather?.());
    $('pauseWeatherBtn')?.addEventListener('click', () => callbacks.onToggleWeather?.());
    $('menuQualityBtn')?.addEventListener('click', () => callbacks.onCycleQuality?.());
    $('pauseQualityBtn')?.addEventListener('click', () => callbacks.onCycleQuality?.());
    $('pauseCinematicBtn')?.addEventListener('click', () => callbacks.onToggleCinematic?.());
    $('doorBtn')?.addEventListener('click', () => callbacks.onDoor?.());
    $('cabDoorBtn')?.addEventListener('click', () => callbacks.onDoor?.());
    $('shuntActionBtn')?.addEventListener('click', () => callbacks.onShuntAction?.());
    $('shuntLoadBtn')?.addEventListener('click', () => callbacks.onShuntLoad?.());
    $('shuntUnloadBtn')?.addEventListener('click', () => callbacks.onShuntUnload?.());
    $('junctionBtn')?.addEventListener('click', () => callbacks.onJunction?.());
    $('tutorialNextBtn')?.addEventListener('click', () => callbacks.onTutorialNext?.());
    $('tutorialSkipBtn')?.addEventListener('click', () => callbacks.onTutorialSkip?.());
    $('customRunBtn')?.addEventListener('click', () => callbacks.onCustom?.());
    $('customPresetSave')?.addEventListener('click', () => {
      const name = $('customPresetName')?.value?.trim() ?? '';
      callbacks.onCustomSavePreset?.(name, this.customFormSettings());
    });
    $('customPresetLoad')?.addEventListener('click', () => {
      const name = $('customPresetSelect')?.value;
      const preset = (this.customPresets ?? []).find((item) => item.name === name);
      if (preset) {
        this.applyCustomSettings(preset.settings ?? {});
        if ($('customPresetName')) $('customPresetName').value = preset.name;
      }
    });
    $('customPresetDelete')?.addEventListener('click', () => {
      const name = $('customPresetSelect')?.value;
      if (name) callbacks.onCustomDeletePreset?.(name);
    });
    $('customShareBtn')?.addEventListener('click', () => {
      const code = this.encodeCustomSettings(this.customFormSettings());
      const input = $('customShareCode');
      if (input) input.value = code;
      navigator.clipboard?.writeText?.(code)?.catch?.(() => {});
      this.toast('Code made', 'good', 2400);
    });
    $('customImportBtn')?.addEventListener('click', () => {
      const code = $('customShareCode')?.value ?? '';
      const settings = this.decodeCustomSettings(code);
      if (!settings) {
        this.toast('Code not valid', 'bad', 2600);
        return;
      }
      this.applyCustomSettings(settings);
      this.toast('Code loaded', 'good', 2400);
    });
    $('garageList')?.addEventListener('click', (event) => {
      const button = event.target.closest('[data-buy]');
      if (button) callbacks.onBuyUpgrade?.(button.dataset.buy);
      const repair = event.target.closest('[data-repair]');
      if (repair) callbacks.onRepairTrain?.();
    });
    $('resumeShiftBtn')?.addEventListener('click', () => callbacks.onResumeShift?.());
    $('abandonShiftBtn')?.addEventListener('click', () => callbacks.onAbandonShift?.());
    $('careerStartBtn')?.addEventListener('click', () => {
      const plan = [0, 1, 2].map((i) => $(`careerSlot${i}`)?.value ?? 'loop');
      callbacks.onCareerPlan?.(plan);
    });
    $('dailyBtn')?.addEventListener('click', () => callbacks.onDaily?.());
    $('weeklyBtn')?.addEventListener('click', () => callbacks.onWeekly?.());
    $('garageBtn')?.addEventListener('click', () => callbacks.onGarage?.());
    $('leaderboardBtn')?.addEventListener('click', () => callbacks.onLeaderboard?.());
    $('specialBtn')?.addEventListener('click', () => callbacks.onSpecial?.());
    $('achievementsBtn')?.addEventListener('click', () => callbacks.onAchievements?.());
    $('codexBtn')?.addEventListener('click', () => callbacks.onCodex?.());
    $('tutorialBtn')?.addEventListener('click', () => callbacks.onTutorialGuide?.());
    $('dailyGoalsBtn')?.addEventListener('click', () => callbacks.onDailyGoals?.());
    $('weeklyGoalsBtn')?.addEventListener('click', () => callbacks.onWeeklyGoals?.());
    $('medalBtn')?.addEventListener('click', () => callbacks.onMedals?.());
    $('dailyGoalsList')?.addEventListener('click', (event) => { const button = event.target.closest('[data-daily-goal]'); if (button) callbacks.onDailyClaim?.(button.dataset.dailyGoal, button.dataset.goalPeriod ?? 'daily'); });
    $('medalRewards')?.addEventListener('click', (event) => { const button = event.target.closest('[data-medal-reward]'); if (button) callbacks.onMedalClaim?.(button.dataset.medalReward); });
    document.querySelectorAll('[data-goal-period]').forEach((button) => button.addEventListener('click', () => callbacks.onGoalsPeriod?.(button.dataset.goalPeriod)));
    document.querySelectorAll('[data-achievement-filter]').forEach((button) => button.addEventListener('click', () => this.filterAchievements(button.dataset.achievementFilter)));
    $('morePlayBtn')?.addEventListener('click', () => { const extra=$('scenarioExtra'); const open=extra?.classList.toggle('hidden') === false; const btn=$('morePlayBtn'); if (btn) { btn.textContent = open ? 'Less ▴' : 'More ▾'; btn.setAttribute('aria-expanded', String(open)); } });
    $('codexFactBtn')?.addEventListener('click', () => callbacks.onCodex?.());
    document.querySelectorAll('[data-menu-mode]').forEach((button) => button.addEventListener('click', () => this.setMenuMode(button.dataset.menuMode, true)));
    $('customStartBtn')?.addEventListener('click', () => {
      callbacks.onCustomStart?.(this.customFormSettings());
    });
    document.querySelectorAll('[data-dispatch]').forEach((button) => {
      button.addEventListener('click', () => callbacks.onAIDispatch?.(button.dataset.dispatch));
    });
    document.querySelectorAll('[data-platform]').forEach((button) => {
      button.addEventListener('click', () => callbacks.onPlatform?.(button.dataset.platform));
    });
    document.querySelectorAll('[data-cab-switch]').forEach((button) => {
      button.addEventListener('click', () => callbacks.onCabSwitch?.(button.dataset.cabSwitch));
    });    $('dispatchCloseBtn')?.addEventListener('click', () => callbacks.onDispatchClose?.());
    document.querySelectorAll('.scenario-chip').forEach((chip) => {
      chip.addEventListener('click', () => callbacks.onScenario?.(chip.dataset.scenario));
    });
    for (const key of ['master', 'music', 'voice']) {
      const input = $(`${key}Volume`);
      input?.addEventListener('input', () => {
        const value = Number(input.value) / 100;
        const out = $(`${key}VolumeValue`);
        if (out) out.textContent = `${input.value}%`;
        callbacks.onVolumeChange?.(key, value);
      });
    }
    this.#bindTouch();
  }

  #bindStatic() {
    for (const el of document.querySelectorAll('[data-close]')) {
      el.addEventListener('click', () => {
        const id = el.dataset.close;
        this.hide($(id));
        if (id === 'helpModal') this.callbacks.onHelpClosed?.();
      });
    }
    // 只有帮助弹窗允许点击遮罩关闭；暂停与结算必须通过按钮操作
    const help = $('helpModal');
    help?.addEventListener('click', (event) => {
      if (event.target === help) {
        this.hide(help);
        this.callbacks.onHelpClosed?.();
      }
    });
  }

  #bindTouch() {
    const buttons = document.querySelectorAll('#touch [data-touch]');
    const repeatActions = new Set(['tractionUp', 'tractionDown', 'brakeUp', 'brakeDown']);
    for (const button of buttons) {
      const action = button.dataset.touch;
      let timer = null;
      const fire = () => this.callbacks.onTouchAction?.(action);
      const start = (event) => {
        event.preventDefault();
        button.classList.add('active');
        if (action === 'camera') {
          this.callbacks.onCamera?.();
          return;
        }
        if (action === 'pause') {
          this.callbacks.onPause?.();
          return;
        }
        fire();
        if (repeatActions.has(action)) {
          timer = setInterval(fire, 150);
        }
        if (action === 'horn') this.callbacks.onHorn?.(true);
      };
      const end = (event) => {
        if (event) event.preventDefault();
        button.classList.remove('active');
        if (timer) clearInterval(timer);
        timer = null;
        if (action === 'horn') this.callbacks.onHorn?.(false);
      };
      button.addEventListener('pointerdown', start);
      button.addEventListener('pointerup', end);
      button.addEventListener('pointercancel', end);
      button.addEventListener('pointerleave', end);
    }
  }

  buildLineMap() {
    const map = $('lineMap');
    if (!map) return;
    this.lineMode = 'main';
    this.lineLength = this.route.length;
    map.innerHTML = '';
    const L = this.route.length;
    const track = document.createElement('div');
    track.className = 'line-track';
    const fill = document.createElement('i');
    track.appendChild(fill);
    map.appendChild(track);
    this.lineFill = fill;
    this.stationDots = [];
    for (const station of this.route.stations) {
      const el = document.createElement('div');
      el.className = 'line-station';
      el.style.left = `${(station.stopS / L) * 100}%`;
      el.dataset.station = station.index;
      el.tabIndex = 0;
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', `${station.name}`);
      el.addEventListener('click', () => this.callbacks.onStationSelect?.(station.index));
      el.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          this.callbacks.onStationSelect?.(station.index);
        }
      });
      const dot = document.createElement('div');
      dot.className = 'dot';
      el.appendChild(dot);
      const label = document.createElement('div');
      label.className = 'tick';
      label.textContent = station.name;
      el.appendChild(label);
      map.appendChild(el);
      this.stationDots.push({ el, station });
    }
    const train = document.createElement('div');
    train.className = 'train-dot';
    map.appendChild(train);
    this.trainDot = train;
  }

  buildBranchLineMap(branch) {
    const map = $('lineMap');
    if (!map || !branch) return;
    this.lineMode = 'branch';
    this.lineLength = branch.length;
    map.innerHTML = '';
    const track = document.createElement('div');
    track.className = 'line-track';
    const fill = document.createElement('i');
    track.appendChild(fill);
    map.appendChild(track);
    this.lineFill = fill;
    this.stationDots = [];
    for (const station of [
      { key: 'songgu', name: 'Matsutani', stopS: 0, index: 0 },
      { key: 'branch-mine', name: 'Mine End', stopS: branch.length, index: 1 },
    ]) {
      const el = document.createElement('div');
      el.className = 'line-station';
      el.style.left = `${(station.stopS / branch.length) * 100}%`;
      el.dataset.station = station.index;
      const dot = document.createElement('div');
      dot.className = 'dot';
      el.appendChild(dot);
      const label = document.createElement('div');
      label.className = 'tick';
      label.textContent = station.name;
      el.appendChild(label);
      map.appendChild(el);
      this.stationDots.push({ el, station });
    }
    const train = document.createElement('div');
    train.className = 'train-dot';
    map.appendChild(train);
    this.trainDot = train;
  }

  setLineMap(mode, branch = null) {
    if (mode === 'branch') this.buildBranchLineMap(branch);
    else this.buildLineMap();
  }

  buildNotches() {
    const traction = $('tractionNotches');
    const brake = $('brakeNotches');
    if (!traction || !brake) return;
    traction.innerHTML = '';
    brake.innerHTML = '';
    this.tractionCells = [];
    this.brakeCells = [];
    const makeCell = (container, kind, value, list) => {
      const cell = document.createElement('i');
      cell.dataset.notch = value;
      cell.tabIndex = 0;
      cell.setAttribute('role', 'button');
      cell.setAttribute('aria-label', `${kind === 'traction' ? 'Power' : 'Brake'} notch ${value}`);
      const apply = () => this.callbacks?.onNotchChange?.(kind, value);
      cell.addEventListener('click', apply);
      cell.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          apply();
        }
      });
      container.appendChild(cell);
      list.push(cell);
    };
    for (let i = 0; i < TRAIN.tractionNotches; i++) {
      makeCell(traction, 'traction', i + 1, this.tractionCells);
    }
    for (let i = 0; i < TRAIN.brakeNotches; i++) {
      makeCell(brake, 'brake', i + 1, this.brakeCells);
    }
  }

  hide(el) { el?.classList.add('hidden'); }
  show(el) { el?.classList.remove('hidden'); }

  showStationInfo(data = {}) {
    if ($('stationInfoEn')) $('stationInfoEn').textContent = data.en || 'STATION';
    if ($('stationInfoName')) $('stationInfoName').textContent = data.name || '—';
    if ($('stationInfoMeta')) {
      const target = data.isTarget ? ' · next stop' : '';
      $('stationInfoMeta').textContent = `${Number(data.distanceKm ?? 0).toFixed(2)} km away${target}`;
    }
    if ($('stationInfoSchedule')) {
      $('stationInfoSchedule').textContent = data.isTarget && data.scheduled && data.scheduled !== '—'
        ? `Due ${data.scheduled}`
        : 'Not on this run';
    }
    this.show($('stationInfo'));
  }

  hideStationInfo() { this.hide($('stationInfo')); }

  showLoading(text, progress = 0.1) {
    const loading = $('loading');
    loading?.classList.remove('done');
    if (text) $('loadingSub').textContent = text;
    if ($('loadingBar')) $('loadingBar').style.width = `${Math.round(progress * 100)}%`;
  }

  hideLoading() {
    $('loading')?.classList.add('done');
  }

  showMenu() {
    this.show($('menu'));
    this.hide($('hud'));
    this.hide($('touch'));
    this.hide($('pauseModal'));
    this.hide($('resultsModal'));
  }

  hideMenu() {
    this.hide($('menu'));
    this.show($('hud'));
  }

  showHud() { this.show($('hud')); }
  hideHud() { this.hide($('hud')); }

  setTouchVisible(visible) {
    $('touch')?.classList.toggle('hidden', !visible);
  }

  setCabView(cab) {
    $('hud')?.classList.toggle('cab-view', !!cab);
  }

  setRouteSummary(lengthKm, stationCount, spacingLabel) {
    if ($('menuRouteMeta')) $('menuRouteMeta').textContent = `Akiyama Loop · ${lengthKm.toFixed(1)} km · ${stationCount} stations`;
    if ($('factLength')) $('factLength').textContent = lengthKm.toFixed(1);
    if ($('factSpacing') && spacingLabel) $('factSpacing').innerHTML = `${spacingLabel} <small>km</small>`;
  }

  setMenuMode(mode = 'line', selectFirst = false) {
    this.menuMode = mode;
    document.querySelectorAll('[data-menu-mode]').forEach((button) => button.classList.toggle('active', button.dataset.menuMode === mode));
    document.querySelectorAll('.scenario-chip').forEach((chip) => {
      chip.classList.toggle('chip-hidden', (chip.dataset.group ?? 'line') !== mode);
    });
    if (selectFirst) {
      const first = document.querySelector('.scenario-chip.chip-hidden') ? null : document.querySelector('.scenario-chip.active:not(.chip-hidden)') ?? document.querySelector('.scenario-chip:not(.chip-hidden)');
      if (first) callbacks.onScenario?.(first.dataset.scenario);
    }
  }

  openCodex(data) {
    const list = $('codexList');
    if (!list) return;
    list.innerHTML = '';
    const entries = data.entries ?? [];
    this.codexEntriesData = entries;
    for (const entry of entries) {
      const card = document.createElement('div');
      const unlocked = entry.unlocked !== false;
      card.className = `codex-card${unlocked ? '' : ' locked'}`;
      card.tabIndex = 0;
      card.setAttribute('role', 'button');
      card.innerHTML = `<span>${unlocked ? entry.tag ?? 'ARCHIVE' : 'UNDISCOVERED'}</span><b>${unlocked ? entry.title ?? '' : 'Not found'}</b><p>${unlocked ? entry.desc ?? '' : entry.hint ?? 'Keep driving and exploring to find this.'}</p>`;
      const open = () => this.showCodexDetail(entry);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
      list.appendChild(card);
    }
    const found = entries.filter((entry) => entry.unlocked !== false).length;
    if ($('codexProgress')) $('codexProgress').textContent = `${found} / ${entries.length}`;
    if ($('codexBar')) $('codexBar').style.width = `${entries.length ? Math.round((found / entries.length) * 100) : 0}%`;
    if ($('codexCount')) $('codexCount').textContent = `${found} / ${entries.length}`;
    this.show($('codexModal'));
    this.#guardPanel?.('.codex-panel');
  }

  showCodexDetail(entry) {
    if ($('codexDetailTag')) $('codexDetailTag').textContent = entry.tag ?? 'ARCHIVE';
    if ($('codexDetailTitle')) $('codexDetailTitle').textContent = entry.title ?? 'Entry';
    if ($('codexDetailDesc')) $('codexDetailDesc').textContent = entry.desc ?? '';
    if ($('codexDetailHint')) $('codexDetailHint').textContent = entry.unlocked === false ? `How to unlock: ${entry.hint ?? 'Keep driving and exploring.'}` : 'Found';
    this.show($('codexDetailModal'));
    this.#guardPanel?.('.codex-detail-panel');
  }

  setScenario(id) {
    const chips = document.querySelectorAll('.scenario-chip');
    let description = '';
    chips.forEach((chip) => {
      const active = chip.dataset.scenario === id;
      chip.classList.toggle('active', active);
      if (active) description = chip.dataset.desc ?? '';
    });
    if ($('scenarioDesc')) $('scenarioDesc').textContent = description;
    const activeChip = document.querySelector('.scenario-chip.active');
    if (activeChip?.dataset.eyebrow && $('menuEyebrow')) $('menuEyebrow').textContent = activeChip.dataset.eyebrow;
    if (activeChip?.dataset.group) this.setMenuMode(activeChip.dataset.group, false);
  }

  showGarage(data) {
    if ($('garageWallet')) $('garageWallet').textContent = `¥${data.credits ?? 0}`;
    const list = $('garageList');
    if (list) {
      list.innerHTML = '';
      for (const upgrade of data.upgrades ?? []) {
        const row = document.createElement('div');
        row.className = `garage-item${upgrade.owned ? ' owned' : ''}`;
        row.innerHTML = `<div><b>${upgrade.name}</b><span>${upgrade.desc}</span></div>
          <button type="button" class="btn ${upgrade.owned ? 'ghost' : 'primary'}" data-buy="${upgrade.id}" ${upgrade.owned || data.credits < upgrade.cost ? 'disabled' : ''}>
            ${upgrade.owned ? 'Fitted' : `¥${upgrade.cost}`}
          </button>`;
        list.appendChild(row);
      }
      const repair = document.createElement('div');
      repair.className = 'garage-item';
      const cost = data.repairCost ?? 0;
      repair.innerHTML = `<div><b>Train service</b><span>Wear ${data.wear ?? 0}% · emergency stops and speeding add wear</span></div>\n        <button type="button" class="btn ${data.canRepair ? 'primary' : 'ghost'}" data-repair="1" ${data.canRepair ? '' : 'disabled'}>\n          ${(data.wear ?? 0) > 0 ? `¥${cost}` : 'Good shape'}\n        </button>`;
      list.appendChild(repair);
    }
    this.show($('garageModal'));
    this.#guardPanel('.garage-panel');
  }

  showLeaderboard(boards = []) {
    const list = $('leaderboardList');
    if (list) {
      list.innerHTML = '';
      if (!boards.length) {
        const empty = document.createElement('p');
        empty.className = 'pause-sub';
        empty.textContent = 'Nothing yet. Finish a run first.';
        list.appendChild(empty);
      }
      for (const board of boards) {
        const head = document.createElement('div');
        head.className = 'leaderboard-group';
        head.textContent = board.label;
        list.appendChild(head);
        for (const [index, row] of (board.rows ?? []).entries()) {
          const item = document.createElement('div');
          item.className = 'garage-item';
          const date = row.at ? new Date(row.at).toLocaleDateString('zh-CN') : '';
          item.innerHTML = `<div><b>${index + 1}. ${row.grade} · ${Math.round(row.score)} / ${Math.round(row.max)}</b><span>${date}</span></div><span>${row.grade}</span>`;
          list.appendChild(item);
        }
      }
    }
    this.show($('leaderboardModal'));
    this.#guardPanel('.leaderboard-panel');
  }

  showAbandonShift() {
    this.show($('abandonShiftModal'));
    this.#guardPanel('.abandon-panel');
  }

  hideAbandonShift() { this.hide($('abandonShiftModal')); }

  showAchievements(items) {
    const list = Array.isArray(items) ? items : [];
    const total = list.length;
    const unlocked = list.filter((item) => item.unlocked).length;
    if ($('achievementsProgress')) $('achievementsProgress').textContent = `${unlocked} / ${total}`;
    if ($('achievementsBar')) $('achievementsBar').style.width = total ? `${Math.round((unlocked / total) * 100)}%` : '0%';
    const container = $('achievementsList');
    if (container) {
      container.innerHTML = '';
      for (const item of list) {
        const row = document.createElement('div');
        row.className = `achievement-item${item.unlocked ? ' unlocked' : ''}`;
        row.dataset.achievement = item.id;
        row.dataset.category = item.category ?? 'career';
        row.innerHTML = `<i class="achievement-mark" aria-hidden="true">${item.unlocked ? '✓' : '·'}</i>
          <div><b>${item.name}</b><span>${item.desc}</span></div>`;
        container.appendChild(row);
      }
    }
    this.achievementItems = list;
    const labels = { all: 'All', line: 'Loop', freight: 'Freight', career: 'Career', codex: 'Collection' };
    const counts = { all: list.length };
    for (const item of list) counts[item.category ?? 'career'] = (counts[item.category ?? 'career'] ?? 0) + 1;
    document.querySelectorAll('[data-achievement-filter]').forEach((button) => {
      const key = button.dataset.achievementFilter;
      button.textContent = `${labels[key] ?? key} ${counts[key] ?? 0}`;
    });
    this.filterAchievements('all');
    this.show($('achievementsModal'));
    this.#guardPanel('.achievements-panel');
  }

  filterAchievements(category = 'all') {
    document.querySelectorAll('[data-achievement-filter]').forEach((button) => button.classList.toggle('active', button.dataset.achievementFilter === category));
    document.querySelectorAll('#achievementsList .achievement-item').forEach((row) => {
      row.style.display = category === 'all' || row.dataset.category === category ? '' : 'none';
    });
  }

  hideAchievements() { this.hide($('achievementsModal')); }

  showCareerBriefing(data) {
    const plan = data?.plan ?? ['loop', 'rain', 'express'];
    for (let i = 0; i < 3; i++) {
      const select = $(`careerSlot${i}`);
      if (select) select.value = plan[i] ?? 'loop';
    }
    if ($('careerBriefingMeta')) {
      $('careerBriefingMeta').textContent = `¥${data?.wallet ?? 0} · ${data?.rank?.title ?? 'Trainee'} Lv${data?.rank?.level ?? 1} · XP ${data?.xp ?? 0}/${data?.rank?.nextXp ?? 'MAX'} · ${data?.serviceTitle ?? 'Trainee'} · contracts in a row ${data?.contractStreak ?? 0} · badges ${data?.badgeCount ?? 0} · rain, night and express pay more`;
    }
    this.show($('careerModal'));
    this.#guardPanel('.career-panel');
  }

  hideCareerBriefing() { this.hide($('careerModal')); }

  showCustom(presets = []) {
    this.customPresets = Array.isArray(presets) ? presets : [];
    try {
      const saved = JSON.parse(localStorage.getItem('akiyama-custom') || 'null');
      if (saved) this.applyCustomSettings(saved);
    } catch { /* ignore */ }
    this.renderCustomPresets();
    this.show($('customModal'));
    this.#guardPanel('.custom-panel');
  }

  customFormSettings() {
    return {
      base: $('customBase')?.value ?? 'loop',
      weather: $('customWeather')?.value ?? 'clear',
      time: $('customTime')?.value ?? 'dusk',
      difficulty: $('customDifficulty')?.value ?? 'standard',
      faults: $('customFaults')?.value ?? 'normal',
      stops: $('customStops')?.value ?? '6',
      start: $('customStart')?.value ?? '0',
    };
  }

  encodeCustomSettings(settings) {
    try {
      return btoa(unescape(encodeURIComponent(JSON.stringify(settings))));
    } catch {
      return '';
    }
  }

  decodeCustomSettings(code) {
    try {
      const raw = atob(String(code).trim());
      const data = JSON.parse(decodeURIComponent(escape(raw)));
      if (!data || typeof data !== 'object') return null;
      if (!['loop', 'express'].includes(data.base)) return null;
      if (!['clear', 'rain', 'fog'].includes(data.weather)) return null;
      if (!['dusk', 'night'].includes(data.time)) return null;
      if (!['standard', 'tight'].includes(data.difficulty)) return null;
      if (data.faults !== undefined && !['normal', 'high', 'off'].includes(data.faults)) return null;
      if (data.stops !== undefined && !['2', '4', '6'].includes(String(data.stops))) return null;
      const start = String(data.start ?? '0');
      if (!/^[0-5]$/.test(start)) return null;
      return { base: data.base, weather: data.weather, time: data.time, difficulty: data.difficulty, faults: data.faults ?? 'normal', stops: String(data.stops ?? '6'), start };
    } catch {
      return null;
    }
  }

  applyCustomSettings(settings = {}) {
    if ($('customBase') && settings.base) $('customBase').value = settings.base;
    if ($('customWeather') && settings.weather) $('customWeather').value = settings.weather;
    if ($('customTime') && settings.time) $('customTime').value = settings.time;
    if ($('customDifficulty') && settings.difficulty) $('customDifficulty').value = settings.difficulty;
    if ($('customFaults') && settings.faults) $('customFaults').value = settings.faults;
    if ($('customStops') && settings.stops !== undefined) $('customStops').value = String(settings.stops);
    if ($('customStart') && settings.start !== undefined) $('customStart').value = String(settings.start);
  }

  renderCustomPresets() {
    const select = $('customPresetSelect');
    if (!select) return;
    select.innerHTML = '';
    if (!this.customPresets.length) {
      const option = document.createElement('option');
      option.value = '';
      option.textContent = 'No presets yet';
      select.appendChild(option);
      return;
    }
    for (const preset of this.customPresets) {
      const option = document.createElement('option');
      option.value = preset.name;
      option.textContent = preset.name;
      select.appendChild(option);
    }
  }

  updateCustomPresets(presets = []) {
    this.customPresets = Array.isArray(presets) ? presets : [];
    this.renderCustomPresets();
  }

  hideCustom() { this.hide($('customModal')); }

  showDispatchConsole(data) {
    const next = data.nextStation
      ? (data.dwell > 0
        ? ` · at ${data.nextStation} (${Math.ceil(data.dwell)} s)`
        : ` · next ${data.nextStation} in about ${Math.max(0, Math.round(data.nextDistance ?? 0))} m`)
      : '';
    if ($('dispatchInfo')) $('dispatchInfo').textContent = `Train ahead about ${Math.max(0, Math.round(data.distance ?? 0))} m · ${Math.round(data.speed ?? 0)} km/h${next} · you have platform ${data.platform ?? '1'}`;
    this.setDispatchPlatform(data.platform ?? '1');
    this.show($('dispatchModal'));
    this.#guardPanel('.dispatch-panel');
  }

  setDispatchPlatform(platform) {
    for (const button of document.querySelectorAll('[data-platform]')) {
      button.classList.toggle('active', button.dataset.platform === String(platform));
    }
  }

  setCabSwitches(state = {}) {
    for (const button of document.querySelectorAll('[data-cab-switch]')) {
      const on = !!state[button.dataset.cabSwitch];
      button.classList.toggle('active', on);
      button.setAttribute('aria-pressed', String(on));
    }
  }

  setMission(data = {}) {
    if ($('missionTag')) $('missionTag').textContent = data.tag || 'This run';
    if ($('missionText')) $('missionText').textContent = data.text || '';
    if ($('missionHint')) $('missionHint').textContent = data.hint || '';
  }

  setCampaignProgress(data = {}) {
    const total = data.total ?? 10;
    const completed = data.completed ?? 0;
    if ($('campaignBtnMeta')) $('campaignBtnMeta').textContent = `${completed} / ${total}`;
    if ($('campaignProgress')) {
      const stars = data.stars ?? 0;
      const maxStars = data.maxStars ?? total * 3;
      $('campaignProgress').textContent = completed >= total
        ? `All ${total} levels done · ★ ${stars} / ${maxStars} · go for three stars`
        : `${completed} / ${total} levels done · ★ ${stars} / ${maxStars} · finish a level to open the next`;
    }
  }

  showCampaign(data = {}) {
    this.campaignData = data;
    this.setCampaignProgress(data);
    const levels = data.levels ?? [];
    this.selectedCampaignIndex = levels[data.nextIndex ?? 0]?.index ?? levels[0]?.index ?? 0;
    const list = $('campaignList');
    if (list) {
      list.innerHTML = '';
      for (const level of levels) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `campaign-level ${level.unlocked ? 'unlocked' : 'locked'}${level.stars ? ' complete' : ''}${level.index === this.selectedCampaignIndex ? ' selected' : ''}${level.number === 10 ? ' final' : ''}${level.index === data.nextIndex ? ' recommended' : ''}`;
        button.dataset.level = String(level.index);
        button.disabled = false;
        button.setAttribute('aria-disabled', String(!level.unlocked));
        const stars = '★'.repeat(Math.max(0, level.stars)) + '☆'.repeat(Math.max(0, 3 - level.stars));
        const best = level.bestScore ? ` · best ${level.bestScore}` : '';
        const final = level.number === 10 ? 'Last level · ' : '';
        const action = level.unlocked ? (level.index === data.nextIndex ? 'Next up' : level.stars ? 'Play again' : 'Choose') : 'Preview';
        button.innerHTML = `<span class="campaign-num">${String(level.number).padStart(2, '0')}</span><span class="campaign-copy"><b>${level.title}</b><small>${final}${level.subtitle}${best}</small></span><span class="campaign-stars">${stars}</span><em>${action}</em>`;
        list.appendChild(button);
      }
    }
    this.renderCampaignDetail();
    this.show($('campaignModal'));
  }

  renderCampaignDetail() {
    const detail = $('campaignDetail');
    const level = (this.campaignData?.levels ?? []).find((item) => item.index === this.selectedCampaignIndex);
    if (!detail || !level) return;
    const stars = '★'.repeat(Math.max(0, level.stars)) + '☆'.repeat(Math.max(0, 3 - level.stars));
    detail.innerHTML = '';
    const head = document.createElement('div');
    head.className = 'campaign-detail-head';
    head.innerHTML = `<span>Level ${String(level.number).padStart(2, '0')} / 10</span><b>${level.title}</b><em>${stars}</em>`;
    detail.appendChild(head);
    const sub = document.createElement('p');
    sub.textContent = level.subtitle;
    detail.appendChild(sub);
    const goals = document.createElement('ul');
    for (const goal of level.goals ?? []) {
      const item = document.createElement('li');
      item.className = goal.required ? 'required' : '';
      item.textContent = `${goal.required ? 'To pass' : 'Extra goals'} · ${goal.label}`;
      goals.appendChild(item);
    }
    detail.appendChild(goals);
    const env = [];
    const settings = level.settings ?? {};
    if (settings.base === 'express') env.push('Express');
    if (settings.weather === 'rain') env.push('Rain');
    if (settings.weather === 'fog') env.push('Fog');
    if (settings.time === 'night') env.push('Night');
    if (settings.stops) env.push(`${settings.stops} stops`);
    if (settings.faults === 'high') env.push('Faults');
    if (env.length) {
      const tags = document.createElement('p');
      tags.className = 'campaign-env';
      tags.textContent = env.join(' · ');
      detail.appendChild(tags);
    }
    const best = document.createElement('p');
    best.textContent = level.bestScore ? `Best score ${level.bestScore}` : 'Not finished yet';
    detail.appendChild(best);
    if ($('campaignStartBtn')) {
      $('campaignStartBtn').textContent = !level.unlocked ? 'Finish the one before' : level.stars ? 'Play again' : 'Start level';
      $('campaignStartBtn').disabled = !level.unlocked;
    }
  }

  hideCampaign() { this.hide($('campaignModal')); }

  showGoals(period = 'daily', data = {}) {
    const list = $('dailyGoalsList');
    if (!list) return;
    this.goalsPeriod = period;
    document.querySelectorAll('[data-goal-period]').forEach((button) => button.classList.toggle('active', button.dataset.goalPeriod === period));
    const isHistory = period === 'history';
    const isWeekly = period === 'weekly';
    if ($('goalsEyebrow')) $('goalsEyebrow').textContent = isHistory ? 'GOAL HISTORY' : isWeekly ? 'WEEKLY GOALS' : 'DAILY GOALS';
    if ($('dailyGoalsTitle')) $('dailyGoalsTitle').textContent = isHistory ? 'Goals you have claimed' : isWeekly ? 'Small goals for the week' : 'Small goals for today';
    if ($('goalsSub')) {
      $('goalsSub').textContent = isHistory
        ? `Last ${data.count ?? 0} claims, ¥${data.total ?? 0} in all.`
        : isWeekly ? 'Finish runs, make clean stops and earn money. New every Monday.' : 'Finish runs, make clean stops and earn money. New every day.';
    }
    if ($('goalsReset')) {
      $('goalsReset').textContent = data.reset ?? '';
      $('goalsReset').classList.toggle('hidden', !data.reset);
    }
    const streakEl = $('goalStreak');
    if (streakEl) {
      const streak = data.streak;
      streakEl.classList.toggle('hidden', !streak);
      if (streak) {
        const nextText = streak.next
          ? `${Math.max(1, streak.next.days - streak.count)} more days in a row for ¥${streak.next.credits}`
          : 'All streak rewards earned';
        streakEl.innerHTML = `<b>${streak.count} days in a row</b><small>${streak.today ? 'Done today · ' : ''}${nextText}</small>`;
      }
    }
    list.innerHTML = '';
    if (isHistory) {
      for (const entry of data.history ?? []) {
        const row = document.createElement('div');
        row.className = 'daily-goal goal-history-row';
        const when = new Date(entry.at);
        const dateText = `${when.getMonth() + 1}/${when.getDate()} ${String(when.getHours()).padStart(2, '0')}:${String(when.getMinutes()).padStart(2, '0')}`;
        row.innerHTML = `<div><b>${entry.label}</b><small>${entry.period === 'weekly' ? 'Weekly goals' : 'Daily goals'} · ${dateText}</small></div>
          <small class="goal-history-reward">+¥${entry.reward ?? 0}</small>`;
        list.appendChild(row);
      }
      if (!(data.history ?? []).length) {
        const empty = document.createElement('p');
        empty.className = 'goal-history-empty';
        empty.textContent = 'Nothing claimed yet. Finished goals are kept here.';
        list.appendChild(empty);
      }
      this.show($('dailyGoalsModal'));
      this.#guardPanel?.('.daily-goals-panel');
      return;
    }
    for (const goal of data.goals ?? []) {
      const row = document.createElement('div');
      row.className = 'daily-goal';
      const pct = Math.min(100, Math.round(((goal.progress ?? 0) / Math.max(1, goal.target)) * 100));
      row.innerHTML = `<div><b>${goal.label}</b><small>${Math.min(goal.progress ?? 0, goal.target)} / ${goal.target} · reward ¥${goal.reward}</small></div>\n        <button type="button" data-daily-goal="${goal.id}" data-goal-period="${period}" ${goal.met && !goal.claimed ? '' : 'disabled'}>${goal.claimed ? 'Claimed' : goal.met ? 'Claim' : 'Going'}</button>\n        <div class="goal-bar"><i style="width:${pct}%"></i></div>`;
      list.appendChild(row);
    }
    this.show($('dailyGoalsModal'));
    this.#guardPanel?.('.daily-goals-panel');
  }

  showDailyGoals(data = {}) { this.showGoals('daily', data); }
  showWeeklyGoals(data = {}) { this.showGoals('weekly', data); }

  showMedals(data = {}) {
    const list = $('medalPanelList');
    if (!list) return;
    const summary = data.summary ?? {};
    if ($('medalSummary')) {
      $('medalSummary').innerHTML = `<div class="medal-stat gold"><span>Gold</span><b>${summary.gold ?? 0}</b></div>\n        <div class="medal-stat silver"><span>Silver</span><b>${summary.silver ?? 0}</b></div>\n        <div class="medal-stat bronze"><span>Bronze</span><b>${summary.bronze ?? 0}</b></div>\n        <div class="medal-stat"><span>Average best</span><b>${summary.average != null ? `${summary.average.toFixed(2)} m` : '—'}</b></div>`;
    }
    if ($('medalBest')) {
      $('medalBest').textContent = summary.best
        ? `Best stop: ${summary.best.name} · ${summary.best.error.toFixed(2)} m (1st)`
        : 'No stops yet. Your first one goes on the board.';
    }
    if ($('medalCount')) $('medalCount').textContent = `${summary.recorded ?? 0} / ${summary.total ?? 6}`;
    if ($('medalBar')) $('medalBar').style.width = `${Math.round(((summary.recorded ?? 0) / Math.max(1, summary.total ?? 6)) * 100)}%`;
    if ($('medalRewards')) {
      const rewards = data.rewards ?? [];
      $('medalRewards').innerHTML = `<div class="medal-rewards-head"><span>Rewards</span><small>Paid at once</small></div>${rewards.map((reward) => {
        const state = reward.claimed ? 'Claimed' : reward.met ? 'Claim' : `${reward.progress} / ${reward.target}`;
        return `<button type="button" class="medal-reward${reward.met ? ' met' : ''}${reward.claimed ? ' claimed' : ''}" data-medal-reward="${reward.id}" ${reward.met && !reward.claimed ? '' : 'disabled'}><span>${reward.label}</span><b>¥${reward.credits}</b><small>${state}</small></button>`;
      }).join('')}`;
    }
    list.innerHTML = '';
    for (const row of data.stations ?? []) {
      const el = document.createElement('div');
      el.className = `medal-row ${row.medal ?? ''}`;
      el.innerHTML = `<span class="medal-rank">${row.rank ? `#${row.rank}` : '—'}</span><i>${row.medal === 'gold' ? 'G' : row.medal === 'silver' ? 'S' : row.medal === 'bronze' ? 'B' : '—'}</i><b>${row.name} · ${row.en}</b><small>${row.error != null ? `${row.error.toFixed(2)} m` : 'None yet'}</small>`;
      list.appendChild(el);
    }
    this.show($('medalPanelModal'));
    this.#guardPanel?.('.medal-panel');
  }

  showCoach({ onStart, onSkip } = {}) {
    this.coachStart = onStart;
    this.coachSkip = onSkip;
    this.show($('coachModal'));
  }

  hideCoach() { this.hide($('coachModal')); }

  celebrate(data = {}) {
    const root = $('celebration');
    if (!root) return;
    if ($('celebrationTitle')) $('celebrationTitle').textContent = data.title || 'Level complete';
    if ($('celebrationEyebrow')) $('celebrationEyebrow').textContent = data.eyebrow || 'LEVEL CLEAR';
    if ($('celebrationStars')) $('celebrationStars').textContent = `${'★'.repeat(data.stars ?? 1)}${'☆'.repeat(Math.max(0, 3 - (data.stars ?? 1)))}`;
    root.querySelectorAll('.confetti').forEach((el) => el.remove());
    const colors = ['#f2b64b', '#63d79b', '#6db7e8', '#ff7a59', '#f7df9a'];
    for (let i = 0; i < 28; i++) {
      const piece = document.createElement('i');
      piece.className = 'confetti';
      piece.style.left = `${4 + Math.random() * 92}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = `${1.8 + Math.random() * 1.6}s`;
      piece.style.animationDelay = `${Math.random() * 0.45}s`;
      root.appendChild(piece);
    }
    root.classList.remove('hidden');
    clearTimeout(this.celebrationTimer);
    this.celebrationTimer = setTimeout(() => root.classList.add('hidden'), 4200);
  }

  hideDispatchConsole() { this.hide($('dispatchModal')); }

  showShuntPanel(visible) {
    $('shuntPanel')?.classList.toggle('hidden', !visible);
    $('hud')?.classList.toggle('shunt-mode', !!visible);
  }

  updateShuntPanel(data) {
    if (!data) return;
    if ($('shuntPhase')) $('shuntPhase').textContent = data.phase ?? 'Shunting';
    if ($('shuntInstruction')) $('shuntInstruction').textContent = data.instruction ?? '';
    if ($('shuntGuide')) {
      const steps = [
        ['approach', '01 Couple', 'W forward'],
        ['hose', '02 Hose', 'U connect'],
        ['pull', '03 Pull out', 'R + W back'],
        ['push', '04 Push in', 'R + W forward'],
        ['brake', '05 Brakes', 'A ≥ notch 3'],
        ['uncouple', '06 Uncouple', 'U'],
      ];
      const current = steps.findIndex(([key]) => key === data.phaseKey);
      $('shuntGuide').innerHTML = steps.map(([, label, hint], index) => `<span class="${index < current ? 'done' : index === current ? 'active' : ''}"><b>${label}</b><small>${hint}</small></span>`).join('');
    }
    if ($('shuntGap')) $('shuntGap').textContent = `${Math.max(0, Math.round(data.gap ?? 0))} m`;
    if ($('shuntImpact')) $('shuntImpact').textContent = `${(data.impact ?? 0).toFixed(2)} m/s`;
    if ($('shuntCargoType')) $('shuntCargoType').textContent = data.cargo ? `${data.cargo} · ${Math.round((data.cargoMass ?? 0) / 1000)} t` : '—';
    if ($('shuntCargo')) $('shuntCargo').textContent = `${Math.round(data.cargoDamage ?? 0)}%`;
    if ($('shuntTime')) $('shuntTime').textContent = `${Math.round(data.elapsed ?? 0)} s`;
    if ($('shuntLoaded')) $('shuntLoaded').textContent = data.loading ? 'Loading' : data.loaded ? 'Loaded' : 'Empty';
    if ($('shuntDelivered')) $('shuntDelivered').textContent = data.unloading ? 'Unloading' : data.unloaded ? 'Delivered' : 'Not yet';
    if ($('shuntDock')) $('shuntDock').textContent = data.dock ? `Bay ${data.dock}` : '—';
    if ($('shuntQueue')) $('shuntQueue').textContent = `${data.queue ?? 0}`;
    if ($('shuntCrane')) $('shuntCrane').textContent = data.craneBusy ? 'Busy' : 'Idle';
    if ($('junctionBtn')) {
      $('junctionBtn').classList.toggle('hidden', !data.junction);
      $('junctionBtn').textContent = data.junctionLabel ?? 'Take the branch';
    }
    if ($('shuntBaseFreight')) $('shuntBaseFreight').textContent = `¥${data.baseFreight ?? 0}`;
    if ($('shuntLoadBonus')) $('shuntLoadBonus').textContent = `¥${data.loadBonus ?? 0}`;
    if ($('shuntUnloadBonus')) $('shuntUnloadBonus').textContent = `¥${data.unloadBonus ?? 0}`;
    if ($('shuntDamagePenalty')) $('shuntDamagePenalty').textContent = `-¥${data.damagePenalty ?? 0}`;
    if ($('shuntEstimated')) $('shuntEstimated').textContent = `¥${data.estimatedPayout ?? 0}`;
    const actionBtn = $('shuntActionBtn');
    if (actionBtn) {
      const active = data.phaseKey === 'hose' || data.phaseKey === 'uncouple';
      actionBtn.classList.toggle('hidden', !active);
      if (data.phaseKey === 'hose') actionBtn.innerHTML = 'Connect hose <kbd>U</kbd>';
      else if (data.phaseKey === 'uncouple') actionBtn.innerHTML = 'Uncouple <kbd>U</kbd>';
    }
    const loadBtn = $('shuntLoadBtn');
    if (loadBtn) {
      loadBtn.classList.toggle('hidden', !data.canLoad && !data.loading);
      loadBtn.disabled = !!data.loading;
      loadBtn.textContent = data.loading ? `Loading ${Math.round(data.loadProgress ?? 0)} / ${data.loadDuration ?? 8} s` : 'Load';
    }
    const unloadBtn = $('shuntUnloadBtn');
    if (unloadBtn) {
      unloadBtn.classList.toggle('hidden', !data.canUnload && !data.unloading);
      unloadBtn.disabled = !!data.unloading;
      unloadBtn.textContent = data.unloading ? `Unloading ${Math.round(data.unloadProgress ?? 0)} / ${data.unloadDuration ?? 6} s` : 'Unload';
    }
    this.showShuntPanel(true);
  }

  showIncident(data) {
    const modal = $('incidentModal');
    callbackOptions = data.options ?? [];
    if ($('incidentTitle')) $('incidentTitle').textContent = data.title ?? 'Incidents';
    if ($('incidentBody')) $('incidentBody').textContent = data.body ?? '';
    const container = $('incidentOptions');
    if (container) {
      container.innerHTML = '';
      callbackOptions.forEach((option, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `incident-option${option.danger ? ' danger' : ''}`;
        button.innerHTML = `<b>${index + 1}. ${option.label}</b><span>${option.detail ?? ''}</span>`;
        button.addEventListener('click', () => this.callbacks.onIncidentChoice?.(index));
        container.appendChild(button);
      });
    }
    this.show(modal);
    this.#guardPanel('.incident-panel');
  }

  hideIncident() {
    this.hide($('incidentModal'));
  }

  showPhotoMode(show) {
    const el = $('photoHud');
    if (!el) return;
    el.classList.toggle('hidden', !show);
    if (show) this.hideHud(); else this.showHud();
  }

  showCinematic(place, title) {
    const el = $('cinematic');
    if (!el) return;
    if ($('cinePlace')) $('cinePlace').textContent = place;
    if ($('cineTitle')) $('cineTitle').textContent = title;
    el.classList.remove('hidden');
    if ($('cineVeil')) $('cineVeil').style.opacity = '0';
  }

  coverCinematic() {
    if ($('cineVeil')) $('cineVeil').style.opacity = '1';
  }

  hideCinematic() {
    $('cinematic')?.classList.add('hidden');
  }

  setCinematicLabel(enabled) {
    if ($('pauseCinematicBtn')) $('pauseCinematicBtn').textContent = `Opening shot: ${enabled ? 'on' : 'off'}`;
  }

  setCareerButton(data) {
    if (!data) return;
    if ($('careerBtnLabel')) {
      $('careerBtnLabel').textContent = data.shift ? `Continue shift ${data.shift.index + 1}/${data.shift.total}` : 'Career shifts';
    }
    if ($('careerBtnMeta')) $('careerBtnMeta').textContent = `Lv${data.level} · ¥${data.credits}`;
    if ($('careerBtn')) $('careerBtn').title = `¥${data.credits} · ${data.rank} · ${data.services} runs done`;
    if ($('specialBtn')) $('specialBtn').classList.toggle('hidden', (data.bestContractStreak ?? 0) < 3);
  }

  showTutorial(data = {}) {
    const panel = $('tutorialPanel');
    if (!panel) return;
    if ($('tutorialCount')) $('tutorialCount').textContent = `Lesson ${data.index + 1} / ${data.total}`;
    if ($('tutorialTitle')) $('tutorialTitle').textContent = data.title ?? '';
    if ($('tutorialText')) $('tutorialText').textContent = data.text ?? '';
    panel.classList.remove('hidden');
  }

  hideTutorial() { $('tutorialPanel')?.classList.add('hidden'); }

  showAchievementUnlock(def) {
    const el = $('achievementUnlock');
    if (!el) return;
    if ($('achievementUnlockName')) $('achievementUnlockName').textContent = def?.name ?? 'Achievement';
    if ($('achievementUnlockDesc')) $('achievementUnlockDesc').textContent = def?.desc ?? '';
    el.classList.remove('hidden');
    if (this.achievementUnlockTimer) clearTimeout(this.achievementUnlockTimer);
    requestAnimationFrame(() => el.classList.add('show'));
    this.achievementUnlockTimer = setTimeout(() => {
      el.classList.remove('show');
      this.achievementUnlockTimer = setTimeout(() => el.classList.add('hidden'), 260);
    }, 3800);
  }

  setAchievementCount(count, total) {
    const el = $('achievementCount');
    if (el) el.textContent = `${count} / ${total}`;
  }

  setStationMedals(medals = {}) {
    this.stationMedals = medals;
    for (const dot of this.stationDots ?? []) {
      const key = dot.station.key;
      const error = medals?.[key];
      dot.el.classList.remove('medal-gold', 'medal-silver', 'medal-bronze');
      if (Number.isFinite(error)) {
        const medal = error <= 0.45 ? 'gold' : error <= 0.9 ? 'silver' : error <= 1.5 ? 'bronze' : null;
        if (medal) dot.el.classList.add(`medal-${medal}`);
        dot.el.title = Number.isFinite(error) ? `Best stop ${error.toFixed(2)} m` : '';
      }
    }
  }

  setCodexCount(count, total) {
    const el = $('codexCount');
    if (el) el.textContent = `${count} / ${total}`;
  }

  setContinueAvailable(available) {
    const button = $('continueBtn');
    if (!button) return;
    button.classList.toggle('hidden', !available);
  }

  setBestScore(score) {
    const el = $('bestScore');
    if (el) el.textContent = score > 0 ? `${score}` : '—';
  }

  setSoundLabel(muted) {
    const text = muted ? 'Sound: off' : 'Sound: on';
    if ($('menuSoundBtn')) $('menuSoundBtn').textContent = text;
    if ($('pauseSoundBtn')) $('pauseSoundBtn').textContent = `Sound: ${muted ? 'off' : 'on'}`;
  }

  setWeatherLabel(mode) {
    const label = mode === 'fog' ? 'Fog' : (mode === 'rain' || mode === true) ? 'Rain' : 'Clear';
    if ($('menuWeatherBtn')) $('menuWeatherBtn').textContent = `Weather: ${label}`;
    if ($('pauseWeatherBtn')) $('pauseWeatherBtn').textContent = `Weather: ${label}`;
  }

  setQualityLabel(name) {
    const labels = { high: 'High', balanced: 'Medium', low: 'Low' };
    if ($('menuQualityBtn')) $('menuQualityBtn').textContent = `Graphics: ${labels[name] ?? name}`;
    if ($('pauseQualityBtn')) $('pauseQualityBtn').textContent = `Graphics: ${labels[name] ?? name}`;
  }

  setVolumeValues({ master, music, voice }) {
    const values = { master, music, voice };
    for (const [key, value] of Object.entries(values)) {
      const input = $(`${key}Volume`);
      const out = $(`${key}VolumeValue`);
      const pct = Math.round(value * 100);
      if (input) input.value = String(pct);
      if (out) out.textContent = `${pct}%`;
    }
  }

  announce(text, duration = 6200) {
    const banner = $('paBanner');
    const label = $('paText');
    if (!banner || !label) return;
    label.textContent = text;
    banner.classList.remove('hidden');
    if (this.paTimer) clearTimeout(this.paTimer);
    this.paTimer = setTimeout(() => banner.classList.add('hidden'), duration);
  }

  clearAnnouncement() {
    if (this.paTimer) clearTimeout(this.paTimer);
    $('paBanner')?.classList.add('hidden');
  }

  toast(text, kind = 'info', duration = 3200) {
    const container = $('toasts');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast ${kind}`;
    el.textContent = text;
    container.appendChild(el);
    while (container.children.length > 4) container.removeChild(container.firstElementChild);
    const timer = setTimeout(() => {
      el.classList.add('out');
      setTimeout(() => {
        el.remove();
        this.toastTimers.delete(timer);
      }, 380);
    }, duration);
    this.toastTimers.add(timer);
  }

  clearToasts() {
    const container = $('toasts');
    if (container) container.innerHTML = '';
    for (const timer of this.toastTimers) clearTimeout(timer);
    this.toastTimers.clear();
  }

  updateHud(data) {
    if ($('hudClock')) $('hudClock').textContent = formatClock(data.clock);
    if ($('nextStationLabel')) $('nextStationLabel').textContent = data.nextStation ? `Next · ${data.nextStation.name}${data.platform ? ` · platform ${data.platform}` : ''}` : 'Waiting';
    if ($('nextStationDist')) $('nextStationDist').textContent = data.nextStation ? `${(data.nextStationDistance / 1000).toFixed(2)} km` : '—';

    const shiftStrip = $('careerShiftStrip');
    if (shiftStrip) {
      const cs = data.careerShift;
      shiftStrip.classList.toggle('hidden', !cs);
      if (cs) {
        $('careerShiftProgress').textContent = `${cs.index + 1} / ${cs.total}`;
        $('careerShiftPlan').textContent = cs.plan?.join(' → ') ?? '';
      }
    }
    const lineLength = this.lineLength ?? this.route.length;
    if (this.trainDot) this.trainDot.style.left = `${(data.s / lineLength) * 100}%`;
    if (this.lineFill) this.lineFill.style.width = `${(data.s / lineLength) * 100}%`;
    for (const dot of this.stationDots) {
      const isNext = data.nextStation && dot.station.key === data.nextStation.key;
      const passed = data.passedStationKeys?.has(dot.station.key);
      dot.el.classList.toggle('next', !!isNext);
      dot.el.classList.toggle('passed', !!passed && !isNext);
    }

    // 信号
    const sig = data.signal ?? { aspect: 'green', distance: 0 };
    $('signalIcon').querySelectorAll('.lamp').forEach((lamp) => {
      lamp.classList.toggle('on', lamp.classList.contains(sig.aspect));
    });
    const signalLabels = { green: 'Green · go', yellow: 'Yellow · get ready to stop', red: 'Red · stop' };
    if ($('signalText')) $('signalText').textContent = signalLabels[sig.aspect] ?? 'Green · go';
    if ($('signalDist')) $('signalDist').textContent = sig.distance > 0 ? `${Math.round(sig.distance)} m` : '—';

    // 限速
    const limit = data.limit;
    if ($('limitSign')) {
      $('limitSign').textContent = String(limit);
      $('limitSign').classList.toggle('warn', data.speedKmh > limit + ROUTE_OVERSPEED_TOLERANCE && data.speedKmh <= limit + 8);
      $('limitSign').classList.toggle('danger', data.speedKmh > limit + 8);
    }
    if ($('limitText')) $('limitText').textContent = `${limit} km/h`;
    if ($('nextLimitText')) {
      $('nextLimitText').textContent = data.nextLimit
        ? `${Math.round(data.nextLimit.distance)} m ahead · ${data.nextLimit.limitKmh}`
        : 'Next 120';
    }

    // 速度
    if ($('speedValue')) $('speedValue').textContent = String(Math.round(data.speedKmh));
    if ($('speedBar')) $('speedBar').style.width = `${Math.min(100, (data.speedKmh / TRAIN.maxSpeedKmh) * 100)}%`;
    if ($('speedLimitMark')) $('speedLimitMark').style.left = `${Math.min(100, (limit / TRAIN.maxSpeedKmh) * 100)}%`;
    if ($('gradeText')) $('gradeText').textContent = `Grade ${signed(data.grade, 1)}‰`;
    if ($('teText')) $('teText').textContent = `Pull ${Math.round(data.tractiveForce / 1000)} kN`;
    if ($('comboBadge')) {
      const combo = Number(data.combo ?? 0);
      $('comboBadge').textContent = `Combo ×${combo}`;
      $('comboBadge').classList.toggle('hidden', combo < 1);
      $('comboBadge').classList.toggle('hot', combo >= 3);
    }

    // 档位
    if ($('tractionNotch')) $('tractionNotch').textContent = String(data.tractionNotch);
    if ($('brakeNotch')) $('brakeNotch').textContent = data.emergency ? 'EB' : String(data.brakeNotch);
    this.tractionCells?.forEach((cell, i) => cell.classList.toggle('on', i < data.tractionNotch));
    this.brakeCells?.forEach((cell, i) => cell.classList.toggle('on', i < data.brakeNotch));
    const direction = Number(data.reverser ?? 1);
    document.querySelectorAll('#directionOptions i').forEach((option) => option.classList.toggle('active', Number(option.dataset.direction) === direction));
    if ($('doorState')) {
      $('doorState').textContent = data.doorsOpen ? 'Doors open' : 'Doors closed';
      $('doorState').classList.toggle('open', !!data.doorsOpen);
    }

    // 压力
    if ($('bpValue')) $('bpValue').textContent = String(Math.round(data.brakePipe));
    if ($('bcValue')) $('bcValue').textContent = String(Math.round(data.brakeCylinder));
    if ($('modeValue')) $('modeValue').textContent = data.emergency ? 'Emergency brake' : data.tractionNotch > 0 ? 'Power' : data.brakeDecel > 0.06 ? 'Brake' : 'Coast';
    if ($('safetyValue')) $('safetyValue').textContent = data.safety ?? 'Safety on';

    // 分数与准点
    if ($('scoreValue')) $('scoreValue').textContent = String(Math.round(data.score));
    if ($('puncValue')) {
      const d = data.scheduleDelta;
      $('puncValue').textContent = Number.isFinite(d) ? `${d >= 0 ? '+' : ''}${Math.round(d)} s` : '—';
      const chip = $('puncChip');
      chip.classList.toggle('early', Number.isFinite(d) && d < -20);
      chip.classList.toggle('late', Number.isFinite(d) && d > 20);
      chip.classList.toggle('verylate', Number.isFinite(d) && d > 45);
    }

    // 停车引导
    const guide = $('stopGuide');
    const cabStop = $('cabStopReadout');
    if (cabStop) {
      if (data.guide && data.guide.visible) {
        cabStop.classList.remove('hidden');
        $('cabStopDist').textContent = `${Math.max(0, Math.round(data.guide.distance))} m`;
        $('cabStopNotch').textContent = data.guide.notch;
        if ($('cabStopBrake')) {
          $('cabStopBrake').textContent = `Brake ${Math.round(data.guide.brakeDistance ?? 0)} m`;
          $('cabStopBrake').classList.toggle('warn', !!data.guide.brakeWarn);
        }
        $('cabStopDelta').textContent = data.guide.deltaLabel;
      } else {
        cabStop.classList.add('hidden');
      }
    }
    const cabDoor = $('cabDoorReadout');
    if (cabDoor) cabDoor.classList.toggle('hidden', !data.doorsOpen);

    if (data.guide && data.guide.visible) {
      guide.classList.remove('hidden');
      $('guideStation').textContent = `${data.guide.stationName} mark`;
      $('guideDist').textContent = `${Math.max(0, Math.round(data.guide.distance))} m`;
      $('guideBar').style.width = `${Math.max(0, Math.min(100, 100 - (data.guide.distance / 900) * 100))}%`;
      $('guideTip').textContent = data.guide.tip;
      $('guideNotch').textContent = data.guide.notch;
      if ($('guideBrake')) {
        $('guideBrake').textContent = `${Math.round(data.guide.brakeDistance ?? 0)} m`;
        $('guideBrake').classList.toggle('warn', !!data.guide.brakeWarn);
      }
      $('guideSched').textContent = `Due ${data.guide.scheduled} · ${data.guide.deltaLabel}`;
    } else {
      guide.classList.add('hidden');
    }

    // 牵引联锁提示
    const leverHint = $('leverHint');
    if (leverHint) {
      if (data.interlock) {
        leverHint.textContent = 'Doors open · power locked';
        leverHint.style.color = 'var(--amber)';
      } else {
        leverHint.textContent = 'Hold to keep changing';
        leverHint.style.color = '';
      }
    }

    // 司机提示
    if ($('assistText')) $('assistText').textContent = data.assist;

    // 超速闪烁
    $('overspeedFx')?.classList.toggle('hidden', !data.overspeed);

    // 触屏数字
    if ($('touchTraction')) $('touchTraction').textContent = String(data.tractionNotch);
    if ($('touchBrake')) $('touchBrake').textContent = data.emergency ? 'EB' : String(data.brakeNotch);
  }

  showDoors(data) {
    const panel = $('doorsPanel');
    if (!panel) return;
    panel.classList.remove('hidden');
    $('doorStationName').textContent = `${data.stationName}`;
    const badge = $('doorBadge');
    badge.textContent = data.badge;
    badge.className = `badge ${data.badgeKind ?? 'good'}`;
    $('doorStopErr').textContent = `${signed(data.stopError, 1)} m`;
    $('doorPunc').textContent = `${data.punc >= 0 ? '+' : ''}${Math.round(data.punc)} s`;
    $('doorDwell').textContent = `${Math.round(data.dwell)} s${data.overstay > 0 ? ` · ${Math.round(data.overstay)} s over` : ''}`;
    if ($('doorBoarding')) {
      $('doorBoarding').textContent = `↑${data.boarding ?? 0} / ↓${data.alighting ?? 0} · aboard ${data.onboard ?? 0}${data.leftBehind ? ` · ${data.leftBehind} left behind` : ''}`;
    }
    if ($('doorSatisfaction')) $('doorSatisfaction').textContent = `${Math.round(data.satisfaction ?? 100)}%${data.comfortPenalty ? ` · comfort −${data.comfortPenalty}` : ''}`;
    if ($('cabDoorFlow')) $('cabDoorFlow').textContent = `↑${data.boarding ?? 0} / ↓${data.alighting ?? 0} · ${data.onboard ?? 0}`;
    $('doorNote').textContent = data.note;
    const button = $('doorBtn');
    if (!data.doorsOpen) {
      button.innerHTML = `Open doors <kbd>T</kbd>`;
      button.disabled = false;
      button.style.opacity = '1';
    } else if (data.canClose === false) {
      button.innerHTML = `Boarding ${Math.ceil(data.remaining ?? 0)} s`;
      button.disabled = true;
      button.style.opacity = '0.58';
    } else {
      button.innerHTML = `Close doors <kbd>T</kbd>`;
      button.disabled = false;
      button.style.opacity = '1';
    }
  }

  hideDoors() {
    $('doorsPanel')?.classList.add('hidden');
  }

  showDepartHint(show) {
    $('departHint')?.classList.toggle('hidden', !show);
  }

  showPause() {
    this.show($('pauseModal'));
    this.#guardPanel('.pause-panel');
  }

  #guardPanel(selector, ms = 350) {
    const panel = document.querySelector(selector);
    if (!panel) return;
    panel.style.pointerEvents = 'none';
    setTimeout(() => { panel.style.pointerEvents = ''; }, ms);
  }
  hidePause() { this.hide($('pauseModal')); }

  showHelp() {
    this.show($('helpModal'));
    $('pauseModal')?.classList.add('hidden');
    this.#guardPanel('.help-panel');
  }
  hideHelp() { this.hide($('helpModal')); }
  helpVisible() { return !$('helpModal')?.classList.contains('hidden'); }
  pauseVisible() { return !$('pauseModal')?.classList.contains('hidden'); }
  resultsVisible() { return !$('resultsModal')?.classList.contains('hidden'); }

  showResults(data) {
    this.hide($('pauseModal'));
    this.show($('resultsModal'));
    $('resultGrade').textContent = data.grade;
    $('resultSub').textContent = data.scenario ? `${data.scenario} · ${data.sub}` : data.sub;
    $('resultStop').textContent = data.stop;
    $('resultPunc').textContent = data.punc;
    $('resultSpeed').textContent = data.speed;
    $('resultComfort').textContent = data.comfort;
    if ($('resultPassenger')) $('resultPassenger').textContent = data.passenger ?? '—';
    $('resultScore').textContent = String(data.score);
    $('resultEnergy').textContent = data.energy;
    const career = data.career;
    if ($('resultCareer')) {
      if (career) {
        let text = career.failed
          ? `Not completed · shift over · no pay · ¥${career.credits} · ${career.rank} Lv${career.level}`
          : `${career.freight ? 'Shunting pay' : 'Pay'} ¥${career.payout} · +${career.xp} XP · total ¥${career.credits} · ${career.rank} Lv${career.level}${career.rankBonus > 1 ? ` · rank bonus +${Math.round((career.rankBonus - 1) * 100)}%` : ''}${career.maintenance ? ` · repairs ¥${career.maintenance}` : ''}`;
        if (career.contractLabel) text += ` · contract “${career.contractLabel}” ${career.contractMet ? 'met' : 'missed'}${career.contractBonus ? ` ${career.contractBonus > 0 ? '+' : ''}¥${career.contractBonus}` : ''} · streak ${career.contractStreak ?? 0}${career.streakBonus ? ` (+¥${career.streakBonus})` : ''} · ${career.serviceTitle ?? ''}`;
        if (career.freightContract) text += ` · freight contract “${career.freightContract.label}” ${career.freightContract.met ? 'met' : 'missed'}${career.freightContract.bonus ? (career.freightContract.bonus > 0 ? ` +¥${career.freightContract.bonus}` : ` -¥${Math.abs(career.freightContract.bonus)}`) : ''}`;
        if (career.specialBonus) text += ` · special bonus +¥${career.specialBonus}`;
        if (career.newBadge) text += ` · new badge “${career.newBadge.name}”`;
        if (!career.failed && career.shift?.completed) text += ` · shift done, ¥${career.shift.credits} in all`;
        else if (!career.failed && career.shift?.hasNext) text += ` · run ${career.shift.index}/${career.shift.total}`;
        $('resultCareer').textContent = text;
      } else {
        $('resultCareer').textContent = '';
      }
    }
    const resultCampaign = $('resultCampaign');
    if (resultCampaign) {
      resultCampaign.innerHTML = '';
      if (data.campaign) {
        const c = data.campaign;
        const head = document.createElement('div');
        head.className = 'campaign-result-head';
        head.innerHTML = `<span>Level ${c.index + 1} / 10</span><b>${c.level}</b><em>${'★'.repeat(c.stars)}${'☆'.repeat(Math.max(0, 3 - c.stars))}</em>`;
        resultCampaign.appendChild(head);
        const goals = document.createElement('div');
        goals.className = 'campaign-result-goals';
        for (const goal of c.goals ?? []) {
          const row = document.createElement('span');
          row.className = goal.met ? 'met' : 'miss';
          row.textContent = `${goal.met ? '✓' : '○'} ${goal.label}`;
          goals.appendChild(row);
        }
        resultCampaign.appendChild(goals);
        const note = document.createElement('p');
        note.textContent = c.passed
          ? (c.nextIndex == null ? 'All levels done. Go for three stars.' : `Level ${c.nextIndex + 1} is open.`)
          : 'Not passed yet. Check the goals and try again.';
        resultCampaign.appendChild(note);
        if (Array.isArray(c.tips) && c.tips.length) {
          const tips = document.createElement('ul');
          tips.className = 'campaign-tips';
          for (const tip of c.tips) {
            const item = document.createElement('li');
            item.textContent = tip;
            tips.appendChild(item);
          }
          resultCampaign.appendChild(tips);
        }
        resultCampaign.classList.remove('hidden');
      } else {
        resultCampaign.classList.add('hidden');
      }
    }
    const inc = $('resultIncidents');
    if (inc) {      inc.innerHTML = '';
      const events = Array.isArray(data.incidents) ? data.incidents : [];
      if (events.length) {
        const title = document.createElement('h4');
        title.textContent = `Incidents · ${events.length}`;
        inc.appendChild(title);
        for (const event of events) {
          const row = document.createElement('div');
          row.className = 'result-incident-row';
          const extras = `${event.delay ? ` · +${Math.round(event.delay)} s` : ''}${event.penalty ? ` · -${Math.round(event.penalty)} points` : ''}`;
          row.innerHTML = `<b>${event.title}</b><span>${event.choice}${extras}</span>`;
          inc.appendChild(row);
        }
        inc.classList.remove('hidden');
      } else {
        inc.classList.add('hidden');
      }
    }
    const log = $('resultShiftLog');
    if (log) {
      log.innerHTML = '';
      if (career?.shift?.completed && Array.isArray(career.shift.results)) {
        career.shift.results.forEach((entry, index) => {
          const row = document.createElement('div');
          row.className = 'result-shift-row';
          row.innerHTML = `<span>${index + 1}. ${entry.scenario}</span><b>${entry.grade}</b><em>${entry.score} / ${entry.max ?? '—'}</em>`;
          log.appendChild(row);
        });
        log.classList.remove('hidden');
      } else {
        log.classList.add('hidden');
      }
    }
    const next = career?.shift?.hasNext ? career.shift.nextScenario : null;
    if ($('resultNextBtn')) {
      $('resultNextBtn').classList.toggle('hidden', !next || !!data.campaign);
      $('resultNextBtn').textContent = next ? `Next run · ${next}` : 'Next run';
    }
    if ($('resultCampaignNextBtn')) {
      $('resultCampaignNextBtn').classList.toggle('hidden', !(data.campaign?.passed && data.campaign?.nextIndex != null));
    }
    if ($('resultRestartBtn')) $('resultRestartBtn').classList.toggle('hidden', !!next && !data.campaign);
  }

  hideResults() { this.hide($('resultsModal')); }
}

// 与 tuning 保持一致，避免循环依赖
const ROUTE_OVERSPEED_TOLERANCE = 2;
