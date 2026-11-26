/**
 * 太原理工大学课程表数据（第12周 - 第19周）
 *
 * 学期第1周周一：2026-09-07
 * - 第12周：2026-11-23 ~ 2026-11-29（本周起，之前课表忽略）
 * - 第13周：2026-11-30 ~ 2026-12-06
 * - 第14周：2026-12-07 ~ 2026-12-13
 * - 第15周：2026-12-14 ~ 2026-12-20
 * - 第16周：2026-12-21 ~ 2026-12-27（无课）
 * - 第17周：2026-12-28 ~ 2027-01-03（无课）
 * - 第18周：2027-01-04 ~ 2027-01-10
 * - 第19周：2027-01-11 ~ 2027-01-17（19周开始无课）
 */

export const SEMESTER_CONFIG = {
  name: '2026-2027 学年第一学期',
  /** 第1周周一的日期 (YYYY-MM-DD) */
  week1Monday: '2026-09-07',
  /** 可浏览周次范围 */
  minWeek: 12,
  maxWeek: 19,
  /** 默认展示周次（如果当前日期不在范围内时回退） */
  fallbackWeek: 13
};

/** 节次时间表（明向校区作息，对应太理助手截图） */
export const TIME_SLOTS = [
  { period: 1, start: '08:00', end: '08:50', block: 'morning' },
  { period: 2, start: '09:00', end: '09:50', block: 'morning' },
  { period: 3, start: '10:10', end: '11:00', block: 'morning' },
  { period: 4, start: '11:10', end: '12:00', block: 'morning' },
  { period: 5, start: '14:00', end: '14:50', block: 'afternoon' },
  { period: 6, start: '15:00', end: '15:50', block: 'afternoon' },
  { period: 7, start: '16:10', end: '17:00', block: 'afternoon' },
  { period: 8, start: '17:10', end: '18:00', block: 'afternoon' },
  { period: 9, start: '19:00', end: '19:50', block: 'evening' },
  { period: 10, start: '20:00', end: '20:50', block: 'evening' }
];

export const WEEKDAYS = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];

/**
 * 课程数据
 * colorIndex (0~6) 映射到 styles/theme.css 中的 --course-0 ~ --course-6
 * 方便后续统一替换配色方案
 */
export const DEFAULT_COURSES = [
  // 周一
  {
    id: 'c-mon-34-elasticity',
    name: '弹性力学与有限单元法',
    shortName: '弹性力学与有限单元法',
    location: '明向行远楼A207',
    day: 1, // 1=周一 ... 7=周日
    startPeriod: 3,
    endPeriod: 4,
    weeks: [13, 14],
    colorIndex: 0,
    note: ''
  },

  // 周二
  {
    id: 'c-tue-12-aero',
    name: '空气动力学A',
    shortName: '空气动力学A',
    location: '明向行远楼A402',
    day: 2,
    startPeriod: 1,
    endPeriod: 2,
    weeks: [13, 14],
    colorIndex: 1,
    note: ''
  },
  {
    id: 'c-tue-34-xi',
    name: '习近平新时代中国特色社会主义思想概论',
    shortName: '习近平新时代中国特色社会主义思想概论',
    location: '明向行知楼B119',
    day: 2,
    startPeriod: 3,
    endPeriod: 4,
    weeks: [13, 14, 18],
    colorIndex: 2,
    note: ''
  },

  // 周三
  {
    id: 'c-wed-12-elasticity',
    name: '弹性力学与有限单元法',
    shortName: '弹性力学与有限单元法',
    location: '明向行远楼A410',
    day: 3,
    startPeriod: 1,
    endPeriod: 2,
    weeks: [13, 14],
    colorIndex: 0,
    note: ''
  },
  {
    id: 'c-wed-34-flight',
    name: '飞行力学A',
    shortName: '飞行力学A',
    location: '明向行远楼B121',
    day: 3,
    startPeriod: 3,
    endPeriod: 4,
    weeks: [13, 14],
    colorIndex: 3,
    note: ''
  },
  {
    id: 'c-wed-56-xi',
    name: '习近平新时代中国特色社会主义思想概论',
    shortName: '习近平新时代中国特色社会主义思想概论',
    location: '明向行知楼C124',
    day: 3,
    startPeriod: 5,
    endPeriod: 6,
    weeks: [13, 14, 18],
    colorIndex: 2,
    note: ''
  },
  {
    id: 'c-wed-56-sim-op',
    name: '飞行力学模拟器操作实验',
    shortName: '飞行力学模拟器操作...',
    location: '航空航天学院实验教学中心',
    day: 3,
    startPeriod: 5,
    endPeriod: 6,
    weeks: [15],
    colorIndex: 4,
    note: '实验课（名称由截图截断补全，可点击编辑修改）'
  },
  {
    id: 'c-wed-78-sim-pattern',
    name: '飞行模拟器五边飞行实验',
    shortName: '飞行模拟器五边飞行...',
    location: '航空航天学院实验教学中心',
    day: 3,
    startPeriod: 7,
    endPeriod: 8,
    weeks: [15],
    colorIndex: 5,
    note: '实验课（名称由截图截断补全，可点击编辑修改）'
  },

  // 周四
  {
    id: 'c-thu-12-aero',
    name: '空气动力学A',
    shortName: '空气动力学A',
    location: '明向行远楼A402',
    day: 4,
    startPeriod: 1,
    endPeriod: 2,
    weeks: [13, 14],
    colorIndex: 1,
    note: ''
  },
  {
    id: 'c-thu-56-cylinder',
    name: '厚壁圆筒在径向压力作用下的应力实验',
    shortName: '厚壁圆筒在径向压力...',
    location: '航空航天学院实验教学中心',
    day: 4,
    startPeriod: 5,
    endPeriod: 6,
    weeks: [14],
    colorIndex: 6,
    note: '实验课（名称由截图截断补全，可点击编辑修改）'
  },
  {
    id: 'c-thu-78-plate',
    name: '薄板在集中载荷和分布载荷下的实验',
    shortName: '薄板在集中载荷和分...',
    location: '航空航天学院实验教学中心',
    day: 4,
    startPeriod: 7,
    endPeriod: 8,
    weeks: [14],
    colorIndex: 4,
    note: '实验课（名称由截图截断补全，可点击编辑修改）'
  },

  // 周五
  {
    id: 'c-fri-12-flight',
    name: '飞行力学A',
    shortName: '飞行力学A',
    location: '明向行远楼B121',
    day: 5,
    startPeriod: 1,
    endPeriod: 2,
    weeks: [13, 14],
    colorIndex: 3,
    note: ''
  }
];
