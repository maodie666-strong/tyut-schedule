import {
  SEMESTER_CONFIG,
  TIME_SLOTS,
  WEEKDAYS,
  DEFAULT_COURSES
} from './schedule-data.js';
import { CAT_THEMES } from './cat-themes.js';

const STORAGE_KEY_COURSES = 'tyut_schedule_courses_v1';
const STORAGE_KEY_PREFS = 'tyut_schedule_prefs_v1';

// ============================================================================
// 状态管理
// ============================================================================

const state = {
  courses: loadCourses(),
  prefs: loadPrefs(),
  currentWeek: getTodayWeekNumber(),
  selectedWeek: 13,
  selectedDay: getTodayWeekday(), // 1..7
  viewMode: 'week', // 'week' | 'day'
  activeCourseId: null,
  currentCatIndex: -1,
  activeBgSlot: 'A',
  catQueue: []
};

// 初始化默认选中周次：如果当前周在 [12, 19] 内则选中当前周，否则回退到第13周
if (
  state.currentWeek >= SEMESTER_CONFIG.minWeek &&
  state.currentWeek <= SEMESTER_CONFIG.maxWeek
) {
  state.selectedWeek = state.currentWeek;
} else {
  state.selectedWeek = SEMESTER_CONFIG.fallbackWeek;
}

// ============================================================================
// 日期与时间工具函数（全部基于本地时间，避免时区偏移）
// ============================================================================

function parseLocalDate(ymd) {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function addDays(date, days) {
  const result = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  result.setDate(result.getDate() + days);
  return result;
}

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function getTodayWeekNumber() {
  const start = parseLocalDate(SEMESTER_CONFIG.week1Monday);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.floor((today - start) / 86400000);
  return Math.floor(diffDays / 7) + 1;
}

function getTodayWeekday() {
  const day = new Date().getDay();
  return day === 0 ? 7 : day;
}

function getDateForWeekDay(week, day) {
  const start = parseLocalDate(SEMESTER_CONFIG.week1Monday);
  return addDays(start, (week - 1) * 7 + (day - 1));
}

function formatMonthDay(date) {
  return `${date.getMonth() + 1}.${date.getDate()}`;
}

function getSlotTimeRange(startPeriod, endPeriod) {
  const startSlot = TIME_SLOTS.find((s) => s.period === startPeriod) || TIME_SLOTS[0];
  const endSlot = TIME_SLOTS.find((s) => s.period === endPeriod) || TIME_SLOTS[TIME_SLOTS.length - 1];
  return {
    start: startSlot.start,
    end: endSlot.end,
    text: `${startSlot.start} - ${endSlot.end}`
  };
}

function formatWeeksSummary(weeks) {
  if (!weeks || weeks.length === 0) return '未设置周次';
  const sorted = [...weeks].sort((a, b) => a - b);
  const ranges = [];
  let start = sorted[0];
  let prev = sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === prev + 1) {
      prev = sorted[i];
    } else {
      ranges.push(start === prev ? `${start}` : `${start}-${prev}`);
      start = sorted[i];
      prev = sorted[i];
    }
  }
  ranges.push(start === prev ? `${start}` : `${start}-${prev}`);
  return `第 ${ranges.join('、')} 周`;
}

// ============================================================================
// 本地存储
// ============================================================================

function loadCourses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_COURSES);
    if (!raw) return structuredClone(DEFAULT_COURSES);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : structuredClone(DEFAULT_COURSES);
  } catch {
    return structuredClone(DEFAULT_COURSES);
  }
}

function saveCourses() {
  localStorage.setItem(STORAGE_KEY_COURSES, JSON.stringify(state.courses));
}

function loadPrefs() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PREFS);
    const defaults = {
      showNonCurrent: false,
      showWeekend: true,
      cardOpacity: 72,
      colorMode: 'system' // 'system' | 'light' | 'dark'
    };
    if (!raw) return defaults;
    return { ...defaults, ...JSON.parse(raw) };
  } catch {
    return { showNonCurrent: false, showWeekend: true, cardOpacity: 72, colorMode: 'system' };
  }
}

function savePrefs() {
  localStorage.setItem(STORAGE_KEY_PREFS, JSON.stringify(state.prefs));
}

// ============================================================================
// DOM 引用
// ============================================================================

const els = {
  catBgA: document.getElementById('catBgA'),
  catBgB: document.getElementById('catBgB'),
  shuffleCatBtn: document.getElementById('shuffleCatBtn'),
  weekPickerBtn: document.getElementById('weekPickerBtn'),
  weekTitleText: document.getElementById('weekTitleText'),
  currentWeekBadge: document.getElementById('currentWeekBadge'),
  viewDayBtn: document.getElementById('viewDayBtn'),
  viewWeekBtn: document.getElementById('viewWeekBtn'),
  addCourseBtn: document.getElementById('addCourseBtn'),
  moreBtn: document.getElementById('moreBtn'),
  weekStrip: document.getElementById('weekStrip'),
  nextClassBar: document.getElementById('nextClassBar'),
  weekView: document.getElementById('weekView'),
  weekdayHeader: document.getElementById('weekdayHeader'),
  timetableScroll: document.getElementById('timetableScroll'),
  timetableGrid: document.getElementById('timetableGrid'),
  dayView: document.getElementById('dayView'),
  dayTabs: document.getElementById('dayTabs'),
  dayCourseList: document.getElementById('dayCourseList'),
  backToCurrentBtn: document.getElementById('backToCurrentBtn'),

  detailModal: document.getElementById('detailModal'),
  detailTitle: document.getElementById('detailTitle'),
  detailBody: document.getElementById('detailBody'),
  deleteCourseBtn: document.getElementById('deleteCourseBtn'),
  editCourseBtn: document.getElementById('editCourseBtn'),

  editorModal: document.getElementById('editorModal'),
  editorTitle: document.getElementById('editorTitle'),
  courseForm: document.getElementById('courseForm'),
  fieldId: document.getElementById('fieldId'),
  fieldName: document.getElementById('fieldName'),
  fieldLocation: document.getElementById('fieldLocation'),
  fieldDay: document.getElementById('fieldDay'),
  fieldStartPeriod: document.getElementById('fieldStartPeriod'),
  fieldEndPeriod: document.getElementById('fieldEndPeriod'),
  fieldWeeksGrid: document.getElementById('fieldWeeksGrid'),
  fieldColorGrid: document.getElementById('fieldColorGrid'),
  fieldNote: document.getElementById('fieldNote'),

  settingsModal: document.getElementById('settingsModal'),
  toggleNonCurrent: document.getElementById('toggleNonCurrent'),
  toggleWeekend: document.getElementById('toggleWeekend'),
  cardOpacityRange: document.getElementById('cardOpacityRange'),
  cardOpacityValue: document.getElementById('cardOpacityValue'),
  modeBtns: document.querySelectorAll('[data-color-mode]'),
  exportIcsBtn: document.getElementById('exportIcsBtn'),
  resetDataBtn: document.getElementById('resetDataBtn'),

  toast: document.getElementById('toast')
};

// ============================================================================
// 随机小猫背景（边缘色无缝扩图）& 日/夜间协调配色渐变引擎
// ============================================================================

const systemDarkMedia = window.matchMedia('(prefers-color-scheme: dark)');

function getResolvedColorMode() {
  if (state.prefs.colorMode === 'light' || state.prefs.colorMode === 'dark') {
    return state.prefs.colorMode;
  }
  return systemDarkMedia.matches ? 'dark' : 'light';
}

function syncModeButtons() {
  els.modeBtns.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.colorMode === state.prefs.colorMode);
  });
}

function applyCardOpacity(percent) {
  const clamped = Math.max(35, Math.min(100, Number(percent) || 72));
  document.documentElement.style.setProperty('--card-opacity', (clamped / 100).toFixed(2));
  if (els.cardOpacityRange) els.cardOpacityRange.value = String(clamped);
  if (els.cardOpacityValue) els.cardOpacityValue.textContent = `${clamped}%`;
}

function refillCatQueue(excludeIndex) {
  const indices = CAT_THEMES.map((_, i) => i).filter((i) => i !== excludeIndex);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  state.catQueue = indices;
}

function pickNextCatIndex() {
  if (!CAT_THEMES.length) return -1;
  if (state.catQueue.length === 0) {
    refillCatQueue(state.currentCatIndex);
  }
  let next = state.catQueue.shift();
  if (next === state.currentCatIndex && state.catQueue.length > 0) {
    next = state.catQueue.shift();
  }
  return next;
}

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

function applyThemeTokens(theme) {
  if (!theme) return;
  const mode = getResolvedColorMode();
  const variant = theme[mode] || theme.light;
  document.documentElement.dataset.theme = mode;

  const rootStyle = document.documentElement.style;
  for (const [key, val] of Object.entries(variant.tokens)) {
    if (key === '--theme-meta') continue;
    rootStyle.setProperty(key, val);
  }
  variant.courses.forEach((c, idx) => {
    rootStyle.setProperty(`--course-${idx}-rgb`, c.rgb);
    rootStyle.setProperty(`--course-${idx}-fg`, c.fg);
    rootStyle.setProperty(`--course-${idx}-border`, c.border);
  });

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme && variant.tokens['--theme-meta']) {
    metaTheme.setAttribute('content', variant.tokens['--theme-meta']);
  }
}

async function switchToRandomCat(options = {}) {
  const { immediate = false, notify = false } = options;
  const nextIndex = pickNextCatIndex();
  if (nextIndex < 0) return;

  const theme = CAT_THEMES[nextIndex];
  state.currentCatIndex = nextIndex;

  const resolvedUrl = new URL(theme.image, document.baseURI).href;
  await preloadImage(resolvedUrl);

  const incoming = state.activeBgSlot === 'A' ? els.catBgB : els.catBgA;
  const outgoing = state.activeBgSlot === 'A' ? els.catBgA : els.catBgB;

  if (immediate) {
    const imgA = els.catBgA.querySelector('.cat-photo');
    if (imgA) imgA.src = resolvedUrl;
    els.catBgA.classList.add('is-visible');
    els.catBgB.classList.remove('is-visible');
    state.activeBgSlot = 'A';
  } else {
    const imgIn = incoming.querySelector('.cat-photo');
    if (imgIn) imgIn.src = resolvedUrl;
    requestAnimationFrame(() => {
      incoming.classList.add('is-visible');
      outgoing.classList.remove('is-visible');
    });
    state.activeBgSlot = state.activeBgSlot === 'A' ? 'B' : 'A';
  }

  applyThemeTokens(theme);

  if (notify) {
    showToast(`已切换背景：${theme.name}`);
  }

  if (state.catQueue.length > 0) {
    preloadImage(new URL(CAT_THEMES[state.catQueue[0]].image, document.baseURI).href);
  }
}

function switchWeek(targetWeek) {
  const clamped = Math.max(
    SEMESTER_CONFIG.minWeek,
    Math.min(SEMESTER_CONFIG.maxWeek, targetWeek)
  );
  if (clamped === state.selectedWeek) return;
  state.selectedWeek = clamped;
  switchToRandomCat();
  renderAll();
}

// ============================================================================
// 核心渲染
// ============================================================================

function renderAll() {
  renderHeader();
  renderWeekStrip();
  renderNextClassBar();

  if (state.viewMode === 'week') {
    els.weekView.hidden = false;
    els.dayView.hidden = true;
    renderWeekView();
  } else {
    els.weekView.hidden = true;
    els.dayView.hidden = false;
    renderDayView();
  }

  const isViewingCurrent = state.selectedWeek === state.currentWeek;
  const currentInRange =
    state.currentWeek >= SEMESTER_CONFIG.minWeek &&
    state.currentWeek <= SEMESTER_CONFIG.maxWeek;
  els.backToCurrentBtn.hidden = isViewingCurrent || !currentInRange;
}

function renderHeader() {
  els.weekTitleText.textContent = `第${state.selectedWeek}周`;
  els.currentWeekBadge.hidden = state.selectedWeek !== state.currentWeek;

  els.viewDayBtn.classList.toggle('is-active', state.viewMode === 'day');
  els.viewDayBtn.setAttribute('aria-selected', String(state.viewMode === 'day'));
  els.viewWeekBtn.classList.toggle('is-active', state.viewMode === 'week');
  els.viewWeekBtn.setAttribute('aria-selected', String(state.viewMode === 'week'));
}

function renderWeekStrip() {
  els.weekStrip.innerHTML = '';
  for (let w = SEMESTER_CONFIG.minWeek; w <= SEMESTER_CONFIG.maxWeek; w++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'week-chip';
    if (w === state.selectedWeek) btn.classList.add('is-active');

    const count = state.courses.filter((c) => c.weeks.includes(w)).length;
    const label = w === state.currentWeek ? `第${w}周(本)` : `第${w}周`;
    btn.innerHTML = `<span>${label}</span>${count > 0 ? '<span class="week-dot" aria-hidden="true"></span>' : ''}`;
    btn.addEventListener('click', () => {
      switchWeek(w);
    });
    els.weekStrip.appendChild(btn);
  }

  // 自动将当前选中周滚动到可视区域中央
  const activeChip = els.weekStrip.querySelector('.week-chip.is-active');
  if (activeChip) {
    activeChip.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }
}

function renderNextClassBar() {
  const now = new Date();
  const upcoming = findNextOrOngoingClass(now);

  if (!upcoming) {
    els.nextClassBar.innerHTML = `
      <div class="next-class-main">
        <span class="next-class-tag">已结课</span>
        <span class="next-class-text">本学期剩余周次暂无课程安排</span>
      </div>
      <span class="next-class-meta">19周起无课</span>
    `;
    return;
  }

  const { course, week, status, startDate, endDate } = upcoming;
  const tagText = status === 'ongoing' ? '上课中' : '下节课';
  const timeRange = getSlotTimeRange(course.startPeriod, course.endPeriod);
  const whenText = isSameDay(startDate, now)
    ? `今天 ${timeRange.start}`
    : `第${week}周 ${WEEKDAYS[course.day - 1]} ${timeRange.start}`;

  const diffMin = Math.max(
    1,
    Math.round(((status === 'ongoing' ? endDate : startDate) - now) / 60000)
  );
  let metaText = whenText;
  if (status === 'ongoing') {
    metaText = `剩 ${diffMin} 分钟下课`;
  } else if (diffMin < 180) {
    metaText = `${diffMin} 分钟后`;
  }

  els.nextClassBar.innerHTML = `
    <div class="next-class-main">
      <span class="next-class-tag">${tagText}</span>
      <span class="next-class-text">${escapeHtml(course.name)} · ${escapeHtml(course.location)}</span>
    </div>
    <span class="next-class-meta">${escapeHtml(metaText)}</span>
  `;
}

function findNextOrOngoingClass(now) {
  const candidates = [];

  for (let w = SEMESTER_CONFIG.minWeek; w <= SEMESTER_CONFIG.maxWeek; w++) {
    for (const course of state.courses) {
      if (!course.weeks.includes(w)) continue;
      const date = getDateForWeekDay(w, course.day);
      const { start, end } = getSlotTimeRange(course.startPeriod, course.endPeriod);
      const [sh, sm] = start.split(':').map(Number);
      const [eh, em] = end.split(':').map(Number);
      const startDate = new Date(date.getFullYear(), date.getMonth(), date.getDate(), sh, sm);
      const endDate = new Date(date.getFullYear(), date.getMonth(), date.getDate(), eh, em);

      if (endDate > now) {
        candidates.push({
          course,
          week: w,
          status: startDate <= now ? 'ongoing' : 'upcoming',
          startDate,
          endDate
        });
      }
    }
  }

  candidates.sort((a, b) => a.startDate - b.startDate);
  return candidates[0] || null;
}

function renderWeekView() {
  const dayCount = state.prefs.showWeekend ? 7 : 5;
  els.weekdayHeader.style.setProperty('--day-count', dayCount);
  els.timetableGrid.style.setProperty('--day-count', dayCount);

  const today = new Date();
  const mondayDate = getDateForWeekDay(state.selectedWeek, 1);

  // 1. 渲染星期表头
  els.weekdayHeader.innerHTML = '';
  const corner = document.createElement('div');
  corner.className = 'month-corner';
  corner.innerHTML = `<span>${mondayDate.getMonth() + 1}月</span>`;
  els.weekdayHeader.appendChild(corner);

  for (let d = 1; d <= dayCount; d++) {
    const date = getDateForWeekDay(state.selectedWeek, d);
    const cell = document.createElement('div');
    cell.className = 'weekday-cell';
    if (isSameDay(date, today)) cell.classList.add('is-today');
    cell.innerHTML = `
      <span class="w-name">${WEEKDAYS[d - 1]}</span>
      <span class="w-date">${formatMonthDay(date)}</span>
    `;
    cell.addEventListener('click', () => {
      state.selectedDay = d;
      state.viewMode = 'day';
      renderAll();
    });
    els.weekdayHeader.appendChild(cell);
  }

  // 2. 渲染左侧节次 + 背景格子
  els.timetableGrid.innerHTML = '';

  for (const slot of TIME_SLOTS) {
    const timeCell = document.createElement('div');
    timeCell.className = 'time-cell';
    timeCell.style.gridRow = String(slot.period);
    timeCell.innerHTML = `
      <span class="t-num">${slot.period}</span>
      <span class="t-time">${slot.start}</span>
      <span class="t-time">${slot.end}</span>
    `;
    els.timetableGrid.appendChild(timeCell);

    for (let d = 1; d <= dayCount; d++) {
      const date = getDateForWeekDay(state.selectedWeek, d);
      const gridSlot = document.createElement('div');
      gridSlot.className = 'grid-slot';
      if (isSameDay(date, today)) gridSlot.classList.add('is-today');
      gridSlot.style.gridColumn = String(d + 1);
      gridSlot.style.gridRow = String(slot.period);
      els.timetableGrid.appendChild(gridSlot);
    }
  }

  // 午休分割线（第5节顶部）
  const noonLine = document.createElement('div');
  noonLine.className = 'noon-divider';
  noonLine.style.gridRow = '5';
  els.timetableGrid.appendChild(noonLine);

  // 3. 筛选课程（本周课程优先；若开启非本周显示，则补充不冲突的占位课）
  const activeCourses = state.courses.filter(
    (c) => c.day <= dayCount && c.weeks.includes(state.selectedWeek)
  );

  const visibleCourses = activeCourses.map((c) => ({ course: c, isActive: true }));

  if (state.prefs.showNonCurrent) {
    const occupied = new Set();
    for (const c of activeCourses) {
      for (let p = c.startPeriod; p <= c.endPeriod; p++) {
        occupied.add(`${c.day}-${p}`);
      }
    }

    for (const c of state.courses) {
      if (c.day > dayCount || c.weeks.includes(state.selectedWeek)) continue;
      let conflict = false;
      for (let p = c.startPeriod; p <= c.endPeriod; p++) {
        if (occupied.has(`${c.day}-${p}`)) {
          conflict = true;
          break;
        }
      }
      if (!conflict) {
        for (let p = c.startPeriod; p <= c.endPeriod; p++) {
          occupied.add(`${c.day}-${p}`);
        }
        visibleCourses.push({ course: c, isActive: false });
      }
    }
  }

  // 4. 渲染课程卡片
  for (const { course, isActive } of visibleCourses) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `course-card course-color-${course.colorIndex % 7}`;
    if (!isActive) card.classList.add('is-inactive');

    card.style.gridColumn = String(course.day + 1);
    card.style.gridRow = `${course.startPeriod} / ${course.endPeriod + 1}`;

    card.innerHTML = `
      ${!isActive ? '<span class="course-card-badge">[非本周]</span>' : ''}
      <span class="course-card-name">${escapeHtml(course.name)}</span>
      <span class="course-card-loc">@${escapeHtml(course.location)}</span>
    `;
    card.addEventListener('click', () => openDetailModal(course.id));
    els.timetableGrid.appendChild(card);
  }

  // 5. 如果本周无课且未开启非本周占位，给出清晰空状态提示
  if (activeCourses.length === 0 && !state.prefs.showNonCurrent) {
    const banner = document.createElement('div');
    banner.className = 'empty-week-banner';
    const subText =
      state.selectedWeek >= 19
        ? '19周起已结课，好好准备复习或假期吧'
        : state.selectedWeek === 12
          ? '第12周未录入课程，可切换至第13周查看'
          : '本周没有排课，点击右上角「+」可添加临时日程或考试';
    banner.innerHTML = `
      <div class="empty-week-title">第${state.selectedWeek}周无课</div>
      <div class="empty-week-sub">${subText}</div>
    `;
    els.timetableGrid.appendChild(banner);
  }
}

function renderDayView() {
  els.dayTabs.innerHTML = '';
  for (let d = 1; d <= 7; d++) {
    const date = getDateForWeekDay(state.selectedWeek, d);
    const hasCourse = state.courses.some(
      (c) => c.day === d && c.weeks.includes(state.selectedWeek)
    );
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.className = 'day-tab';
    if (d === state.selectedDay) tab.classList.add('is-active');
    if (hasCourse) tab.classList.add('has-course');

    tab.innerHTML = `
      <span class="d-name">${WEEKDAYS[d - 1]}</span>
      <span class="d-date">${date.getDate()}</span>
      <span class="d-dot" aria-hidden="true"></span>
    `;
    tab.addEventListener('click', () => {
      state.selectedDay = d;
      renderDayView();
    });
    els.dayTabs.appendChild(tab);
  }

  const dayCourses = state.courses
    .filter((c) => c.day === state.selectedDay && c.weeks.includes(state.selectedWeek))
    .sort((a, b) => a.startPeriod - b.startPeriod);

  els.dayCourseList.innerHTML = '';

  if (dayCourses.length === 0) {
    const date = getDateForWeekDay(state.selectedWeek, state.selectedDay);
    els.dayCourseList.innerHTML = `
      <div class="day-empty">
        <div class="day-empty-title">${WEEKDAYS[state.selectedDay - 1]}（${formatMonthDay(date)}）无课</div>
        <div>好好休息，或者切换其他日期/周次查看</div>
      </div>
    `;
    return;
  }

  for (const course of dayCourses) {
    const time = getSlotTimeRange(course.startPeriod, course.endPeriod);
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `day-card course-color-${course.colorIndex % 7}`;
    card.innerHTML = `
      <div class="day-card-time">
        <span>${time.start}</span>
        <span>${time.end}</span>
        <span class="period-label">第${course.startPeriod}-${course.endPeriod}节</span>
      </div>
      <div class="day-card-body">
        <div class="day-card-title">${escapeHtml(course.name)}</div>
        <div class="day-card-meta">
          <span>📍 ${escapeHtml(course.location)}</span>
          <span>📅 ${escapeHtml(formatWeeksSummary(course.weeks))}</span>
        </div>
        ${course.note ? `<div class="day-card-meta" style="margin-top:4px;">📝 ${escapeHtml(course.note)}</div>` : ''}
      </div>
    `;
    card.addEventListener('click', () => openDetailModal(course.id));
    els.dayCourseList.appendChild(card);
  }
}

// ============================================================================
// 弹窗：课程详情 / 编辑 / 设置
// ============================================================================

function openDetailModal(courseId) {
  const course = state.courses.find((c) => c.id === courseId);
  if (!course) return;
  state.activeCourseId = courseId;

  const time = getSlotTimeRange(course.startPeriod, course.endPeriod);
  els.detailTitle.textContent = course.name;
  els.detailBody.innerHTML = `
    <div class="detail-row">
      <span class="detail-label">上课地点</span>
      <span class="detail-value">${escapeHtml(course.location)}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">上课时间</span>
      <span class="detail-value">${WEEKDAYS[course.day - 1]} 第${course.startPeriod}-${course.endPeriod}节（${time.text}）</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">上课周次</span>
      <span class="detail-value">${escapeHtml(formatWeeksSummary(course.weeks))}</span>
    </div>
    <div class="detail-row">
      <span class="detail-label">备注</span>
      <span class="detail-value">${escapeHtml(course.note || '无')}</span>
    </div>
  `;
  els.detailModal.hidden = false;
}

function initEditorControls() {
  els.fieldStartPeriod.innerHTML = '';
  els.fieldEndPeriod.innerHTML = '';
  for (const slot of TIME_SLOTS) {
    const opt1 = new Option(`第${slot.period}节 (${slot.start})`, String(slot.period));
    const opt2 = new Option(`第${slot.period}节 (${slot.end})`, String(slot.period));
    els.fieldStartPeriod.add(opt1);
    els.fieldEndPeriod.add(opt2);
  }

  els.fieldWeeksGrid.innerHTML = '';
  for (let w = SEMESTER_CONFIG.minWeek; w <= SEMESTER_CONFIG.maxWeek; w++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'week-toggle';
    btn.dataset.week = String(w);
    btn.textContent = `第${w}周`;
    btn.addEventListener('click', () => btn.classList.toggle('is-selected'));
    els.fieldWeeksGrid.appendChild(btn);
  }

  els.fieldColorGrid.innerHTML = '';
  for (let i = 0; i < 7; i++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `color-swatch course-color-${i}`;
    btn.dataset.colorIndex = String(i);
    btn.setAttribute('aria-label', `色板 ${i + 1}`);
    btn.addEventListener('click', () => {
      els.fieldColorGrid.querySelectorAll('.color-swatch').forEach((el) => el.classList.remove('is-selected'));
      btn.classList.add('is-selected');
    });
    els.fieldColorGrid.appendChild(btn);
  }
}

function openEditorModal(course = null) {
  const isEdit = Boolean(course);
  els.editorTitle.textContent = isEdit ? '编辑课程' : '添加课程';
  els.fieldId.value = isEdit ? course.id : '';
  els.fieldName.value = isEdit ? course.name : '';
  els.fieldLocation.value = isEdit ? course.location : '';
  els.fieldDay.value = String(isEdit ? course.day : state.selectedDay);
  els.fieldStartPeriod.value = String(isEdit ? course.startPeriod : 1);
  els.fieldEndPeriod.value = String(isEdit ? course.endPeriod : 2);
  els.fieldNote.value = isEdit ? course.note || '' : '';

  const selectedWeeks = new Set(isEdit ? course.weeks : [state.selectedWeek]);
  els.fieldWeeksGrid.querySelectorAll('.week-toggle').forEach((btn) => {
    btn.classList.toggle('is-selected', selectedWeeks.has(Number(btn.dataset.week)));
  });

  const colorIdx = isEdit ? course.colorIndex % 7 : state.courses.length % 7;
  els.fieldColorGrid.querySelectorAll('.color-swatch').forEach((btn) => {
    btn.classList.toggle('is-selected', Number(btn.dataset.colorIndex) === colorIdx);
  });

  els.editorModal.hidden = false;
}

function handleSaveCourse(event) {
  event.preventDefault();
  const id = els.fieldId.value.trim();
  const name = els.fieldName.value.trim();
  const location = els.fieldLocation.value.trim();
  const day = Number(els.fieldDay.value);
  let startPeriod = Number(els.fieldStartPeriod.value);
  let endPeriod = Number(els.fieldEndPeriod.value);
  if (endPeriod < startPeriod) [startPeriod, endPeriod] = [endPeriod, startPeriod];

  const weeks = [...els.fieldWeeksGrid.querySelectorAll('.week-toggle.is-selected')]
    .map((btn) => Number(btn.dataset.week))
    .sort((a, b) => a - b);

  if (!name || !location) {
    showToast('请填写课程名称和上课地点');
    return;
  }
  if (weeks.length === 0) {
    showToast('请至少选择一个上课周次');
    return;
  }

  const selectedColorBtn = els.fieldColorGrid.querySelector('.color-swatch.is-selected');
  const colorIndex = selectedColorBtn ? Number(selectedColorBtn.dataset.colorIndex) : 0;
  const note = els.fieldNote.value.trim();

  if (id) {
    const idx = state.courses.findIndex((c) => c.id === id);
    if (idx !== -1) {
      state.courses[idx] = { ...state.courses[idx], name, shortName: name, location, day, startPeriod, endPeriod, weeks, colorIndex, note };
    }
    showToast('课程已更新');
  } else {
    state.courses.push({
      id: `c-custom-${Date.now()}`,
      name,
      shortName: name,
      location,
      day,
      startPeriod,
      endPeriod,
      weeks,
      colorIndex,
      note
    });
    showToast('课程已添加');
  }

  saveCourses();
  els.editorModal.hidden = true;
  renderAll();
}

// ============================================================================
// 导出 iOS 日历 (.ics)
// ============================================================================

function exportToIcs() {
  const pad = (n) => String(n).padStart(2, '0');
  const formatIcsDateTime = (date, hhmm) => {
    const [h, m] = hhmm.split(':').map(Number);
    return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(h)}${pad(m)}00`;
  };
  const escapeIcs = (str) =>
    String(str || '')
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\n/g, '\\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//TYUT Schedule//iOS Web App//CN',
    'CALSCALE:GREGORIAN',
    'X-WR-CALNAME:太理课表(12-19周)',
    'X-WR-TIMEZONE:Asia/Shanghai'
  ];

  const stamp = formatIcsDateTime(new Date(), '00:00') + 'Z';

  for (const course of state.courses) {
    const { start, end } = getSlotTimeRange(course.startPeriod, course.endPeriod);
    for (const w of course.weeks) {
      const date = getDateForWeekDay(w, course.day);
      lines.push(
        'BEGIN:VEVENT',
        `UID:${course.id}-w${w}@tyut-schedule`,
        `DTSTAMP:${stamp}`,
        `DTSTART;TZID=Asia/Shanghai:${formatIcsDateTime(date, start)}`,
        `DTEND;TZID=Asia/Shanghai:${formatIcsDateTime(date, end)}`,
        `SUMMARY:${escapeIcs(course.name)}`,
        `LOCATION:${escapeIcs(course.location)}`,
        `DESCRIPTION:${escapeIcs(`第${w}周 ${WEEKDAYS[course.day - 1]} 第${course.startPeriod}-${course.endPeriod}节${course.note ? ' | ' + course.note : ''}`)}`,
        'BEGIN:VALARM',
        'TRIGGER:-PT15M',
        'ACTION:DISPLAY',
        `DESCRIPTION:${escapeIcs(`${course.name} 即将开始（${course.location}）`)}`,
        'END:VALARM',
        'END:VEVENT'
      );
    }
  }

  lines.push('END:VCALENDAR');

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '太理课表_12-19周.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('已导出 .ics 日历文件');
}

// ============================================================================
// 手势滑动切周 & 事件绑定
// ============================================================================

function bindSwipeGestures() {
  let startX = 0;
  let startY = 0;
  const target = document.getElementById('mainContent');

  target.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    },
    { passive: true }
  );

  target.addEventListener(
    'touchend',
    (e) => {
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.3) return;

      if (dx < 0 && state.selectedWeek < SEMESTER_CONFIG.maxWeek) {
        switchWeek(state.selectedWeek + 1);
      } else if (dx > 0 && state.selectedWeek > SEMESTER_CONFIG.minWeek) {
        switchWeek(state.selectedWeek - 1);
      }
    },
    { passive: true }
  );
}

function bindEvents() {
  els.viewDayBtn.addEventListener('click', () => {
    state.viewMode = 'day';
    renderAll();
  });

  els.viewWeekBtn.addEventListener('click', () => {
    state.viewMode = 'week';
    renderAll();
  });

  els.weekPickerBtn.addEventListener('click', () => {
    // 快速循环或聚焦周次条
    els.weekStrip.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    showToast('可点击上方周次条或左右滑动切换周次');
  });

  els.backToCurrentBtn.addEventListener('click', () => {
    state.selectedDay = getTodayWeekday();
    if (state.selectedWeek !== state.currentWeek) {
      switchWeek(state.currentWeek);
    } else {
      renderAll();
    }
  });

  els.shuffleCatBtn.addEventListener('click', () => {
    switchToRandomCat({ notify: true });
  });

  els.addCourseBtn.addEventListener('click', () => openEditorModal(null));

  els.moreBtn.addEventListener('click', () => {
    els.toggleNonCurrent.checked = state.prefs.showNonCurrent;
    els.toggleWeekend.checked = state.prefs.showWeekend;
    applyCardOpacity(state.prefs.cardOpacity);
    syncModeButtons();
    els.settingsModal.hidden = false;
  });

  // 关闭弹窗
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const modal = document.getElementById(btn.dataset.closeModal);
      if (modal) modal.hidden = true;
    });
  });

  [els.detailModal, els.editorModal, els.settingsModal].forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.hidden = true;
    });
  });

  els.editCourseBtn.addEventListener('click', () => {
    const course = state.courses.find((c) => c.id === state.activeCourseId);
    els.detailModal.hidden = true;
    if (course) openEditorModal(course);
  });

  els.deleteCourseBtn.addEventListener('click', () => {
    if (!state.activeCourseId) return;
    state.courses = state.courses.filter((c) => c.id !== state.activeCourseId);
    saveCourses();
    els.detailModal.hidden = true;
    showToast('已删除该课程');
    renderAll();
  });

  els.courseForm.addEventListener('submit', handleSaveCourse);

  els.toggleNonCurrent.addEventListener('change', () => {
    state.prefs.showNonCurrent = els.toggleNonCurrent.checked;
    savePrefs();
    renderAll();
  });

  els.toggleWeekend.addEventListener('change', () => {
    state.prefs.showWeekend = els.toggleWeekend.checked;
    savePrefs();
    renderAll();
  });

  els.cardOpacityRange.addEventListener('input', () => {
    state.prefs.cardOpacity = Number(els.cardOpacityRange.value);
    applyCardOpacity(state.prefs.cardOpacity);
    savePrefs();
  });

  els.modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.prefs.colorMode = btn.dataset.colorMode;
      savePrefs();
      syncModeButtons();
      applyThemeTokens(CAT_THEMES[state.currentCatIndex]);
    });
  });

  systemDarkMedia.addEventListener('change', () => {
    if (state.prefs.colorMode === 'system') {
      applyThemeTokens(CAT_THEMES[state.currentCatIndex]);
    }
  });

  els.exportIcsBtn.addEventListener('click', exportToIcs);

  els.resetDataBtn.addEventListener('click', () => {
    state.courses = structuredClone(DEFAULT_COURSES);
    saveCourses();
    els.settingsModal.hidden = true;
    showToast('已恢复默认课表');
    renderAll();
  });

  bindSwipeGestures();
}

// ============================================================================
// 辅助函数 & 初始化
// ============================================================================

let toastTimer = null;
function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2200);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

initEditorControls();
bindEvents();
applyCardOpacity(state.prefs.cardOpacity);
syncModeButtons();
switchToRandomCat({ immediate: true });
renderAll();
registerServiceWorker();

// 每分钟刷新一次顶部「上课中/下节课」状态条
setInterval(renderNextClassBar, 60000);
