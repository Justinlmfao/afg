// The words in the small "try it" activity (TryIt.astro), taken from our
// sample lesson. The two characters and their numbers are made up; they are
// not from any real game. {a} and {b} are filled with damage per second.
type Words = { en: string; zh: string; hans: string };

export const tryIt = {
  heavy: {
    en: 'Slow and heavy',
    zh: '慢而重',
    hans: '慢而重',
  },
  light: {
    en: 'Quick and light',
    zh: '快而輕',
    hans: '快而轻',
  },
  perShot: {
    en: 'Damage per shot',
    zh: '每發傷害',
    hans: '每发伤害',
  },
  rate: {
    en: 'Shots per second',
    zh: '每秒發射次數',
    hans: '每秒发射次数',
  },
  perSecond: {
    en: 'damage per second',
    zh: '每秒傷害',
    hans: '每秒伤害',
  },
  question: {
    en: 'Which one does more damage every second?',
    zh: '哪一個每秒造成的傷害比較高？',
    hans: '哪一个每秒造成的伤害比较高？',
  },
  pick: {
    en: 'This one',
    zh: '選這個',
    hans: '选这个',
  },
  wrong: {
    en: 'It looks stronger, and children in class almost always pick it too. But it does {a} a second, and the quick one does {b}.',
    zh: '它看起來比較強，課堂上的孩子也幾乎總是選它。但它每秒只有 {a}，快的那個有 {b}。',
    hans: '它看起来比较强，课堂上的孩子也几乎总是选它。但它每秒只有 {a}，快的那个有 {b}。',
  },
  right: {
    en: 'Yes. The quick one does {b} a second, and the slow one only {a}. One number on its own doesn’t tell you much.',
    zh: '對。快的那個每秒有 {b}，慢的只有 {a}。單看一個數字，說明不了太多。',
    hans: '对。快的那个每秒有 {b}，慢的只有 {a}。单看一个数字，说明不了太多。',
  },
  change: {
    en: 'Now change the numbers. Can you make the slow one win?',
    zh: '現在改一改數字。你能讓慢的那個勝出嗎？',
    hans: '现在改一改数字。你能让慢的那个胜出吗？',
  },
  heavyWins: {
    en: 'Now the slow one wins, {a} to {b}.',
    zh: '現在慢的那個勝出：{a} 比 {b}。',
    hans: '现在慢的那个胜出：{a} 比 {b}。',
  },
  lightWins: {
    en: 'The quick one is still ahead, {b} to {a}.',
    zh: '快的那個仍然領先：{b} 比 {a}。',
    hans: '快的那个仍然领先：{b} 比 {a}。',
  },
  tie: {
    en: 'A dead heat: {a} each. Which would you pick now, and why?',
    zh: '打成平手：各有 {a}。現在你會選哪個？為什麼？',
    hans: '打成平手：各有 {a}。现在你会选哪个？为什么？',
  },
  note: {
    en: 'These two are made up. In class, students use characters from a game they already play.',
    zh: '這兩個角色是虛構的。上課時，學生會用自己平時玩的遊戲角色。',
    hans: '这两个角色是虚构的。上课时，学生会用自己平时玩的游戏角色。',
  },
} satisfies Record<string, Words>;
