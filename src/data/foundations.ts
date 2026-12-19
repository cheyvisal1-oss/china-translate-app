export interface PinyinSymbol {
  symbol: string;
  speakAs: string;
  khmerSound: string;
  group?: string;
}

export interface StrokeItem {
  nameZh: string;
  pinyin: string;
  nameKh: string;
  glyph: string;
  example: string;
}

export interface RadicalItem {
  radical: string;
  nameZh: string;
  pinyin: string;
  meaningKh: string;
  examples: string;
}

export interface ToneChangeRule {
  titleKh: string;
  titleZh: string;
  ruleKh: string;
  examples: { hanzi: string; original: string; spoken: string; meaningKh: string }[];
}

export const INITIALS_23: PinyinSymbol[] = [
  { symbol: 'b', speakAs: '波', khmerSound: 'ប៉ (មិនបង្ហើបខ្យល់)' },
  { symbol: 'p', speakAs: '坡', khmerSound: 'ផ (បង្ហើបខ្យល់)' },
  { symbol: 'm', speakAs: '摸', khmerSound: 'ម' },
  { symbol: 'f', speakAs: '佛', khmerSound: 'ហ្វ' },
  { symbol: 'd', speakAs: '得', khmerSound: 'ត (មិនបង្ហើបខ្យល់)' },
  { symbol: 't', speakAs: '特', khmerSound: 'ថ (បង្ហើបខ្យល់)' },
  { symbol: 'n', speakAs: '呢', khmerSound: 'ន' },
  { symbol: 'l', speakAs: '勒', khmerSound: 'ល' },
  { symbol: 'g', speakAs: '哥', khmerSound: 'ក (មិនបង្ហើបខ្យល់)' },
  { symbol: 'k', speakAs: '科', khmerSound: 'ខ (បង្ហើបខ្យល់)' },
  { symbol: 'h', speakAs: '喝', khmerSound: 'ហ' },
  { symbol: 'j', speakAs: '基', khmerSound: 'ជី (ស្រាល)' },
  { symbol: 'q', speakAs: '欺', khmerSound: 'ឈី (បង្ហើបខ្យល់)' },
  { symbol: 'x', speakAs: '希', khmerSound: 'ស៊ី (ស្រាល)' },
  { symbol: 'zh', speakAs: '知', khmerSound: 'ជឺ (មូលអណ្តាត)' },
  { symbol: 'ch', speakAs: '吃', khmerSound: 'ឈឺ (មូលអណ្តាត)' },
  { symbol: 'sh', speakAs: '诗', khmerSound: 'ស៊ឺ (មូលអណ្តាត)' },
  { symbol: 'r', speakAs: '日', khmerSound: 'រឺ / យឺ (មូលអណ្តាត)' },
  { symbol: 'z', speakAs: '资', khmerSound: 'ចឺ (អណ្តាតត្រង់)' },
  { symbol: 'c', speakAs: '雌', khmerSound: 'ឆឺ (អណ្តាតត្រង់)' },
  { symbol: 's', speakAs: '思', khmerSound: 'ស៊ឺ (អណ្តាតត្រង់)' },
  { symbol: 'y', speakAs: '衣', khmerSound: 'យ / អ៊ី' },
  { symbol: 'w', speakAs: '乌', khmerSound: 'វ / អ៊ូ' },
];

export const FINALS_36: PinyinSymbol[] = [
  // Single vowels (6)
  { symbol: 'a', speakAs: '啊', khmerSound: 'អា', group: 'ស្រៈទោល (6)' },
  { symbol: 'o', speakAs: '喔', khmerSound: 'អូ', group: 'ស្រៈទោល (6)' },
  { symbol: 'e', speakAs: '鹅', khmerSound: 'អឺ', group: 'ស្រៈទោល (6)' },
  { symbol: 'i', speakAs: '衣', khmerSound: 'អ៊ី', group: 'ស្រៈទោល (6)' },
  { symbol: 'u', speakAs: '乌', khmerSound: 'អ៊ូ', group: 'ស្រៈទោល (6)' },
  { symbol: 'ü', speakAs: '迂', khmerSound: 'អ៊ី (មូលមាត់)', group: 'ស្រៈទោល (6)' },

  // Compound vowels (9)
  { symbol: 'ai', speakAs: '哀', khmerSound: 'អាយ', group: 'ស្រៈផ្សំ (9)' },
  { symbol: 'ei', speakAs: '诶', khmerSound: 'អី', group: 'ស្រៈផ្សំ (9)' },
  { symbol: 'ui', speakAs: '威', khmerSound: 'អ៊ុយ', group: 'ស្រៈផ្សំ (9)' },
  { symbol: 'ao', speakAs: '熬', khmerSound: 'អាវ', group: 'ស្រៈផ្សំ (9)' },
  { symbol: 'ou', speakAs: '欧', khmerSound: 'អូវ', group: 'ស្រៈផ្សំ (9)' },
  { symbol: 'iu', speakAs: '优', khmerSound: 'អ៊ីវ', group: 'ស្រៈផ្សំ (9)' },
  { symbol: 'ie', speakAs: '耶', khmerSound: 'អៀ', group: 'ស្រៈផ្សំ (9)' },
  { symbol: 'üe', speakAs: '约', khmerSound: 'យៀ', group: 'ស្រៈផ្សំ (9)' },
  { symbol: 'er', speakAs: '儿', khmerSound: 'អឺរ (មូលអណ្តាត)', group: 'ស្រៈផ្សំ (9)' },

  // Front nasal finals (5)
  { symbol: 'an', speakAs: '安', khmerSound: 'អាន', group: 'ស្រៈច្រមុះមុខ (5)' },
  { symbol: 'en', speakAs: '恩', khmerSound: 'អិន', group: 'ស្រៈច្រមុះមុខ (5)' },
  { symbol: 'in', speakAs: '因', khmerSound: 'អ៊ីន', group: 'ស្រៈច្រមុះមុខ (5)' },
  { symbol: 'un', speakAs: '温', khmerSound: 'អ៊ុន', group: 'ស្រៈច្រមុះមុខ (5)' },
  { symbol: 'ün', speakAs: '晕', khmerSound: 'អ៊ីន (មូលមាត់)', group: 'ស្រៈច្រមុះមុខ (5)' },

  // Back nasal finals (4)
  { symbol: 'ang', speakAs: '昂', khmerSound: 'អាង', group: 'ស្រៈច្រមុះក្រោយ (4)' },
  { symbol: 'eng', speakAs: '鞥', khmerSound: 'អឹង', group: 'ស្រៈច្រមុះក្រោយ (4)' },
  { symbol: 'ing', speakAs: '英', khmerSound: 'អ៊ីង', group: 'ស្រៈច្រមុះក្រោយ (4)' },
  { symbol: 'ong', speakAs: '轰', khmerSound: 'អុង', group: 'ស្រៈច្រមុះក្រោយ (4)' },

  // Medial combinations (12)
  { symbol: 'ia', speakAs: '呀', khmerSound: 'អៀ', group: 'ស្រៈផ្សំបន្ថែម (12)' },
  { symbol: 'iao', speakAs: '腰', khmerSound: 'អៀវ', group: 'ស្រៈផ្សំបន្ថែម (12)' },
  { symbol: 'ian', speakAs: '烟', khmerSound: 'អៀន', group: 'ស្រៈផ្សំបន្ថែម (12)' },
  { symbol: 'iang', speakAs: '央', khmerSound: 'អៀង', group: 'ស្រៈផ្សំបន្ថែម (12)' },
  { symbol: 'iong', speakAs: '拥', khmerSound: 'យុង', group: 'ស្រៈផ្សំបន្ថែម (12)' },
  { symbol: 'ua', speakAs: '蛙', khmerSound: 'អ្វា', group: 'ស្រៈផ្សំបន្ថែម (12)' },
  { symbol: 'uo', speakAs: '窝', khmerSound: 'អ៊ួ', group: 'ស្រៈផ្សំបន្ថែម (12)' },
  { symbol: 'uai', speakAs: '歪', khmerSound: 'អ្វាយ', group: 'ស្រៈផ្សំបន្ថែម (12)' },
  { symbol: 'uan', speakAs: '弯', khmerSound: 'អ្វាន', group: 'ស្រៈផ្សំបន្ថែម (12)' },
  { symbol: 'uang', speakAs: '汪', khmerSound: 'អ្វាង', group: 'ស្រៈផ្សំបន្ថែម (12)' },
  { symbol: 'üan', speakAs: '冤', khmerSound: 'យៀន', group: 'ស្រៈផ្សំបន្ថែម (12)' },
  { symbol: 'ueng', speakAs: '翁', khmerSound: 'អ៊ឹង', group: 'ស្រៈផ្សំបន្ថែម (12)' },
];

export const WHOLE_SYLLABLES_16: PinyinSymbol[] = [
  { symbol: 'zhi', speakAs: '知', khmerSound: 'ជឺ' },
  { symbol: 'chi', speakAs: '吃', khmerSound: 'ឈឺ' },
  { symbol: 'shi', speakAs: '诗', khmerSound: 'ស៊ឺ' },
  { symbol: 'ri', speakAs: '日', khmerSound: 'រឺ' },
  { symbol: 'zi', speakAs: '资', khmerSound: 'ចឺ' },
  { symbol: 'ci', speakAs: '雌', khmerSound: 'ឆឺ' },
  { symbol: 'si', speakAs: '思', khmerSound: 'ស៊ឺ' },
  { symbol: 'yi', speakAs: '衣', khmerSound: 'អ៊ី' },
  { symbol: 'wu', speakAs: '乌', khmerSound: 'អ៊ូ' },
  { symbol: 'yu', speakAs: '鱼', khmerSound: 'អ៊ី (មូលមាត់)' },
  { symbol: 'ye', speakAs: '耶', khmerSound: 'យេ' },
  { symbol: 'yue', speakAs: '月', khmerSound: 'យៀ' },
  { symbol: 'yuan', speakAs: '圆', khmerSound: 'យៀន' },
  { symbol: 'yin', speakAs: '音', khmerSound: 'អ៊ីន' },
  { symbol: 'yun', speakAs: '云', khmerSound: 'យីន' },
  { symbol: 'ying', speakAs: '英', khmerSound: 'អ៊ីង' },
];

export const TONE_CHANGE_RULES: ToneChangeRule[] = [
  {
    titleKh: '១. ការប្រែប្រួលសំឡេងទី ៣ + សំឡេងទី ៣',
    titleZh: '三声变调 (3 + 3 → 2 + 3)',
    ruleKh: 'ពេលសំឡេងទី ៣ ពីរនៅជាប់គ្នា ពាក្យមុខត្រូវអានជាសំឡេងទី ២ (ឡើង)។',
    examples: [
      { hanzi: '你好', original: 'nǐ hǎo', spoken: 'ní hǎo (នី ហាវ)', meaningKh: 'សួស្តី' },
      { hanzi: '很好', original: 'hěn hǎo', spoken: 'hén hǎo (ហឹន ហាវ)', meaningKh: 'ល្អណាស់' },
      { hanzi: '可以', original: 'kě yǐ', spoken: 'ké yǐ (ខឹ អ៊ី)', meaningKh: 'អាច / បាន' },
    ],
  },
  {
    titleKh: '២. ការប្រែប្រួលរបស់ពាក្យ 不 (bù)',
    titleZh: '“不”的变调',
    ruleKh: '不 (bù) ប្តូរទៅជា bú ពេលនៅមុខពាក្យសំឡេងទី ៤។',
    examples: [
      { hanzi: '不是', original: 'bù shì', spoken: 'bú shì (ពូ ស៊ឺ)', meaningKh: 'មិនមែនទេ' },
      { hanzi: '不要', original: 'bù yào', spoken: 'bú yào (ពូ យ៉ាវ)', meaningKh: 'មិនយក / កុំ' },
      { hanzi: '不去', original: 'bù qù', spoken: 'bú qù (ពូ ឈី)', meaningKh: 'មិនទៅទេ' },
    ],
  },
  {
    titleKh: '៣. ការប្រែប្រួលរបស់ពាក្យ 一 (yī)',
    titleZh: '“一”的变调',
    ruleKh: '一 (yī) អានជា yí នៅមុខសំឡេងទី ៤ និងអានជា yì នៅមុខសំឡេងទី ១, ២, ៣។',
    examples: [
      { hanzi: '一个', original: 'yī gè', spoken: 'yí gè (អ៊ី កឹ)', meaningKh: 'មួយ (ចំនួន)' },
      { hanzi: '一天', original: 'yī tiān', spoken: 'yì tiān (អ៊ី ធៀន)', meaningKh: 'មួយថ្ងៃ' },
      { hanzi: '一起', original: 'yī qǐ', spoken: 'yì qǐ (អ៊ី ឈី)', meaningKh: 'ជាមួយគ្នា' },
    ],
  },
];

export const STROKES_LIST: StrokeItem[] = [
  { nameZh: '横', pinyin: 'héng', nameKh: 'គំនូសដេក (ឆ្វេងទៅស្តាំ)', glyph: '一', example: '三, 十' },
  { nameZh: '竖', pinyin: 'shù', nameKh: 'គំនូសឈរ (លើចុះក្រោម)', glyph: '丨', example: '十, 中' },
  { nameZh: '撇', pinyin: 'piě', nameKh: 'គំនូសទាញឆ្វេង', glyph: '丿', example: '人, 八' },
  { nameZh: '捺', pinyin: 'nà', nameKh: 'គំនូសទាញស្តាំ', glyph: '㇏', example: '人, 大' },
  { nameZh: '点', pinyin: 'diǎn', nameKh: 'គំនូសចំណុច', glyph: '丶', example: '六, 主' },
  { nameZh: '提', pinyin: 'tí', nameKh: 'គំនូសទាញឡើងលើ', glyph: '㇀', example: '我, 打' },
  { nameZh: '横折', pinyin: 'héng zhé', nameKh: 'ដេកហើយបត់ចុះ', glyph: '𠃍', example: '口, 日' },
  { nameZh: '竖钩', pinyin: 'shù gōu', nameKh: 'ឈរហើយកង្វក់', glyph: '亅', example: '小, 水' },
];

export const RADICALS_LIST: RadicalItem[] = [
  { radical: '亻', nameZh: '单人旁', pinyin: 'dān rén páng', meaningKh: 'ទាក់ទងនឹងមនុស្ស', examples: '你, 他, 们' },
  { radical: '口', nameZh: '口字旁', pinyin: 'kǒu zì páng', meaningKh: 'ទាក់ទងនឹងមាត់ / ការនិយាយ / ញ៉ាំ', examples: '吃, 喝, 吗' },
  { radical: '氵', nameZh: '三点水', pinyin: 'sān diǎn shuǐ', meaningKh: 'ទាក់ទងនឹងទឹក', examples: '水, 河, 洗' },
  { radical: '女', nameZh: '女字旁', pinyin: 'nǚ zì páng', meaningKh: 'ទាក់ទងនឹងស្ត្រី', examples: '好, 妈, 她' },
  { radical: '讠', nameZh: '言字旁', pinyin: 'yán zì páng', meaningKh: 'ទាក់ទងនឹងពាក្យសម្តី', examples: '说, 请, 谢' },
  { radical: '心 / 忄', nameZh: '竖心旁', pinyin: 'shù xīn páng', meaningKh: 'ទាក់ទងនឹងចិត្ត / អារម្មណ៍', examples: '想, 忙, 快' },
];

export const STROKE_ORDER_RULES = [
  '១. លើមុន ក្រោមក្រោយ (先上后下) — ឧ. 三, 早',
  '២. ឆ្វេងមុន ស្តាំក្រោយ (先左后右) — ឧ. 你, 好',
  '៣. ដេកមុន ឈរក្រោយ (先横后竖) — ឧ. 十, 干',
  '៤. ទាញឆ្វេងមុន ទាញស្តាំក្រោយ (先撇后捺) — ឧ. 人, 大',
  '៥. ក្រៅមុន ក្នុងក្រោយ (先外后内) — ឧ. 月, 问',
  '៦. ចូលក្នុងហើយ ទើបបិទ (先进后关) — ឧ. 日, 回, 国',
  '៧. កណ្តាលមុន សងខាងក្រោយ (先中间后两边) — ឧ. 小, 水',
];
