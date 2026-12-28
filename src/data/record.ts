// "On the record" on the Policy page (Record.astro): what the government has
// done on the things we've written about, and who reported it.
//
// Rules: open and read a source before adding it, and say only what it says.
// These are government decisions. Never write that one happened because of us,
// and if a report does name us one day, change `intro` to say which.
// Newest last. `url` may have a separate Chinese page.
// `hans:` lines are filled in by `npm run zh-hans`.
type Words = { en: string; zh: string; hans: string };
export interface Source {
  date: string;
  fact: Words;
  title: { en: string; zh?: string; hans?: string };
  by: Words;
  url: string;
  urlZh?: string;
}
export interface Topic {
  id: string;
  name: Words;
  asked: Words;
  link: string;
  sources: Source[];
}

const budget: Words = {
  en: 'Budget speech',
  zh: '財政預算案演辭',
  hans: '财政预算案演辞',
};
const legco: Words = {
  en: 'Legislative Council paper',
  zh: '立法會文件',
  hans: '立法会文件',
};
const news: Words = {
  en: 'Government news',
  zh: '政府新聞網',
  hans: '政府新闻网',
};
const press: Words = {
  en: 'Government press release',
  zh: '政府新聞公報',
  hans: '政府新闻公报',
};
const address: Words = {
  en: 'Policy Address',
  zh: '施政報告',
  hans: '施政报告',
};
const plan: Words = {
  en: 'Hong Kong SAR Government',
  zh: '香港特別行政區政府',
  hans: '香港特别行政区政府',
};
const edb: Words = {
  en: 'Education Bureau',
  zh: '教育局',
  hans: '教育局',
};
const standard: Words = {
  en: 'The Standard',
  zh: 'The Standard',
  hans: 'The Standard',
};
const scmp: Words = {
  en: 'South China Morning Post',
  zh: '南華早報',
  hans: '南华早报',
};
const chinaDaily: Words = {
  en: 'China Daily Hong Kong',
  zh: '中國日報香港版',
  hans: '中国日报香港版',
};
const rthk: Words = {
  en: 'RTHK',
  zh: '香港電台',
  hans: '香港电台',
};

export const topics: Topic[] = [
  {
    id: 'record-ai-for-all',
    name: {
      en: 'AI for All',
      zh: 'AI for All',
      hans: 'AI for All',
    },
    asked: {
      en: 'We asked for AI learning to be funded directly for the people least likely to get it.',
      zh: '我們要求直接資助最難接觸到人工智能的人學習。AI for All 的正式中文名稱是「全民AI」普惠計劃。',
      hans: '我们要求直接资助最难接触到人工智能的人学习。AI for All 的正式中文名称是“全民AI”普惠计划。',
    },
    link: '/policy#ai-for-all',
    sources: [
      {
        date: '2026-02',
        fact: {
          en: 'The 2026–27 Budget sets aside HK$50 million for AI courses, seminars and competitions for students, young people and the public.',
          zh: '2026–27 年度財政預算案撥款五千萬港元，為學生、青年和市民舉辦人工智能課程、講座和比賽。',
          hans: '2026–27 年度财政预算案拨款五千万港元，为学生、青年和市民举办人工智能课程、讲座和比赛。',
        },
        title: { en: 'The 2026–27 Budget, paragraph 43', zh: '2026–27 年度財政預算案，第 43 段' },
        by: budget,
        url: 'https://www.budget.gov.hk/2026/eng/budget07.html',
        urlZh: 'https://www.budget.gov.hk/2026/chi/budget07.html',
      },
      {
        date: '2026-06',
        fact: {
          en: 'The government calls the money a way to “test the waters”, and says it is ready to add more if enough people want it.',
          zh: '政府形容這筆撥款是試水溫，並表示如果需求足夠，願意再增撥資源。',
          hans: '政府形容这笔拨款是试水温，并表示如果需求足够，愿意再增拨资源。',
        },
        title: { en: 'HK launches $50m “AI for All” campaign to benefit 50,000 residents' },
        by: standard,
        url: 'https://www.thestandard.com.hk/news/article/334092/HK-launches-50m-AI-for-All-campaign-to-benefit-50000-residents',
      },
      {
        date: '2026-06',
        fact: {
          en: 'The government tells legislators that more than 200 activities will roll out over two financial years, starting in the summer.',
          zh: '政府向立法會表示，由夏季起的兩個財政年度，會陸續推出超過 200 項活動。',
          hans: '政府向立法会表示，由夏季起的两个财政年度，会陆续推出超过 200 项活动。',
        },
        title: { en: 'LCQ21: Promoting artificial intelligence training for all', zh: '立法會二十一題：推動全民人工智能培訓' },
        by: press,
        url: 'https://www.info.gov.hk/gia/general/202606/10/P2026061000476.htm',
        urlZh: 'https://www.info.gov.hk/gia/general/202606/10/P2026061000452.htm',
      },
      {
        date: '2026-07',
        fact: {
          en: 'AI for All opens at the Science Park, starting with young people.',
          zh: 'AI for All 在科學園揭幕，首先以青年為對象。',
          hans: 'AI for All 在科学园揭幕，首先以青年为对象。',
        },
        title: { en: 'Hong Kong’s HK$50m AI drive kicks off with youth empowerment' },
        by: chinaDaily,
        url: 'https://www.chinadailyhk.com/hk/article/636423',
      },
      {
        date: '2026-08',
        fact: {
          en: 'The Productivity Council announces free courses for small businesses, with companies such as Google and Microsoft.',
          zh: '生產力促進局公布，與 Google、Microsoft 等企業合作，為中小企提供免費課程。',
          hans: '生产力促进局公布，与 Google、Microsoft 等企业合作，为中小企提供免费课程。',
        },
        title: { en: 'Hong Kong to launch free AI courses with tech giants Google, Microsoft for SMEs' },
        by: scmp,
        url: 'https://www.scmp.com/news/hong-kong/hong-kong-economy/article/3365474/hong-kong-launch-free-ai-courses-tech-giants-google-microsoft-smes',
      },
      {
        date: '2026-09',
        fact: {
          en: 'The Policy Address sets a date: more than 200 courses and activities by the first quarter of 2028.',
          zh: '施政報告訂下時間表：在 2028 年第一季或之前，推出超過 200 項課程和活動。',
          hans: '施政报告订下时间表：在 2028 年第一季或之前，推出超过 200 项课程和活动。',
        },
        title: { en: 'The 2026 Policy Address, paragraph 118', zh: '2026 年施政報告，第 118 段' },
        by: address,
        url: 'https://www.policyaddress.gov.hk/2026/public/pdf/policy/policy-full_en.pdf',
        urlZh: 'https://www.policyaddress.gov.hk/2026/public/pdf/policy/policy-full_tc.pdf',
      },
      {
        date: '2026-10',
        fact: {
          en: 'Cyberport reports that its part began at the end of July, with a focus on students, parents, older people and underprivileged groups.',
          zh: '數碼港匯報，它負責的部分已在 7 月底展開，重點是學生、家長、長者和弱勢社群。',
          hans: '数码港汇报，它负责的部分已在 7 月底展开，重点是学生、家长、长者和弱势社群。',
        },
        title: { en: 'Work Progress of Cyberport', zh: '數碼港的工作進展' },
        by: legco,
        url: 'https://www.legco.gov.hk/yr2026/english/panels/itb/papers/itb20261012cb2-1240-3-e.pdf',
        urlZh: 'https://www.legco.gov.hk/yr2026/chinese/panels/itb/papers/itb20261012cb2-1240-3-c.pdf',
      },
      {
        date: '2026-10',
        fact: {
          en: 'Eleven education groups, including the Aided Primary School Heads Association, join at a Cyberport open day.',
          zh: '包括香港資助小學校長會在內的 11 個教育團體，在數碼港開放日加入計劃。',
          hans: '包括香港资助小学校长会在内的 11 个教育团体，在数码港开放日加入计划。',
        },
        title: { en: 'Firms, schools take part in Hong Kong’s “AI for All” program' },
        by: chinaDaily,
        url: 'https://www.chinadailyhk.com/hk/article/641555',
      },
    ],
  },
  {
    id: 'record-five-year-plan',
    name: {
      en: 'The First Five-Year Plan',
      zh: '第一個五年規劃',
      hans: '第一个五年规划',
    },
    asked: {
      en: 'We asked for AI for All to continue and go deeper.',
      zh: '我們要求延續並深化 AI for All。',
      hans: '我们要求延续并深化 AI for All。',
    },
    link: '/policy#submissions',
    sources: [
      {
        date: '2026-06',
        fact: {
          en: 'The government asks the public what should go in the city’s first five-year plan.',
          zh: '政府就香港首個五年規劃徵詢公眾意見。',
          hans: '政府就香港首个五年规划征询公众意见。',
        },
        title: { en: 'Five-Year Plan consultation begins', zh: '香港五年規劃公眾諮詢展開' },
        by: news,
        url: 'https://www.news.gov.hk/eng/2026/06/20260615/20260615_112836_656.html',
        urlZh: 'https://www.news.gov.hk/chi/2026/06/20260615/20260615_112836_656.html',
      },
      {
        date: '2026-09',
        fact: {
          en: 'The finished plan commits to raising the AI literacy of the public and of students. It doesn’t mention AI for All by name.',
          zh: '正式公布的規劃承諾提升市民和學生的人工智能素養，但沒有直接提到 AI for All。',
          hans: '正式公布的规划承诺提升市民和学生的人工智能素养，但没有直接提到 AI for All。',
        },
        title: { en: 'The First Five-Year Plan (2026–2030), paragraphs 2.47 and 5.2', zh: '第一個五年規劃（2026–2030），第 2.47 及 5.2 段' },
        by: plan,
        url: 'https://www.hk5yplan.gov.hk/2026-2030/public/pdf/plan/FullText_en.pdf',
        urlZh: 'https://www.hk5yplan.gov.hk/2026-2030/public/pdf/plan/FullText_tc.pdf',
      },
    ],
  },
  {
    id: 'record-schools',
    name: {
      en: 'AI in schools',
      zh: '學校裡的人工智能',
      hans: '学校里的人工智能',
    },
    asked: {
      en: 'In Think First we asked for a method for how children use AI, training for teachers, and a pilot in the lowest-income schools.',
      zh: '在《Think First 先想後問》，我們要求訂立孩子使用人工智能的方法、培訓教師，並在最低收入家庭的學校推行試驗計劃。',
      hans: '在《Think First 先想后问》，我们要求订立孩子使用人工智能的方法、培训教师，并在最低收入家庭的学校推行试验计划。',
    },
    link: '/policy/think-first',
    sources: [
      {
        date: '2026-06',
        fact: {
          en: 'The Education Bureau’s blueprint brings in an AI literacy framework for students and a guide to using AI in teaching.',
          zh: '教育局的藍圖加入學生的《中小學人工智能素養學習架構》，以及《中小學應用人工智能教學指南》。',
          hans: '教育局的蓝图加入学生的《中小学人工智能素养学习架构》，以及《中小学应用人工智能教学指南》。',
        },
        title: { en: 'Blueprint for Digital Education Development in Primary and Secondary Schools', zh: '《中小學數字教育發展藍圖》' },
        by: edb,
        url: 'https://www.edb.gov.hk/en/edu-system/primary-secondary/applicable-to-primary-secondary/it-in-edu/debp.html',
        urlZh: 'https://www.edb.gov.hk/tc/edu-system/primary-secondary/applicable-to-primary-secondary/it-in-edu/debp.html',
      },
      {
        date: '2026-06',
        fact: {
          en: 'Teachers must complete at least 30 hours of digital education training every three years.',
          zh: '教師每三年必須完成至少 30 小時的數字教育培訓。',
          hans: '教师每三年必须完成至少 30 小时的数字教育培训。',
        },
        title: { en: 'Teachers set for compulsory digital training' },
        by: rthk,
        url: 'https://news.rthk.hk/rthk/en/component/k2/1858844-20260617.htm',
      },
      {
        date: '2026-06',
        fact: {
          en: 'At least 50,000 training places a year for teachers, and HK$500,000 for every publicly funded school.',
          zh: '每年為教師提供最少 50,000 個培訓名額，並向每間公帑資助學校發放五十萬港元。',
          hans: '每年为教师提供最少 50,000 个培训名额，并向每间公帑资助学校发放五十万港元。',
        },
        title: { en: 'HK unveils AI-focused digital education blueprint' },
        by: chinaDaily,
        url: 'https://www.chinadailyasia.com/hk/article/635140',
      },
      {
        date: '2026-09',
        fact: {
          en: 'The Policy Address promises more activities and training in technology and AI for children and young people from grassroots families.',
          zh: '施政報告承諾，為基層家庭兒童及青少年舉辦更多創新科技和人工智能的體驗及培訓項目。',
          hans: '施政报告承诺，为基层家庭儿童及青少年举办更多创新科技和人工智能的体验及培训项目。',
        },
        title: { en: 'The 2026 Policy Address, paragraph 375(vi)', zh: '2026 年施政報告，第 375(vi) 段' },
        by: address,
        url: 'https://www.policyaddress.gov.hk/2026/public/pdf/policy/policy-full_en.pdf',
        urlZh: 'https://www.policyaddress.gov.hk/2026/public/pdf/policy/policy-full_tc.pdf',
      },
      {
        date: '2026-09',
        fact: {
          en: 'Schools will get a free learning platform with AI built in. We asked for AI tools that give hints, not answers. The paragraph doesn’t say how this one will work.',
          zh: '學校將有免費的數字教育學習資源平台，並配備人工智能。我們要求人工智能工具只給提示、不給答案，這一段沒有說明平台會怎樣運作。',
          hans: '学校将有免费的数字教育学习资源平台，并配备人工智能。我们要求人工智能工具只给提示、不给答案，这一段没有说明平台会怎样运作。',
        },
        title: { en: 'The 2026 Policy Address, paragraph 270(i)', zh: '2026 年施政報告，第 270(i) 段' },
        by: address,
        url: 'https://www.policyaddress.gov.hk/2026/public/pdf/policy/policy-full_en.pdf',
        urlZh: 'https://www.policyaddress.gov.hk/2026/public/pdf/policy/policy-full_tc.pdf',
      },
    ],
  },
  {
    id: 'record-retraining',
    name: {
      en: 'Retraining for workers',
      zh: '在職人士再培訓',
      hans: '在职人士再培训',
    },
    asked: {
      en: 'In Retrain Before Redundancy we asked for workers to be trained, and paid to train, before AI takes their jobs.',
      zh: '在《裁員之前先培訓》，我們要求在人工智能取代工作之前，資助在職人士接受培訓。',
      hans: '在《裁员之前先培训》，我们要求在人工智能取代工作之前，资助在职人士接受培训。',
    },
    link: '/policy/retrain-before-redundancy',
    sources: [
      {
        date: '2026-02',
        fact: {
          en: 'The Budget announces that the Employees Retraining Board will become Upskill Hong Kong, with courses that include AI.',
          zh: '財政預算案宣布，僱員再培訓局將升格為技能提升局，課程包括人工智能應用。',
          hans: '财政预算案宣布，雇员再培训局将升格为技能提升局，课程包括人工智能应用。',
        },
        title: { en: 'The 2026–27 Budget, paragraph 45', zh: '2026–27 年度財政預算案，第 45 段' },
        by: budget,
        url: 'https://www.budget.gov.hk/2026/eng/budget07.html',
        urlZh: 'https://www.budget.gov.hk/2026/chi/budget07.html',
      },
      {
        date: '2026-09',
        fact: {
          en: 'Upskill Hong Kong will run an 18-month AI campaign from the first half of 2027, with a free online course for all. It expects to reach around 40,000 employees.',
          zh: '技能提升局會在 2027 年上半年推出為期 18 個月的人工智能技能提升計劃，包括免費的全民網上課程，預計惠及至少 4 萬名僱員。',
          hans: '技能提升局会在 2027 年上半年推出为期 18 个月的人工智能技能提升计划，包括免费的全民网上课程，预计惠及至少 4 万名雇员。',
        },
        title: { en: 'The 2026 Policy Address, paragraph 120', zh: '2026 年施政報告，第 120 段' },
        by: address,
        url: 'https://www.policyaddress.gov.hk/2026/public/pdf/policy/policy-full_en.pdf',
        urlZh: 'https://www.policyaddress.gov.hk/2026/public/pdf/policy/policy-full_tc.pdf',
      },
      {
        date: '2026-09',
        fact: {
          en: 'The government will study how AI affects jobs, as part of its Manpower Projection, and plan retraining to match. We asked for an AI index of occupations in every projection.',
          zh: '政府會在人力推算中分析人工智能對就業的影響，並相應制訂培訓和轉型支援。我們要求每一份人力推算都列出各職業的人工智能影響指數。',
          hans: '政府会在人力推算中分析人工智能对就业的影响，并相应制订培训和转型支援。我们要求每一份人力推算都列出各职业的人工智能影响指数。',
        },
        title: { en: 'The 2026 Policy Address, paragraph 123(vii)', zh: '2026 年施政報告，第 123(vii) 段' },
        by: address,
        url: 'https://www.policyaddress.gov.hk/2026/public/pdf/policy/policy-full_en.pdf',
        urlZh: 'https://www.policyaddress.gov.hk/2026/public/pdf/policy/policy-full_tc.pdf',
      },
      {
        date: '2026-09',
        fact: {
          en: 'The First Five-Year Plan includes the upgrade to Upskill Hong Kong, with training for the entire workforce.',
          zh: '第一個五年規劃也包括把僱員再培訓局升格為技能提升局，為整體勞動人口提供進修機會。',
          hans: '第一个五年规划也包括把雇员再培训局升格为技能提升局，为整体劳动人口提供进修机会。',
        },
        title: { en: 'The First Five-Year Plan (2026–2030), paragraph 5.10', zh: '第一個五年規劃（2026–2030），第 5.10 段' },
        by: plan,
        url: 'https://www.hk5yplan.gov.hk/2026-2030/public/pdf/plan/FullText_en.pdf',
        urlZh: 'https://www.hk5yplan.gov.hk/2026-2030/public/pdf/plan/FullText_tc.pdf',
      },
      {
        date: '2026-09',
        fact: {
          en: 'The labour secretary says the AI courses should reach people who still have jobs, above all in ordinary clerical work.',
          zh: '勞工及福利局局長表示，人工智能課程應惠及仍在職的人，尤其是從事一般文書工作的白領。',
          hans: '劳工及福利局局长表示，人工智能课程应惠及仍在职的人，尤其是从事一般文书工作的白领。',
        },
        title: { en: 'Workers offered AI training as technology powers ahead' },
        by: rthk,
        url: 'https://news.rthk.hk/rthk/en/component/k2/1871641-20260926.htm',
      },
      {
        date: '2026-12',
        fact: {
          en: 'The change becomes law and takes effect on 1 April 2027. An 18-month scheme will include a free online AI course for everyone.',
          zh: '修訂條例刊憲，2027 年 4 月 1 日生效。為期 18 個月的計劃，包括免費的全民網上人工智能課程。',
          hans: '修订条例刊宪，2027 年 4 月 1 日生效。为期 18 个月的计划，包括免费的全民网上人工智能课程。',
        },
        title: { en: 'ERB rebrands as Upskill Hong Kong', zh: '再培訓局明年4月易名技能提升局' },
        by: news,
        url: 'https://www.news.gov.hk/eng/2026/12/20261211/20261211_104817_540.html',
        urlZh: 'https://www.news.gov.hk/chi/2026/12/20261211/20261211_104817_540.html',
      },
      {
        date: '2026-12',
        fact: {
          en: 'More than 40,000 grass-roots workers are expected to benefit from free basic AI training.',
          zh: '預計超過 40,000 名基層工人會受惠於免費的人工智能基礎培訓。',
          hans: '预计超过 40,000 名基层工人会受惠于免费的人工智能基础培训。',
        },
        title: { en: 'Over 40,000 workers to get free AI courses under rebranded retraining body' },
        by: scmp,
        url: 'https://www.scmp.com/news/hong-kong/hong-kong-economy/article/3378608/over-40000-workers-get-free-ai-courses-under-rebranded-retraining-body',
      },
    ],
  },
  {
    id: 'record-households',
    name: {
      en: 'Help with the cost of living',
      zh: '紓緩生活開支',
      hans: '缓解生活开支',
    },
    asked: {
      en: 'For the 2026–27 Budget we asked for a one-off HK$3,000 rebate for lower-income households.',
      zh: '就 2026–27 年度財政預算案，我們要求向較低收入家庭發放一次性三千港元回贈。',
      hans: '就 2026–27 年度财政预算案，我们要求向较低收入家庭发放一次性三千港元回赠。',
    },
    link: '/policy#submissions',
    sources: [
      {
        date: '2026-02',
        fact: {
          en: 'The Budget cuts salaries tax by up to HK$3,000, once. About 2.12 million taxpayers benefit. We had asked for help aimed at lower-income households.',
          zh: '財政預算案一次性寬減薪俸稅，上限三千港元，約 212 萬名納稅人受惠。我們要求的，是專門幫助較低收入家庭。',
          hans: '财政预算案一次性宽减薪俸税，上限三千港元，约 212 万名纳税人受惠。我们要求的，是专门帮助较低收入家庭。',
        },
        title: { en: 'The 2026–27 Budget, paragraph 279', zh: '2026–27 年度財政預算案，第 279 段' },
        by: budget,
        url: 'https://www.budget.gov.hk/2026/eng/budget55.html',
        urlZh: 'https://www.budget.gov.hk/2026/chi/budget55.html',
      },
      {
        date: '2026-02',
        fact: {
          en: 'The same Budget raises the basic tax allowance from HK$132,000 to HK$145,000, starting in 2026/27.',
          zh: '同一份財政預算案把基本免稅額由 132,000 港元增至 145,000 港元，由 2026/27 課稅年度起生效。',
          hans: '同一份财政预算案把基本免税额由 132,000 港元增至 145,000 港元，由 2026/27 课税年度起生效。',
        },
        title: { en: 'The 2026–27 Budget, paragraph 280', zh: '2026–27 年度財政預算案，第 280 段' },
        by: budget,
        url: 'https://www.budget.gov.hk/2026/eng/budget55.html',
        urlZh: 'https://www.budget.gov.hk/2026/chi/budget55.html',
      },
    ],
  },
];

export const recordWords = {
  title: {
    en: 'On the record',
    zh: '有據可查',
    hans: '有据可查',
  },
  intro: {
    en: 'What the government has done since on the things we wrote about, with the reports to check it. These are government decisions, and none of the reports names us.',
    zh: '就我們寫過的議題，政府之後做了什麼，以及可供查證的報道。這些都是政府的決定，報道並沒有提及我們。',
    hans: '就我们写过的议题，政府之后做了什么，以及可供查证的报道。这些都是政府的决定，报道并没有提及我们。',
  },
  count: {
    en: '{n} sources',
    zh: '{n} 個來源',
    hans: '{n} 个来源',
  },
  what: {
    en: 'What we sent',
    zh: '我們提交了什麼',
    hans: '我们提交了什么',
  },
  openAll: {
    en: 'Open all',
    zh: '全部展開',
    hans: '全部展开',
  },
  closeAll: {
    en: 'Close all',
    zh: '全部收起',
    hans: '全部收起',
  },
  pdf: {
    en: 'Download as a PDF',
    zh: '下載 PDF',
    hans: '下载 PDF',
  },
  more: {
    en: 'More reports, with dates',
    zh: '更多報道和日期',
    hans: '更多报道和日期',
  },
} satisfies Record<string, Words>;
