// The press page (Press.astro), in every language. Facts and figures come
// from facts.ts; only the words are here. `{…}` marks are filled in there.
type Words = { en: string; zh: string; hans: string };

export const press = {
  title: {
    en: 'Press',
    zh: '傳媒',
    hans: '传媒',
  },
  description: {
    en: 'For journalists: who AI For Good Hong Kong is, key facts, how to describe us, logos and photos to download, and who to contact.',
    zh: '給傳媒：AI For Good 香港的簡介、主要數字、怎樣描述我們、可下載的標誌和相片，以及聯絡方法。',
    hans: '给传媒：AI For Good 香港的简介、主要数字、怎样描述我们、可下载的标志和照片，以及联系方法。',
  },
  heading: {
    en: 'Writing <span class="drawn-under">about us</span>?',
    zh: '想報道<span class="drawn-under">我們</span>？',
    hans: '想报道<span class="drawn-under">我们</span>？',
  },
  lead: {
    en: 'Take what you need: a short description, the facts, logos and photos. For an interview or a check of anything here, email {email}. We usually reply within a week, so please tell us your deadline.',
    zh: '這裡有簡介、數字、標誌和相片，歡迎取用。如想訪問我們，或核實任何資料，請電郵至 {email}。我們通常會在一星期內回覆，請告訴我們你的截稿時間。',
    hans: '这里有简介、数字、标志和照片，欢迎取用。如想访问我们，或核实任何资料，请发电子邮件至 {email}。我们通常会在一星期内回复，请告诉我们你的截稿时间。',
  },
  aboutTitle: {
    en: 'Who we are',
    zh: '我們是誰',
    hans: '我们是谁',
  },
  aboutNote: {
    en: 'Use either as it is.',
    zh: '兩段都可直接使用。',
    hans: '两段都可直接使用。',
  },
  shortLabel: {
    en: 'In one sentence',
    zh: '一句話',
    hans: '一句话',
  },
  short: {
    en: 'AI For Good Hong Kong is a student-run organisation that writes policy recommendations for the government and gives free tutoring to primary school children from underprivileged families.',
    zh: 'AI For Good 香港是一個由學生營運的組織，為政府撰寫政策建議，並為基層家庭的小學生提供免費補習。',
    hans: 'AI For Good 香港是一个由学生运营的组织，为政府撰写政策建议，并为基层家庭的小学生提供免费补习。',
  },
  longLabel: {
    en: 'In a paragraph',
    zh: '一段話',
    hans: '一段话',
  },
  long: {
    en: 'AI For Good Hong Kong was started by students in June 2023 and is still run entirely by students, now more than 35 of them. It has answered every Policy Address and Budget consultation since 2024, sending the government around twenty recommendations a year on AI, education, jobs and the economy. Its {tutors} trained student tutors have taught AI, maths, English, economics and science, for free, to {children} children in {schools} schools.',
    zh: 'AI For Good 香港由學生在 2023 年 6 月創立，至今仍全由學生營運，現有超過 35 名成員。自 2024 年起，它回應了每一份施政報告和財政預算案諮詢，每年就人工智能、教育、就業和經濟向政府提交約二十項建議。它的 {tutors} 位受訓學生導師，在 {schools} 間學校為 {children} 個孩子免費教授人工智能、數學、英文、經濟和科學。',
    hans: 'AI For Good 香港由学生在 2023 年 6 月创立，至今仍全由学生运营，现有超过 35 名成员。自 2024 年起，它回应了每一份施政报告和财政预算案咨询，每年就人工智能、教育、就业和经济向政府提交约二十项建议。它的 {tutors} 位受训学生导师，在 {schools} 所学校为 {children} 个孩子免费教授人工智能、数学、英文、经济和科学。',
  },
  copy: {
    en: 'Copy',
    zh: '複製',
    hans: '复制',
  },
  copied: {
    en: 'Copied',
    zh: '已複製',
    hans: '已复制',
  },
  factsTitle: {
    en: 'Key facts',
    zh: '主要數字',
    hans: '主要数字',
  },
  asOf: {
    en: 'As of {date}.',
    zh: '截至 {date}。',
    hans: '截至 {date}。',
  },
  founded: {
    en: 'Founded',
    zh: '成立',
    hans: '成立',
  },
  foundedBy: {
    en: '{when}, by {who}',
    zh: '{when}，由 {who} 創辦',
    hans: '{when}，由 {who} 创办',
  },
  members: {
    en: 'Members',
    zh: '成員',
    hans: '成员',
  },
  membersValue: {
    en: '{n} students',
    zh: '{n} 位學生',
    hans: '{n} 位学生',
  },
  policy: {
    en: 'Policy',
    zh: '政策',
    hans: '政策',
  },
  policyValue: {
    en: 'About 20 recommendations a year; every Policy Address and Budget consultation since 2024',
    zh: '每年約 20 項建議；自 2024 年起回應每一份施政報告及財政預算案諮詢',
    hans: '每年约 20 项建议；自 2024 年起回应每一份施政报告及财政预算案咨询',
  },
  teaching: {
    en: 'Teaching',
    zh: '教學',
    hans: '教学',
  },
  teachingValue: {
    en: '{children} children, {schools} schools, {tutors} trained tutors',
    zh: '{children} 個孩子、{schools} 間學校、{tutors} 位受訓導師',
    hans: '{children} 个孩子、{schools} 所学校、{tutors} 位受训导师',
  },
  result: {
    en: 'Class bands',
    zh: '組別',
    hans: '组别',
  },
  resultValue: {
    en: '{band} of our students have moved up at least one class band since 2024',
    zh: '自 2024 年起，{band} 的學生至少升了一個組別',
    hans: '自 2024 年起，{band} 的学生至少升了一个组别',
  },
  rightTitle: {
    en: 'Getting it right',
    zh: '避免誤會',
    hans: '避免误会',
  },
  rightNote: {
    en: 'Three things that are easy to mix up.',
    zh: '三件容易混淆的事。',
    hans: '三件容易混淆的事。',
  },
  nameHead: {
    en: 'Our name',
    zh: '我們的名稱',
    hans: '我们的名称',
  },
  nameText: {
    en: 'Other organisations are also called AI for Good. Please write “AI For Good Hong Kong” the first time.',
    zh: '也有其他組織名為 AI for Good。首次提及時，請寫「AI For Good 香港」。',
    hans: '也有其他组织名为 AI for Good。首次提及时，请写“AI For Good 香港”。',
  },
  allHead: {
    en: 'AI for All is not ours',
    zh: 'AI for All 不是我們的計劃',
    hans: 'AI for All 不是我们的计划',
  },
  allText: {
    en: 'AI for All is a government programme, paid for and run by public bodies. We recommended a programme like it, and the {budget} Budget went that way. We didn’t fund it and we don’t run it.',
    zh: 'AI for All（中文名稱為「全民AI」普惠計劃）是政府的計劃，由公營機構出資和推行。我們提出過這類計劃的建議，而 {budget} 年度財政預算案朝這個方向走。我們沒有出資，也沒有參與營運。',
    hans: 'AI for All（中文名称为“全民AI”普惠计划）是政府的计划，由公营机构出资和推行。我们提出过这类计划的建议，而 {budget} 年度财政预算案朝这个方向走。我们没有出资，也没有参与运营。',
  },
  bandHead: {
    en: 'The {band} is not ours alone',
    zh: '{band} 並非我們獨有的功勞',
    hans: '{band} 并非我们独有的功劳',
  },
  bandText: {
    en: 'Teachers, families and the students themselves did the work. Please don’t write that our tutoring caused it.',
    zh: '這是老師、家長和學生自己努力的成果。請不要寫成是我們的補習所致。',
    hans: '这是老师、家长和学生自己努力的成果。请不要写成是我们的补习所致。',
  },
  logosTitle: {
    en: 'Logos',
    zh: '標誌',
    hans: '标志',
  },
  logosNote: {
    en: 'Please don’t recolour, stretch or redraw them.',
    zh: '請勿改色、拉伸或重新繪製。',
    hans: '请勿改色、拉伸或重新绘制。',
  },
  logoLight: {
    en: 'For light backgrounds',
    zh: '淺色背景用',
    hans: '浅色背景用',
  },
  logoDark: {
    en: 'For dark backgrounds',
    zh: '深色背景用',
    hans: '深色背景用',
  },
  logoSquare: {
    en: 'Square, for profiles',
    zh: '方形，用於頭像',
    hans: '方形，用于头像',
  },
  photosTitle: {
    en: 'Photos',
    zh: '相片',
    hans: '照片',
  },
  photosNote: {
    en: 'Free to use in stories about us. Credit: AI For Good Hong Kong. For photos from lessons, please ask first: they show children.',
    zh: '可免費用於有關我們的報道，請註明「相片由 AI For Good 香港提供」。如需課堂相片，請先聯絡我們，因為當中有兒童。',
    hans: '可免费用于有关我们的报道，请注明“照片由 AI For Good 香港提供”。如需课堂照片，请先联系我们，因为当中有儿童。',
  },
  photoClassroom: {
    en: 'Members in a classroom at Ho Man Tin Ling To Catholic School',
    zh: '成員攝於天主教領島學校的課室',
    hans: '成员摄于天主教领岛学校的教室',
  },
  photoOutside: {
    en: 'Members outside Ho Man Tin Ling To Catholic School',
    zh: '成員攝於天主教領島學校門外',
    hans: '成员摄于天主教领岛学校门外',
  },
  photoYear: {
    en: 'Tutors at the end of the 2025–26 year',
    zh: '導師攝於 2025–26 年度結束時',
    hans: '导师摄于 2025–26 年度结束时',
  },
  download: {
    en: 'Download',
    zh: '下載',
    hans: '下载',
  },
  moreTitle: {
    en: 'Read our work',
    zh: '閱讀我們的工作',
    hans: '阅读我们的工作',
  },
  moreText: {
    en: 'Every submission we’ve sent, with what we asked for and where it stands.',
    zh: '我們提交過的每一份意見書、提出了什麼，以及目前進展。',
    hans: '我们提交过的每一份意见书、提出了什么，以及目前进展。',
  },
  teamLink: {
    en: 'The people who lead it',
    zh: '帶領團隊的成員',
    hans: '带领团队的成员',
  },
  recordLink: {
    en: 'Government action since, with press reports',
    zh: '政府之後的行動和相關報道',
    hans: '政府之后的行动和相关报道',
  },
  moreLink: {
    en: 'All our submissions',
    zh: '我們所有的意見書',
    hans: '我们所有的意见书',
  },
} satisfies Record<string, Words>;
