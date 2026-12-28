// Labels for the members' own pages (/team/<name>), and what each page
// suggests reading next. Names, roles and bios are in src/content/team/*.md.
//
// `reads` are pages about AI For Good's work that fit the member's subject.
// They don't say who wrote what: we don't credit proposals to one person.
// `hans:` lines are filled in by `npm run zh-hans`.
type Words = { en: string; zh: string; hans: string };

export const teamWords = {
  title: {
    en: 'Team',
    zh: '團隊',
    hans: '团队',
  },
  back: {
    en: 'The whole team',
    zh: '整個團隊',
    hans: '整个团队',
  },
  more: {
    en: '{first}’s own page',
    zh: '{first} 的個人頁面',
    hans: '{first} 的个人页面',
  },
  about: {
    en: 'About {first}',
    zh: '關於 {first}',
    hans: '关于 {first}',
  },
  classOf: {
    en: 'Class of {year}',
    zh: '{year} 屆',
    hans: '{year} 届',
  },
  portrait: {
    en: 'Portrait of {name}',
    zh: '{name} 的照片',
    hans: '{name} 的照片',
  },
  next: {
    en: 'Read next',
    zh: '延伸閱讀',
    hans: '延伸阅读',
  },
  others: {
    en: 'The rest of the team',
    zh: '其他成員',
    hans: '其他成员',
  },
  description: {
    en: '{name}, {role} at AI For Good Hong Kong. {intro}',
    zh: '{name}，AI For Good 香港{role}。{intro}',
    hans: '{name}，AI For Good 香港{role}。{intro}',
  },
} satisfies Record<string, Words>;

interface Read {
  path: string;
  title: Words;
  note: Words;
}

const thinkFirst: Read = {
  path: '/policy/think-first',
  title: {
    en: 'Think First',
    zh: 'Think First 先想後問',
    hans: 'Think First 先想后问',
  },
  note: {
    en: 'Our proposal on how young children should use AI at school.',
    zh: '我們就幼童在學校怎樣使用人工智能提出的建議書。',
    hans: '我们就幼童在学校怎样使用人工智能提出的建议书。',
  },
};
const retrain: Read = {
  path: '/policy/retrain-before-redundancy',
  title: {
    en: 'Retrain Before Redundancy',
    zh: '裁員之前先培訓',
    hans: '裁员之前先培训',
  },
  note: {
    en: 'Our proposal to pay at-risk workers to retrain before they lose their jobs.',
    zh: '我們建議在僱員失去工作之前，資助高風險的在職人士再培訓。',
    hans: '我们建议在雇员失去工作之前，资助高风险的在职人士再培训。',
  },
};
const why: Read = {
  path: '/about#why-i-started',
  title: {
    en: 'Why I started it',
    zh: '我為什麼創辦它',
    hans: '我为什么创办它',
  },
  note: {
    en: 'How AI For Good began, in Justin’s own words.',
    zh: 'Justin 親述 AI For Good 的起點。',
    hans: 'Justin 亲述 AI For Good 的起点。',
  },
};
const aiForAll: Read = {
  path: '/policy#ai-for-all',
  title: {
    en: 'From what we saw in class to the 2026–27 Budget',
    zh: '從課堂所見到 2026–27 年度財政預算案',
    hans: '从课堂所见到 2026–27 年度财政预算案',
  },
  note: {
    en: 'What we asked for on AI learning, and what the government did.',
    zh: '我們就人工智能學習提出了什麼，政府又做了什麼。',
    hans: '我们就人工智能学习提出了什么，政府又做了什么。',
  },
};
const lesson: Read = {
  path: '/teaching/sample-lesson',
  title: {
    en: 'A sample lesson',
    zh: '示範課堂',
    hans: '示范课堂',
  },
  note: {
    en: 'One of our lessons in full, with the worksheet.',
    zh: '我們其中一節課的完整內容，連工作紙。',
    hans: '我们其中一节课的完整内容，连工作纸。',
  },
};
const modules: Read = {
  path: '/teaching#modules',
  title: {
    en: 'Our four modules',
    zh: '我們的四個單元',
    hans: '我们的四个单元',
  },
  note: {
    en: 'Including Science & AI, where a phone stands in for the lab.',
    zh: '包括「科學與人工智能」，用一部手機代替實驗室。',
    hans: '包括“科学与人工智能”，用一部手机代替实验室。',
  },
};
const record: Read = {
  path: '/policy#record',
  title: {
    en: 'On the record',
    zh: '有據可查',
    hans: '有据可查',
  },
  note: {
    en: 'What the government has done since, with the sources to check it.',
    zh: '政府之後做了什麼，以及可供查證的來源。',
    hans: '政府之后做了什么，以及可供查证的来源。',
  },
};
const howWeWrite: Read = {
  path: '/policy#how-we-write',
  title: {
    en: 'How a proposal is written',
    zh: '建議書怎樣寫成',
    hans: '建议书怎样写成',
  },
  note: {
    en: 'Who we talk to, what we check, and why we argue against ourselves first.',
    zh: '我們會跟誰傾談、查證什麼，以及為什麼先反駁自己。',
    hans: '我们会跟谁交谈、查证什么，以及为什么先反驳自己。',
  },
};

/** By the member's address: /team/justin-lo → "justin-lo". */
export const reads: Record<string, Read[]> = {
  'justin-lo': [why, aiForAll],
  'ka-hei-ng': [thinkFirst, lesson],
  'oscar-zheng': [retrain, record],
  'david-dong': [modules, record],
  'jackie-xue': [howWeWrite, thinkFirst],
};
