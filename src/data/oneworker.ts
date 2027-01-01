// "What it would mean for one worker", on the Retrain Before Redundancy page
// (OneWorker.astro). The rate and the limit are the ones in the proposal.
// Run `npm run zh-hans` after changing a `zh:` line.
type Words = { en: string; zh: string; hans: string };

export const allowance = { perSession: 166.5, sessions: 60, start: 20 };

export const oneWorker = {
  title: {
    en: 'What it would mean for one worker',
    zh: '對一位工人來說，代表什麼',
    hans: '对一位工人来说，代表什么',
  },
  side: {
    en: 'Someone who still has a job, earns below the median wage, and works in an occupation AI is likely to change.',
    zh: '一位仍然在職、收入低於工資中位數、從事的職業很可能受人工智能影響的人。',
    hans: '一位仍然在职、收入低于工资中位数、从事的职业很可能受人工智能影响的人。',
  },
  sessions: {
    en: 'Evening or weekend sessions in a year',
    zh: '一年內上課的晚間或周末節數',
    hans: '一年内上课的晚间或周末节数',
  },
  today: {
    en: 'When we wrote, March 2025',
    zh: '我們提出建議時（2025 年 3 月）',
    hans: '我们提出建议时（2025 年 3 月）',
  },
  todayText: {
    en: 'The retraining allowance was mainly for people out of work.',
    zh: '再培訓津貼主要發給沒有工作的人。',
    hans: '再培训津贴主要发给没有工作的人。',
  },
  ours: {
    en: 'What we proposed',
    zh: '我們的建議',
    hans: '我们的建议',
  },
  oursText: {
    en: 'HK$166.50 a session, up to 60 sessions a year.',
    zh: '每節 166.50 港元，每年最多 60 節。',
    hans: '每节 166.50 港元，每年最多 60 节。',
  },
  money: {
    en: 'HK${n}',
    zh: '{n} 港元',
    hans: '{n} 港元',
  },
} satisfies Record<string, Words>;
