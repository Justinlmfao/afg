// "Guess first" on the home page (Guess.astro): a few questions, each with a
// number out of a hundred. Every figure is one we already cite in a proposal,
// from the source given. To add a round, copy one and run `npm run zh-hans`.
type Words = { en: string; zh: string; hans: string };
export interface Round {
  /** Out of 100 */
  answer: number;
  /** Where the slider starts */
  start: number;
  unit: '%' | '';
  /** What the hundred shapes are */
  shape: 'home' | 'block';
  question: Words;
  /** Shown when the guess is within 3, too high, or too low */
  close: Words;
  high: Words;
  low: Words;
  after: Words;
  link: { path: string; text: Words };
  source: string;
  sourceName: Words;
}

export const rounds: Round[] = [
  {
    answer: 71,
    start: 90,
    unit: '%',
    shape: 'home',
    question: {
      en: 'In 2019, 94% of Hong Kong households had internet at home. What about households earning under HK$10,000 a month?',
      zh: '2019 年，全港有 94% 的家庭可以上網。月入少於一萬港元的家庭呢？',
      hans: '2019 年，全港有 94% 的家庭可以上网。月入少于一万港元的家庭呢？',
    },
    close: {
      en: 'Very close. It was 71%.',
      zh: '非常接近。答案是 71%。',
      hans: '非常接近。答案是 71%。',
    },
    high: {
      en: 'Lower than that. It was 71%.',
      zh: '比你猜的低。答案是 71%。',
      hans: '比你猜的低。答案是 71%。',
    },
    low: {
      en: 'A little better than you feared, but still only 71%.',
      zh: '比你猜的高一點，但仍然只有 71%。',
      hans: '比你猜的高一点，但仍然只有 71%。',
    },
    after: {
      en: 'Nearly three in ten of those homes had no internet. That gap is why we teach, and why we wrote to the government.',
      zh: '這些家庭當中，接近三成沒有上網。這道差距，就是我們教書、也寫信給政府的原因。',
      hans: '这些家庭当中，接近三成没有上网。这道差距，就是我们教书、也写信给政府的原因。',
    },
    link: {
      path: '/policy/think-first',
      text: {
        en: 'What we asked for',
        zh: '我們提出了什麼',
        hans: '我们提出了什么',
      },
    },
    source: 'https://www.legco.gov.hk/research-publications/english/essentials-2021ise01-measures-to-alleviate-the-digital-divide-among-students.htm',
    sourceName: {
      en: 'Source: Legislative Council Research Office',
      zh: '資料來源：立法會秘書處資料研究組',
      hans: '资料来源：立法会秘书处资料研究组',
    },
  },
  {
    answer: 83,
    start: 100,
    unit: '',
    shape: 'block',
    question: {
      en: 'Students practised maths with an ordinary AI assistant and did 48% better. Then it was taken away for the exam. For every 100 marks scored by students who never had it, how many did they score?',
      zh: '一批學生用一般的人工智能助手練習數學，分數高出 48%。考試時，助手被拿走了。從未用過的學生每取得 100 分，他們取得多少分？',
      hans: '一批学生用一般的人工智能助手练习数学，分数高出 48%。考试时，助手被拿走了。从未用过的学生每取得 100 分，他们取得多少分？',
    },
    close: {
      en: 'Very close. About 83.',
      zh: '非常接近。大約 83 分。',
      hans: '非常接近。大约 83 分。',
    },
    high: {
      en: 'Lower than that. About 83.',
      zh: '比你猜的低。大約 83 分。',
      hans: '比你猜的低。大约 83 分。',
    },
    low: {
      en: 'Not quite that bad, but still only about 83.',
      zh: '沒有你猜的那麼差，但仍然只有大約 83 分。',
      hans: '没有你猜的那么差，但仍然只有大约 83 分。',
    },
    after: {
      en: 'They did 17% worse than students who never had the AI. Students whose AI gave hints, not answers, mostly avoided that. It’s why our lessons only allow hints.',
      zh: '他們的成績比從未用過的學生低 17%。如果人工智能只給提示、不給答案，這個問題就大致避免了。所以我們的課堂只准要提示。',
      hans: '他们的成绩比从未用过的学生低 17%。如果人工智能只给提示、不给答案，这个问题就大致避免了。所以我们的课堂只准要提示。',
    },
    link: {
      path: '/teaching#try-think-first',
      text: {
        en: 'Try a lesson that works this way',
        zh: '試試這樣上課',
        hans: '试试这样上课',
      },
    },
    source: 'https://www.pnas.org/doi/10.1073/pnas.2422633122',
    sourceName: {
      en: 'Source: Bastani et al., PNAS, 2025 (high-school students)',
      zh: '資料來源：Bastani 等人，PNAS，2025 年（對象為高中生）',
      hans: '资料来源：Bastani 等人，PNAS，2025 年（对象为高中生）',
    },
  },
  {
    answer: 60,
    start: 40,
    unit: '%',
    shape: 'block',
    question: {
      en: 'The IMF estimates that almost 40% of jobs worldwide are exposed to AI. What about in advanced economies?',
      zh: '國際貨幣基金組織估計，全球近 40% 的工作會受人工智能影響。在先進經濟體呢？',
      hans: '国际货币基金组织估计，全球近 40% 的工作会受人工智能影响。在先进经济体呢？',
    },
    close: {
      en: 'Very close. Around 60%.',
      zh: '非常接近。大約 60%。',
      hans: '非常接近。大约 60%。',
    },
    high: {
      en: 'Not quite that many. Around 60%.',
      zh: '沒有那麼多。大約 60%。',
      hans: '没有那么多。大约 60%。',
    },
    low: {
      en: 'More than that. Around 60%.',
      zh: '比你猜的多。大約 60%。',
      hans: '比你猜的多。大约 60%。',
    },
    after: {
      en: 'Exposed doesn’t mean lost: some of those jobs will change, not go. We asked the government to help people retrain while they still have one.',
      zh: '受影響不等於消失：有些工作會改變，而不是不見了。我們請政府在人們仍有工作時，就幫助他們再培訓。',
      hans: '受影响不等于消失：有些工作会改变，而不是不见了。我们请政府在人们仍有工作时，就帮助他们再培训。',
    },
    link: {
      path: '/policy/retrain-before-redundancy',
      text: {
        en: 'What we asked for',
        zh: '我們提出了什麼',
        hans: '我们提出了什么',
      },
    },
    source: 'https://www.imf.org/en/Blogs/Articles/2024/01/14/ai-will-transform-the-global-economy-lets-make-sure-it-benefits-humanity',
    sourceName: {
      en: 'Source: IMF, January 2024',
      zh: '資料來源：國際貨幣基金組織，2024 年 1 月',
      hans: '资料来源：国际货币基金组织，2024 年 1 月',
    },
  },
];

export const guessWords = {
  title: {
    en: 'Guess first.',
    zh: '先猜一猜。',
    hans: '先猜一猜。',
  },
  side: {
    en: 'It’s how we teach, so we’ll ask you to do it too.',
    zh: '我們就是這樣上課的，所以也請你試試。',
    hans: '我们就是这样上课的，所以也请你试试。',
  },
  label: {
    en: 'Your guess',
    zh: '你的答案',
    hans: '你的答案',
  },
  check: {
    en: 'Check my guess',
    zh: '核對答案',
    hans: '核对答案',
  },
  count: {
    en: 'Question {n} of {all}',
    zh: '第 {n} 題，共 {all} 題',
    hans: '第 {n} 题，共 {all} 题',
  },
  next: {
    en: 'Next question',
    zh: '下一題',
    hans: '下一题',
  },
  again: {
    en: 'Start again',
    zh: '重新開始',
    hans: '重新开始',
  },
} satisfies Record<string, Words>;
