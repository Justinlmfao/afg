// "Plan a visit" on the page for schools (PlanVisit.astro), and the message
// it starts for them on the Contact page (VisitMessage.astro). The number of
// tutors follows our sample lesson: two for every 8 to 10 children.
// Run `npm run zh-hans` after changing a `zh:` line.
type Words = { en: string; zh: string; hans: string };

export const visit = { min: 8, max: 60, start: 20, perGroup: 10, tutorsPerGroup: 2 };

export const subjects: { value: string; name: Words }[] = [
  {
    value: 'maths',
    name: {
      en: 'Mathematics',
      zh: '數學',
      hans: '数学',
    },
  },
  {
    value: 'english',
    name: {
      en: 'English',
      zh: '英文',
      hans: '英文',
    },
  },
  {
    value: 'economics',
    name: {
      en: 'Economics',
      zh: '經濟',
      hans: '经济',
    },
  },
  {
    value: 'science',
    name: {
      en: 'Science',
      zh: '科學',
      hans: '科学',
    },
  },
];

export const years: { value: string; name: Words }[] = [
  {
    value: 'p1-p3',
    name: {
      en: 'P1–P3',
      zh: '小一至小三',
      hans: '小一至小三',
    },
  },
  {
    value: 'p4-p6',
    name: {
      en: 'P4–P6',
      zh: '小四至小六',
      hans: '小四至小六',
    },
  },
  {
    value: 'mixed',
    name: {
      en: 'A mix',
      zh: '不同年級',
      hans: '不同年级',
    },
  },
];

export const visitWords = {
  title: {
    en: 'Plan a visit',
    zh: '計劃一次到訪',
    hans: '计划一次到访',
  },
  side: {
    en: 'Three questions. We’ll start the message for you.',
    zh: '三個問題，我們替你開始寫訊息。',
    hans: '三个问题，我们替你开始写留言。',
  },
  children: {
    en: 'How many children?',
    zh: '有多少個孩子？',
    hans: '有多少个孩子？',
  },
  years: {
    en: 'Which years?',
    zh: '哪些年級？',
    hans: '哪些年级？',
  },
  subjects: {
    en: 'Which subjects?',
    zh: '哪些科目？',
    hans: '哪些科目？',
  },
  tutors: {
    en: 'We’d plan for {n} tutors',
    zh: '我們會計劃派出 {n} 位導師',
    hans: '我们会计划派出 {n} 位导师',
  },
  why: {
    en: 'Going by our sample lesson, with two tutors for every 8 to 10 children. We’ll agree the details with you.',
    zh: '以我們的示範課堂計算，每 8 至 10 位學生配 2 位導師。詳情會再和你商量。',
    hans: '以我们的示范课堂计算，每 8 至 10 位学生配 2 位导师。详情会再和你商量。',
  },
  send: {
    en: 'Start the message',
    zh: '開始寫訊息',
    hans: '开始写留言',
  },
  after: {
    en: 'Nothing is sent until you press Send on the next page.',
    zh: '在下一頁按「發送訊息」之前，不會傳送任何資料。',
    hans: '在下一页按“发送留言”之前，不会传送任何资料。',
  },
  // The message on the Contact page
  open: {
    en: 'We’d like to invite you to teach our students.',
    zh: '我們想邀請你們來為我們的學生上課。',
    hans: '我们想邀请你们来为我们的学生上课。',
  },
  lineChildren: {
    en: 'Children: about {n}',
    zh: '學生人數：大約 {n} 位',
    hans: '学生人数：大约 {n} 位',
  },
  lineYears: {
    en: 'Years: {years}',
    zh: '年級：{years}',
    hans: '年级：{years}',
  },
  lineSubjects: {
    en: 'Subjects: {subjects}',
    zh: '科目：{subjects}',
    hans: '科目：{subjects}',
  },
  close: {
    en: 'About us:',
    zh: '關於我們：',
    hans: '关于我们：',
  },
} satisfies Record<string, Words>;
