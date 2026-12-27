// "This month's question" (Vote.astro), on the Policy page and /policy/vote.
//
// To ask a new one, add it at the END of the list. The last question is the
// one people can vote on; the ones before it close and show their result.
//   id       short, unique, never changed or reused: votes are stored under it
//   month    shown above the question
//   yes, no  the best honest case for each side, about the same length
//   ours     where we stand, shown only after voting. Leave out if we haven't
//            taken a position.
// Then run `npm run zh-hans`, which fills in the `hans:` lines.
type Words = { en: string; zh: string; hans: string };
export interface Question {
  id: string;
  month: string;
  question: Words;
  yes: Words;
  no: Words;
  ours?: { text: Words; link: string };
}

export const questions: Question[] = [
  {
    // Both cases come from our Think First proposal, December 2025
    id: 'own-accounts-p1-p3',
    month: '2027-01',
    question: {
      en: 'Should children in Primary 1 to 3 have their own AI accounts at school?',
      zh: '小一至小三的學生，應該在學校有自己的人工智能帳戶嗎？',
      hans: '小一至小三的学生，应该在学校有自己的人工智能帐户吗？',
    },
    yes: {
      en: 'Keep them off it and they miss the benefits, while other places move ahead. The worry about lost learning comes mainly from a trial of high-school students. We don’t yet know whether seven-year-olds would be affected the same way.',
      zh: '不讓他們用，他們就會錯過好處，而其他地方正在走得更前。人們擔心人工智能損害學習，主要根據一項以高中生為對象的試驗，七歲的孩子會不會受到同樣影響，現在還不知道。',
      hans: '不让他们用，他们就会错过好处，而其他地方正在走得更前。人们担心人工智能损害学习，主要根据一项以高中生为对象的试验，七岁的孩子会不会受到同样影响，现在还不知道。',
    },
    no: {
      en: 'In a 2025 trial of nearly a thousand high-school students, those with an ordinary AI assistant scored 48% higher in practice. When it was taken away, they scored 17% lower than students who never had it. Younger children are still building the skills AI replaces most easily. UNESCO suggests 13 as the youngest age for using it alone.',
      zh: '2025 年一項有近一千名高中生參與的試驗中，使用一般人工智能助手的學生，練習分數高出 48%；但拿走之後，成績反而比從未用過的學生低 17%。年幼的孩子仍在建立基本能力，而這些正是人工智能最容易取代的。聯合國教科文組織建議，獨立使用的最低年齡為 13 歲。',
      hans: '2025 年一项有近一千名高中生参与的试验中，使用一般人工智能助手的学生，练习分数高出 48%；但拿走之后，成绩反而比从未用过的学生低 17%。年幼的孩子仍在建立基本能力，而这些正是人工智能最容易取代的。联合国教科文组织建议，独立使用的最低年龄为 13 岁。',
    },
    ours: {
      text: {
        en: 'We told the government no: teachers can show AI to the whole class, but no accounts of their own in Primary 1 to 3.',
        zh: '我們向政府的建議是「不應該」：老師可以向全班示範，但小一至小三不設個人帳戶。',
        hans: '我们向政府的建议是“不应该”：老师可以向全班示范，但小一至小三不设个人帐户。',
      },
      link: '/policy/think-first',
    },
  },
];

export const voteWords = {
  yes: {
    en: 'Yes',
    zh: '應該',
    hans: '应该',
  },
  no: {
    en: 'No',
    zh: '不應該',
    hans: '不应该',
  },
  caseYes: {
    en: 'The case for yes',
    zh: '支持的理由',
    hans: '支持的理由',
  },
  caseNo: {
    en: 'The case for no',
    zh: '反對的理由',
    hans: '反对的理由',
  },
  pickedYes: {
    en: 'You said yes. Here is the best case against you.',
    zh: '你選了「應該」。這是反對你的最好理由。',
    hans: '你选了“应该”。这是反对你的最好理由。',
  },
  pickedNo: {
    en: 'You said no. Here is the best case against you.',
    zh: '你選了「不應該」。這是反對你的最好理由。',
    hans: '你选了“不应该”。这是反对你的最好理由。',
  },
  keep: {
    en: 'Keep my vote',
    zh: '維持原來的選擇',
    hans: '维持原来的选择',
  },
  change: {
    en: 'Change my mind',
    zh: '改變主意',
    hans: '改变主意',
  },
  first: {
    en: 'You are the first to vote.',
    zh: '你是第一個投票的人。',
    hans: '你是第一个投票的人。',
  },
  total: {
    en: '{n} people have voted.',
    zh: '已有 {n} 人投票。',
    hans: '已有 {n} 人投票。',
  },
  changedNone: {
    en: 'Nobody has changed their mind yet.',
    zh: '暫時未有人改變主意。',
    hans: '暂时未有人改变主意。',
  },
  changedOne: {
    en: 'One changed their mind after reading the other side.',
    zh: '其中 1 人讀過另一方的理由後改變了主意。',
    hans: '其中 1 人读过另一方的理由后改变了主意。',
  },
  changedMany: {
    en: '{c} changed their minds after reading the other side.',
    zh: '其中 {c} 人讀過另一方的理由後改變了主意。',
    hans: '其中 {c} 人读过另一方的理由后改变了主意。',
  },
  oneVote: {
    en: 'One person voted.',
    zh: '共有 1 人投票。',
    hans: '共有 1 人投票。',
  },
  noVotes: {
    en: 'Nobody voted on this one.',
    zh: '這一題沒有人投票。',
    hans: '这一题没有人投票。',
  },
  failed: {
    en: 'Your vote didn’t go through. Please try again in a minute.',
    zh: '投票未能送出，請稍後再試。',
    hans: '投票未能送出，请稍后再试。',
  },
  noCount: {
    en: 'The count isn’t available right now.',
    zh: '暫時未能顯示票數。',
    hans: '暂时未能显示票数。',
  },
  ours: {
    en: 'Where we stand',
    zh: '我們的立場',
    hans: '我们的立场',
  },
  read: {
    en: 'Read our proposal',
    zh: '閱讀我們的建議書',
    hans: '阅读我们的建议书',
  },
  pass: {
    en: 'Know someone who’d disagree? Send it to them.',
    zh: '認識會反對你的人？傳給他們。',
    hans: '认识会反对你的人？传给他们。',
  },
  note: {
    en: 'A straw poll of people who visit this site, not a survey. We store the vote and nothing about you.',
    zh: '這是網站訪客的非正式投票，不是民意調查。我們只記錄投票，不記錄你的任何資料。',
    hans: '这是网站访客的非正式投票，不是民意调查。我们只记录投票，不记录你的任何资料。',
  },
  noScript: {
    en: 'Voting needs JavaScript, which is switched off in this browser.',
    zh: '投票需要 JavaScript，而這個瀏覽器已將它關閉。',
    hans: '投票需要 JavaScript，而这个浏览器已将它关闭。',
  },
} satisfies Record<string, Words>;
