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
  glance: {
    en: 'At a glance',
    zh: '一覽',
    hans: '一览',
  },
  role: {
    en: 'At AFG',
    zh: '在 AFG',
    hans: '在 AFG',
  },
  interest: {
    en: 'Interested in',
    zh: '感興趣的',
    hans: '感兴趣的',
  },
  cares: {
    en: 'Cares about',
    zh: '關心的',
    hans: '关心的',
  },
  hopes: {
    en: 'Hopes to',
    zh: '希望',
    hans: '希望',
  },
  write: {
    en: 'Write to the team',
    zh: '聯絡團隊',
    hans: '联系团队',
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

const submissions: Read = {
  path: '/policy#submissions',
  title: {
    en: 'Everything we’ve sent the government',
    zh: '我們向政府提交過的所有意見書',
    hans: '我们向政府提交过的所有意见书',
  },
  note: {
    en: 'Every submission, what it asked for, and where it stands.',
    zh: '每一份意見書、我們提出的要求，以及最新進展。',
    hans: '每一份意见书、我们提出的要求，以及最新进展。',
  },
};
const schools: Read = {
  path: '/teaching/schools',
  title: {
    en: 'For schools',
    zh: '給學校',
    hans: '给学校',
  },
  note: {
    en: 'How the free tutoring works, and how to ask for it.',
    zh: '免費補習怎樣進行，以及怎樣聯絡我們。',
    hans: '免费补习怎样进行，以及怎样联系我们。',
  },
};
const vote: Read = {
  path: '/policy/vote',
  title: {
    en: 'This month’s question',
    zh: '本月問題',
    hans: '本月问题',
  },
  note: {
    en: 'Pick a side, then read the case against it.',
    zh: '先選一邊，再看看反方的理由。',
    hans: '先选一边，再看看反方的理由。',
  },
};

/** By the member's address: /team/justin-lo → "justin-lo". */
export const reads: Record<string, Read[]> = {
  'justin-lo': [why, aiForAll, submissions],
  'ka-hei-ng': [thinkFirst, lesson, schools],
  'oscar-zheng': [retrain, aiForAll, record],
  'david-dong': [modules, lesson, record],
  'jackie-xue': [howWeWrite, thinkFirst, vote],
};

interface Profile {
  /** A line for the top of the bio. Taken from what they wrote. */
  line: Words;
  /** True only for their own words, which are set in quotation marks. */
  quote: boolean;
  role: Words;
  interest: Words;
  cares: Words;
  hopes: Words;
}

/** The "At a glance" list. Everything here comes from the member's own bio
    (or Justin's account on the About page): change the bio first. */
export const profiles: Record<string, Profile> = {
  'justin-lo': {
    quote: true,
    line: {
      en: 'AI arrived in Hong Kong faster than the city could decide who it was for.',
      zh: '人工智能來到香港的速度，比這座城市決定它應該為誰服務還要快。',
      hans: '人工智能来到香港的速度，比这座城市决定它应该为谁服务还要快。',
    },
    role: {
      en: 'Founded AFG in June 2023 and leads it.',
      zh: '在 2023 年 6 月創辦 AFG，並帶領團隊。',
      hans: '在 2023 年 6 月创办 AFG，并带领团队。',
    },
    interest: {
      en: 'Developmental and financial economics.',
      zh: '發展經濟學與金融經濟學。',
      hans: '发展经济学与金融经济学。',
    },
    cares: {
      en: 'Who pays for a policy, who benefits from it, and who is never asked.',
      zh: '一項政策由誰付出代價、誰從中得益，又有誰從來沒有被問過。',
      hans: '一项政策由谁付出代价、谁从中得益，又有谁从来没有被问过。',
    },
    hopes: {
      en: 'Become an economist and policymaker whose research turns into action.',
      zh: '成為經濟學家及政策制定者，讓研究化為行動。',
      hans: '成为经济学家及政策制定者，让研究化为行动。',
    },
  },
  'ka-hei-ng': {
    quote: false,
    line: {
      en: 'A project succeeds when a child leaves the room able to use what they have learned, not just remember it.',
      zh: '一個項目成功與否，在於孩子離開課室時能否運用所學，而不只是記住。',
      hans: '一个项目成功与否，在于孩子离开教室时能否运用所学，而不只是记住。',
    },
    role: {
      en: 'Co-founded AFG in June 2023. Turns ideas into projects students can carry out.',
      zh: '在 2023 年 6 月共同創辦 AFG，把構想轉化為學生能夠執行的項目。',
      hans: '在 2023 年 6 月共同创办 AFG，把构想转化为学生能够执行的项目。',
    },
    interest: {
      en: 'Healthcare and rehabilitation.',
      zh: '醫療及復康。',
      hans: '医疗及康复。',
    },
    cares: {
      en: 'Helping younger students use AI with confidence, and responsibly.',
      zh: '幫助年紀較小的學生有信心、負責任地運用人工智能。',
      hans: '帮助年纪较小的学生有信心、负责任地运用人工智能。',
    },
    hopes: {
      en: 'Bring science, technology and human-centred care together.',
      zh: '讓科學、科技與以人為本的照顧結合起來。',
      hans: '让科学、科技与以人为本的照顾结合起来。',
    },
  },
  'oscar-zheng': {
    quote: false,
    line: {
      en: 'Choices can be questioned, argued over and changed by anyone willing to do the work.',
      zh: '選擇，是任何願意付出努力的人都可以質疑、辯論和改變的。',
      hans: '选择，是任何愿意付出努力的人都可以质疑、辩论和改变的。',
    },
    role: {
      en: 'Co-founded AFG in June 2023. Turns research into proposals.',
      zh: '在 2023 年 6 月共同創辦 AFG，把研究化為提案。',
      hans: '在 2023 年 6 月共同创办 AFG，把研究化为提案。',
    },
    interest: {
      en: 'The social sciences and economics.',
      zh: '社會科學與經濟學。',
      hans: '社会科学与经济学。',
    },
    cares: {
      en: 'Unequal access to education, and opportunity that follows family income.',
      zh: '不平等的教育機會，以及隨家庭收入而定的出路。',
      hans: '不平等的教育机会，以及随家庭收入而定的出路。',
    },
    hopes: {
      en: 'Show young people that their voices belong where the future is decided.',
      zh: '讓年輕人看見，在決定未來的地方，他們的聲音理應佔一席位。',
      hans: '让年轻人看见，在决定未来的地方，他们的声音理应占一席位。',
    },
  },
  'david-dong': {
    quote: true,
    line: {
      en: 'The most powerful weapon is the mastery of language.',
      zh: '最強大的武器，是對語言的駕馭。',
      hans: '最强大的武器，是对语言的驾驭。',
    },
    role: {
      en: 'Checks the numbers in our proposals, and builds the tools that carry them further.',
      zh: '檢驗提案中的數字，並建立讓我們的想法走得更遠的工具。',
      hans: '检验提案中的数字，并建立让我们的想法走得更远的工具。',
    },
    interest: {
      en: 'Mathematics and physics.',
      zh: '數學與物理。',
      hans: '数学与物理。',
    },
    cares: {
      en: 'Evidence that holds up, explained so people can trust it and use it.',
      zh: '站得住腳的證據，並把它說清楚，讓人信任和採用。',
      hans: '站得住脚的证据，并把它说清楚，让人信任和采用。',
    },
    hopes: {
      en: 'Work where science meets society.',
      zh: '投身科學與社會交匯之處。',
      hans: '投身科学与社会交汇之处。',
    },
  },
  'jackie-xue': {
    quote: false,
    line: {
      en: 'The people closest to a problem deserve a voice in solving it.',
      zh: '最貼近問題的人，理應在解決問題時有發言權。',
      hans: '最贴近问题的人，理应在解决问题时有发言权。',
    },
    role: {
      en: 'Researches issues, speaks with stakeholders and helps draft proposals.',
      zh: '研究議題、與持份者對話，並協助起草提案。',
      hans: '研究议题、与利益相关方对话，并协助起草提案。',
    },
    interest: {
      en: 'Social science, and how policy shapes everyday lives.',
      zh: '社會科學，以及政策怎樣塑造日常生活。',
      hans: '社会科学，以及政策怎样塑造日常生活。',
    },
    cares: {
      en: 'Hearing every side before making the case for change.',
      zh: '在提出改變之前，先聆聽各方的聲音。',
      hans: '在提出改变之前，先聆听各方的声音。',
    },
    hopes: {
      en: 'Help build public institutions that listen before they act.',
      zh: '協助建立先聆聽、後行動的公共機構。',
      hans: '协助建立先聆听、后行动的公共机构。',
    },
  },
};

interface Together {
  /** File name in src/assets/photos/. */
  photo: string;
  alt: Words;
  caption: Words;
}

/** One group photo on each member's page, after the bio. Everyone gets a
    different one, and none of them says who is who. */
export const together: Record<string, Together> = {
  'justin-lo': {
    photo: 'team-harbour.jpg',
    alt: {
      en: 'The five members of the team standing in a row by the harbour at night.',
      zh: '五位團隊成員晚上在海旁並排站著。',
      hans: '五位团队成员晚上在海旁并排站着。',
    },
    caption: {
      en: 'The team by the harbour.',
      zh: '團隊攝於海旁。',
      hans: '团队摄于海旁。',
    },
  },
  'ka-hei-ng': {
    photo: 'team-outside-school-close.jpg',
    alt: {
      en: 'Five AI For Good members outside Ho Man Tin Ling To Catholic School.',
      zh: '五位 AI For Good 成員在天主教領島學校門外。',
      hans: '五位 AI For Good 成员在天主教领岛学校门外。',
    },
    caption: {
      en: 'Outside Ho Man Tin Ling To Catholic School.',
      zh: '攝於天主教領島學校門外。',
      hans: '摄于天主教领岛学校门外。',
    },
  },
  'oscar-zheng': {
    photo: 'team-classroom.jpg',
    alt: {
      en: 'Six AI For Good members in a classroom at Ho Man Tin Ling To Catholic School, after a session.',
      zh: '六位 AI For Good 成員在天主教領島學校的課室內，攝於一節課之後。',
      hans: '六位 AI For Good 成员在天主教领岛学校的教室内，摄于一节课之后。',
    },
    caption: {
      en: 'After a session at Ho Man Tin Ling To Catholic School.',
      zh: '在天主教領島學校上課之後。',
      hans: '在天主教领岛学校上课之后。',
    },
  },
  'david-dong': {
    photo: 'team-out-together.jpg',
    alt: {
      en: 'A selfie of the five members of the team, out together.',
      zh: '五位團隊成員外出時自拍。',
      hans: '五位团队成员外出时自拍。',
    },
    caption: {
      en: 'The team, out together.',
      zh: '團隊外出時的合照。',
      hans: '团队外出时的合照。',
    },
  },
  'jackie-xue': {
    photo: 'vsa-2025-26-group.jpg',
    alt: {
      en: 'Five tutors in front of a board reading “Thanks for joining, A.I. For Good 25–26” at the end of the year.',
      zh: '年度結束時，五位導師在寫著「Thanks for joining, A.I. For Good 25–26」的白板前合照。',
      hans: '年度结束时，五位导师在写着“Thanks for joining, A.I. For Good 25–26”的白板前合照。',
    },
    caption: {
      en: 'The end of the 2025/26 year.',
      zh: '2025/26 年度結束時的合照。',
      hans: '2025/26 年度结束时的合照。',
    },
  },
};

/** The joke newspaper at the foot of the Team page (FrontPage.astro). The
    stories are jokes about something true in that person's bio. Keep it in
    colour: black-and-white portraits read as memorial photos in Chinese. */
export const paper = {
  title: {
    en: 'The AFG Gazette',
    zh: 'AFG 日報',
    hans: 'AFG 日报',
  },
  edition: {
    en: 'Student edition',
    zh: '學生版',
    hans: '学生版',
  },
  price: {
    en: 'Price: free, like our lessons',
    zh: '售價：免費，跟我們的課堂一樣',
    hans: '售价：免费，跟我们的课堂一样',
  },
  hours: {
    en: 'Printed after homework',
    zh: '做完功課才付印',
    hans: '做完功课才付印',
  },
  kicker: {
    en: 'Front page',
    zh: '頭條',
    hans: '头条',
  },
  headline: {
    en: 'Students decline to wait until they’re older',
    zh: '學生表示：不等長大了',
    hans: '学生表示：不等长大了',
  },
  lead: {
    en: 'Told they could shape policy one day, five students checked the calendar and picked today. They now send the government around 20 recommendations a year.',
    zh: '有人說他們將來可以參與政策，五位學生看了看日曆，決定就是今天。他們現時每年向政府提交約 20 項建議。',
    hans: '有人说他们将来可以参与政策，五位学生看了看日历，决定就是今天。他们现时每年向政府提交约 20 项建议。',
  },
  lead2: {
    en: 'Sources close to the team confirm there is still homework to do.',
    zh: '據接近團隊的消息，功課仍未做完。',
    hans: '据接近团队的消息，功课仍未做完。',
  },
  photo: {
    en: 'The editorial board, off duty.',
    zh: '編輯部全體成員，下班後。',
    hans: '编辑部全体成员，下班后。',
  },
  photoAlt: {
    en: 'A selfie of the five members of the team, out together.',
    zh: '五位團隊成員外出時自拍。',
    hans: '五位团队成员外出时自拍。',
  },
  weather: {
    en: 'Weather',
    zh: '天氣',
    hans: '天气',
  },
  weatherText: {
    en: 'Homework, heavy at times. Exams moving in from the east. Sunny by Friday, 4 pm.',
    zh: '有功課，間中較多。考試正由東面移入。星期五下午四時起天晴。',
    hans: '有功课，间中较多。考试正由东面移入。星期五下午四时起天晴。',
  },
  stars: {
    en: 'Student horoscope',
    zh: '學生星座運程',
    hans: '学生星座运程',
  },
  starsText: {
    en: 'A 90-page consultation paper will enter your life. You will say you’re only reading the summary. You will read all of it.',
    zh: '一份 90 頁的諮詢文件將會走進你的生命。你會說只看摘要，最後全部看完。',
    hans: '一份 90 页的咨询文件将会走进你的生命。你会说只看摘要，最后全部看完。',
  },
  ads: {
    en: 'Classifieds',
    zh: '分類廣告',
    hans: '分类广告',
  },
  ad1: {
    en: 'Lost: one free weekend. If found, please return it to the technical desk.',
    zh: '尋物：空閒周末一個。拾獲者請交回技術組。',
    hans: '寻物：空闲周末一个。拾获者请交回技术组。',
  },
  ad2: {
    en: 'For sale: nothing. Our lessons are free.',
    zh: '出售：沒有。我們的課堂是免費的。',
    hans: '出售：没有。我们的课堂是免费的。',
  },
  ad3: {
    en: 'Wanted: people who want to help.',
    zh: '誠徵：想幫忙的人。',
    hans: '诚征：想帮忙的人。',
  },
  ad3Link: {
    en: 'Apply here',
    zh: '按此報名',
    hans: '按此报名',
  },
  quiz: {
    en: 'Quick quiz',
    zh: '有獎問答',
    hans: '有奖问答',
  },
  quizText: {
    en: 'How many of us are there? (a) five, (b) a dozen, (c) more than 35',
    zh: '我們一共有多少人？（一）五個（二）十二個（三）超過 35 個',
    hans: '我们一共有多少人？（一）五个（二）十二个（三）超过 35 个',
  },
  quizShow: {
    en: 'Show the answer',
    zh: '看答案',
    hans: '看答案',
  },
  quizAnswer: {
    en: '(c), more than 35. The prize is more homework.',
    zh: '（三），超過 35 個。獎品是更多功課。',
    hans: '（三），超过 35 个。奖品是更多功课。',
  },
  note: {
    en: 'Not a real newspaper. The work is real.',
    zh: '這不是真的報紙，但工作是真的。',
    hans: '这不是真的报纸，但工作是真的。',
  },
} satisfies Record<string, Words>;

/** One story each, by the member's address. */
export const stories: Record<string, { desk: Words; headline: Words; text: Words }> = {
  'justin-lo': {
    desk: {
      en: 'Local news',
      zh: '港聞',
      hans: '港闻',
    },
    headline: {
      en: 'One simple question gets out of hand',
      zh: '一條簡單問題，一發不可收拾',
      hans: '一条简单问题，一发不可收拾',
    },
    text: {
      en: 'In June 2023 he asked what would happen if students didn’t wait. More than 35 of them are now finding out. The group chat has not been quiet since.',
      zh: '2023 年 6 月，他問：如果學生不再等，會怎樣？現在有超過 35 位學生正在找答案。群組從此沒有靜過。',
      hans: '2023 年 6 月，他问：如果学生不再等，会怎样？现在有超过 35 位学生正在找答案。群组从此没有静过。',
    },
  },
  'ka-hei-ng': {
    desk: {
      en: 'Health',
      zh: '健康',
      hans: '健康',
    },
    headline: {
      en: 'Vice president prescribes better healthcare',
      zh: '副會長處方：更好的醫療',
      hans: '副会长处方：更好的医疗',
    },
    text: {
      en: 'Take one healthcare policy, twice daily, with evidence. Side effects may include helping younger students use AI with confidence.',
      zh: '醫療政策一份，每日兩次，連同證據服用。副作用包括幫助年幼學生有信心地使用 AI。',
      hans: '医疗政策一份，每日两次，连同证据服用。副作用包括帮助年幼学生有信心地使用 AI。',
    },
  },
  'oscar-zheng': {
    desk: {
      en: 'Business',
      zh: '財經',
      hans: '财经',
    },
    headline: {
      en: 'Everything has a cost, research desk finds',
      zh: '研究組發現：凡事皆有代價',
      hans: '研究组发现：凡事皆有代价',
    },
    text: {
      en: 'Offered a free snack, our economist asked what the incentive was. Markets were calm. The snack was eaten.',
      zh: '有人請吃小食，本報經濟學家先問誘因是什麼。市場平靜，小食已吃完。',
      hans: '有人请吃小食，本报经济学家先问诱因是什么。市场平静，小食已吃完。',
    },
  },
  'david-dong': {
    desk: {
      en: 'Science',
      zh: '科學',
      hans: '科学',
    },
    headline: {
      en: 'Will it hold? Technical desk checks',
      zh: '撐得住嗎？技術組正在檢查',
      hans: '撑得住吗？技术组正在检查',
    },
    text: {
      en: 'Forces were considered. Loads were measured. The numbers held up, and so did the table he was leaning on.',
      zh: '力已考慮，負荷已量度。數字站得住腳，他靠著的桌子也一樣。',
      hans: '力已考虑，负荷已量度。数字站得住脚，他靠着的桌子也一样。',
    },
  },
  'jackie-xue': {
    desk: {
      en: 'Society',
      zh: '社會',
      hans: '社会',
    },
    headline: {
      en: 'Researcher asks what everyone missed',
      zh: '研究員追問：大家漏了什麼？',
      hans: '研究员追问：大家漏了什么？',
    },
    text: {
      en: 'The proposal was finished at nine. At one minute past, a hand went up. The proposal is now better.',
      zh: '建議書九時完成。九時零一分，有人舉手。建議書現在更好了。',
      hans: '建议书九时完成。九时零一分，有人举手。建议书现在更好了。',
    },
  },
};
