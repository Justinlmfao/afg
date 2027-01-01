// "Try it yourself" under the four steps on the Teaching page
// (TryThinkFirst.astro): one problem, done the way our lessons go. The
// problem and the hints are written by us for this page; no AI is running.
// Then run `npm run zh-hans` after changing a `zh:` line.
type Words = { en: string; zh: string; hans: string };

/** The price now, and the price before 20% came off. */
export const problem = { now: 80, before: 100 };

export const thinkFirst = {
  title: {
    en: 'Try it yourself',
    zh: '你來試試',
    hans: '你来试试',
  },
  problem: {
    en: 'A T-shirt costs HK$80 after 20% off. What did it cost before?',
    zh: '一件 T 恤減價 20% 後，售 80 港元。減價前是多少錢？',
    hans: '一件 T 恤减价 20% 后，售 80 港元。减价前是多少钱？',
  },
  attempt: {
    en: 'Attempt',
    zh: '嘗試',
    hans: '尝试',
  },
  attemptText: {
    en: 'No AI yet. What do you think?',
    zh: '先不用人工智能。你認為是多少？',
    hans: '先不用人工智能。你认为是多少？',
  },
  yours: {
    en: 'Your answer, in HK$',
    zh: '你的答案（港元）',
    hans: '你的答案（港元）',
  },
  send: {
    en: 'That’s my answer',
    zh: '這是我的答案',
    hans: '这是我的答案',
  },
  ask: {
    en: 'Ask',
    zh: '提問',
    hans: '提问',
  },
  askText: {
    en: 'Now you can ask the AI. What do you ask for?',
    zh: '現在可以問人工智能了。你會問什麼？',
    hans: '现在可以问人工智能了。你会问什么？',
  },
  askHint: {
    en: 'A hint, please',
    zh: '請給我提示',
    hans: '请给我提示',
  },
  askAnswer: {
    en: 'Just tell me the answer',
    zh: '直接告訴我答案',
    hans: '直接告诉我答案',
  },
  noAnswer: {
    en: 'Not in our lessons. But here’s a hint.',
    zh: '我們的課堂不可以這樣問。不過，可以給你一個提示。',
    hans: '我们的课堂不可以这样问。不过，可以给你一个提示。',
  },
  hintAdded: {
    en: 'You added 20% of HK$80. But the 20% came off a different price. Which one?',
    zh: '你把 80 港元的 20% 加了上去。但那 20% 是從另一個價錢減去的，是哪一個？',
    hans: '你把 80 港元的 20% 加了上去。但那 20% 是从另一个价钱减去的，是哪一个？',
  },
  hintLow: {
    en: 'HK$80 is the price after the discount. Should the old price be higher or lower?',
    zh: '80 港元是減價後的價錢。原價應該更高，還是更低？',
    hans: '80 港元是减价后的价钱。原价应该更高，还是更低？',
  },
  hintRight: {
    en: 'I won’t say if that’s right. Take 20% off your answer. What do you get?',
    zh: '我不會告訴你對不對。把你的答案減去 20%，會得出多少？',
    hans: '我不会告诉你对不对。把你的答案减去 20%，会得出多少？',
  },
  hintOther: {
    en: 'If 20% came off, what percentage of the old price is left? That part is HK$80.',
    zh: '減去 20% 之後，還剩下原價的百分之幾？那一部分就是 80 港元。',
    hans: '减去 20% 之后，还剩下原价的百分之几？那一部分就是 80 港元。',
  },
  check: {
    en: 'Check',
    zh: '核對',
    hans: '核对',
  },
  checkText: {
    en: 'Compare the hint with what you did. Change your answer, or keep it.',
    zh: '把提示和你的做法比較一下。你可以改答案，也可以保留。',
    hans: '把提示和你的做法比较一下。你可以改答案，也可以保留。',
  },
  checkSend: {
    en: 'Check my answer',
    zh: '核對我的答案',
    hans: '核对我的答案',
  },
  rightFirst: {
    en: 'HK$100. You had it from the start, and now you’ve checked it.',
    zh: '100 港元。你一開始就答對了，現在也核對過了。',
    hans: '100 港元。你一开始就答对了，现在也核对过了。',
  },
  rightNow: {
    en: 'HK$100. You found it yourself. The hint only pointed the way.',
    zh: '100 港元。是你自己找到的，提示只是指了方向。',
    hans: '100 港元。是你自己找到的，提示只是指了方向。',
  },
  wrong: {
    en: 'Not yet. It was HK$100: 20% off HK$100 is HK$80.',
    zh: '還差一點。答案是 100 港元：100 港元減 20%，就是 80 港元。',
    hans: '还差一点。答案是 100 港元：100 港元减 20%，就是 80 港元。',
  },
  explain: {
    en: 'Explain',
    zh: '解釋',
    hans: '解释',
  },
  explainText: {
    en: 'AI off. In your own words: why isn’t the answer HK$96?',
    zh: '關掉人工智能。用你自己的話說：為什麼答案不是 96 港元？',
    hans: '关掉人工智能。用你自己的话说：为什么答案不是 96 港元？',
  },
  explainLabel: {
    en: 'Your explanation. It stays on your screen and isn’t sent anywhere.',
    zh: '你的解釋。只會留在你的畫面上，不會傳送出去。',
    hans: '你的解释。只会留在你的画面上，不会传送出去。',
  },
  compare: {
    en: 'Compare with ours',
    zh: '和我們的比較',
    hans: '和我们的比较',
  },
  ours: {
    en: 'How we’d put it: HK$96 adds back 20% of HK$80. But the 20% was taken from the old price, which was bigger. HK$80 is the 80% that was left, so 10% is HK$10 and the whole price is HK$100.',
    zh: '我們會這樣說：96 港元是加回 80 港元的 20%。但那 20% 是從原價減去的，而原價比較高。80 港元是剩下的 80%，所以 10% 是 10 港元，原價就是 100 港元。',
    hans: '我们会这样说：96 港元是加回 80 港元的 20%。但那 20% 是从原价减去的，而原价比较高。80 港元是剩下的 80%，所以 10% 是 10 港元，原价就是 100 港元。',
  },
  end: {
    en: 'If you could explain it, you’ve learned it. If you couldn’t, we’d go back a step.',
    zh: '如果你解釋得到，就是真的學會了。如果解釋不到，我們會退回一步。',
    hans: '如果你解释得到，就是真的学会了。如果解释不到，我们会退回一步。',
  },
  again: {
    en: 'Start again',
    zh: '重新開始',
    hans: '重新开始',
  },
  note: {
    en: 'We wrote this problem and its hints for this page. No AI is running here.',
    zh: '題目和提示都是我們為這一頁寫的，這裡沒有使用人工智能。',
    hans: '题目和提示都是我们为这一页写的，这里没有使用人工智能。',
  },
} satisfies Record<string, Words>;
