// "Guess first" on the home page (Guess.astro). The figures are the ones on
// the Policy page and in our Think First proposal, from the source below.
type Words = { en: string; zh: string; hans: string };

export const guess = {
  all: 94,
  answer: 71,
  start: 90,
  source: 'https://www.legco.gov.hk/research-publications/english/essentials-2021ise01-measures-to-alleviate-the-digital-divide-among-students.htm',
};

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
  question: {
    en: 'In 2019, 94% of Hong Kong households had internet at home. What about households earning under HK$10,000 a month?',
    zh: '2019 年，全港有 94% 的家庭可以上網。月入少於一萬港元的家庭呢？',
    hans: '2019 年，全港有 94% 的家庭可以上网。月入少于一万港元的家庭呢？',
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
    en: 'What we asked for',
    zh: '我們提出了什麼',
    hans: '我们提出了什么',
  },
  sourceName: {
    en: 'Source: Legislative Council Research Office',
    zh: '資料來源：立法會秘書處資料研究組',
    hans: '资料来源：立法会秘书处资料研究组',
  },
} satisfies Record<string, Words>;
