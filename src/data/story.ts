// "The story so far", on the About page (Timeline.astro). Every line is a
// thing that happened, already told elsewhere on the site. What the
// government did is marked as the government's: we never say we caused it.
type Words = { en: string; zh: string; hans: string };
export interface Moment {
  /** '2024' or '2025-03': see src/lib/dates.ts. Leave out for "now". */
  date?: string;
  who: 'both' | 'policy' | 'teaching' | 'government';
  text: Words;
  /** A page to read more, without the language prefix. */
  link?: string;
}

/** The buttons above the timeline */
export const filterWords: Record<'label' | 'all' | 'us' | 'government', Words> = {
  label: {
    en: 'Show',
    zh: '顯示',
    hans: '显示',
  },
  all: {
    en: 'Everything',
    zh: '全部',
    hans: '全部',
  },
  us: {
    en: 'What we did',
    zh: '我們做的',
    hans: '我们做的',
  },
  government: {
    en: 'What the government did',
    zh: '政府做的',
    hans: '政府做的',
  },
};

export const story: Moment[] = [
  {
    date: '2023-06',
    who: 'both',
    text: {
      en: 'Justin Lo, Ka Hei Ng and Oscar Zheng start AI For Good outside school, as an independent think tank.',
      zh: 'Justin Lo、Ka Hei Ng 和 Oscar Zheng 在校外創立 AI For Good，一個獨立智庫。',
      hans: 'Justin Lo、Ka Hei Ng 和 Oscar Zheng 在校外创立 AI For Good，一个独立智库。',
    },
  },
  {
    date: '2024',
    who: 'teaching',
    text: {
      en: 'We teach in schools with no AI lessons and no money to start any. The children pick it up fast.',
      zh: '我們在沒有人工智能課堂、也沒有資源開辦的學校教書。孩子學得很快。',
      hans: '我们在没有人工智能课堂、也没有资源开办的学校教书。孩子学得很快。',
    },
    link: '/teaching',
  },
  {
    date: '2024',
    who: 'policy',
    text: {
      en: 'We answer the Policy Address consultation. We have answered every one since, and every Budget.',
      zh: '我們回應施政報告諮詢。自此以後，每一份施政報告和財政預算案諮詢我們都有回應。',
      hans: '我们回应施政报告咨询。自此以后，每一份施政报告和财政预算案咨询我们都有回应。',
    },
    link: '/policy#submissions',
  },
  {
    date: '2025-03',
    who: 'policy',
    text: {
      en: 'We propose paying workers to retrain before they lose their jobs, not after.',
      zh: '我們建議資助僱員在失去工作之前接受再培訓，而不是之後。',
      hans: '我们建议资助雇员在失去工作之前接受再培训，而不是之后。',
    },
    link: '/policy/retrain-before-redundancy',
  },
  {
    date: '2025-08',
    who: 'policy',
    text: {
      en: 'We ask the government to fund AI learning for the people least likely to get it.',
      zh: '我們請政府資助最難接觸到人工智能的人學習。',
      hans: '我们请政府资助最难接触到人工智能的人学习。',
    },
    link: '/policy#ai-for-all',
  },
  {
    date: '2025-12',
    who: 'policy',
    text: {
      en: 'We send Think First: the method our tutors use every week, proposed for every primary school.',
      zh: '我們提交《Think First 先想後問》：把導師每星期都在用的方法，建議推廣到每一間小學。',
      hans: '我们提交《Think First 先想后问》：把导师每星期都在用的方法，建议推广到每一间小学。',
    },
    link: '/policy/think-first',
  },
  {
    date: '2026-02',
    who: 'government',
    text: {
      en: 'The 2026–27 Budget sets aside HK$50 million for AI for All.',
      zh: '2026–27 年度財政預算案撥款五千萬港元推行 AI for All（「全民AI」普惠計劃）。',
      hans: '2026–27 年度财政预算案拨款五千万港元推行 AI for All（“全民AI”普惠计划）。',
    },
    link: '/policy#ai-for-all',
  },
  {
    date: '2026-06',
    who: 'government',
    text: {
      en: 'The Education Bureau publishes a blueprint with a guide to using AI in teaching and compulsory training for teachers.',
      zh: '教育局公布藍圖，當中包括人工智能教學指南和教師必修培訓。',
      hans: '教育局公布蓝图，当中包括人工智能教学指南和教师必修培训。',
    },
    link: '/policy/think-first',
  },
  {
    date: '2026-07',
    who: 'government',
    text: {
      en: 'AI for All opens. Cyberport’s part starts with students, parents, older people and underprivileged groups.',
      zh: 'AI for All 展開。數碼港的部分以學生、家長、長者和弱勢社群為重點。',
      hans: 'AI for All 展开。数码港的部分以学生、家长、长者和弱势社群为重点。',
    },
    link: '/policy#record',
  },
  {
    // Sent during the public consultation, 15 June to 14 August
    date: '2026-06/2026-08',
    who: 'policy',
    text: {
      en: 'We send our submission to the First Five-Year Plan (2026–2030): keep AI for All going, and take it deeper.',
      zh: '我們就第一個五年規劃（2026–2030）提交意見書：延續並深化 AI for All。',
      hans: '我们就第一个五年规划（2026–2030）提交意见书：延续并深化 AI for All。',
    },
    link: '/policy#submissions',
  },
  {
    date: '2026-09',
    who: 'government',
    text: {
      en: 'The First Five-Year Plan is published. It commits to raising the AI literacy of the public and of students.',
      zh: '第一個五年規劃公布，承諾提升市民和學生的人工智能素養。',
      hans: '第一个五年规划公布，承诺提升市民和学生的人工智能素养。',
    },
    link: '/policy#record-five-year-plan',
  },
  {
    date: '2026-12',
    who: 'government',
    text: {
      en: 'The Employees Retraining Board is to become Upskill Hong Kong from April 2027, with a free online AI course for everyone.',
      zh: '僱員再培訓局將於 2027 年 4 月易名為技能提升局，並推出免費的全民網上人工智能課程。',
      hans: '雇员再培训局将于 2027 年 4 月易名为技能提升局，并推出免费的全民网上人工智能课程。',
    },
    link: '/policy#record-retraining',
  },
  {
    who: 'both',
    text: {
      en: "We're working on our submission for the 2027–28 Budget, and going back to Ho Man Tin Ling To Catholic School with new tutors.",
      zh: '我們正在準備 2027–28 年度財政預算案的意見書，也會帶新一批導師重返天主教領島學校。',
      hans: '我们正在准备 2027–28 年度财政预算案的意见书，也会带新一批导师重返天主教领岛学校。',
    },
  },
];

export const whoWords: Record<Moment['who'], Words> = {
  both: {
    en: 'AI For Good',
    zh: 'AI For Good',
    hans: 'AI For Good',
  },
  policy: {
    en: 'Our policy work',
    zh: '我們的政策工作',
    hans: '我们的政策工作',
  },
  teaching: {
    en: 'Our teaching',
    zh: '我們的教學',
    hans: '我们的教学',
  },
  government: {
    en: 'The government',
    zh: '政府',
    hans: '政府',
  },
};

export const nowWord: Words = {
  en: 'Now',
  zh: '現在',
  hans: '现在',
};
