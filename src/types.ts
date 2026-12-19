export interface VocabExample {
  hanzi: string;
  pinyin: string;
  khmerPhonetic: string;
  khmerMeaning: string;
}

export interface VocabItem {
  id: string;
  hanzi: string;
  pinyin: string;
  khmerPhonetic: string;
  khmerMeaning: string;
  english: string;
  tones: number[];
  category: string;
  note?: string;
  example?: VocabExample;
}

export interface SkillModule {
  id: string;
  titleKh: string;
  titleEn: string;
  titleZh: string;
  level: 'HSK 1' | 'HSK 2' | 'Essential';
  descriptionKh: string;
  icon: string;
  color: string;
  items: VocabItem[];
}

export interface ToneGuide {
  tone: number;
  nameZh: string;
  nameKh: string;
  mark: string;
  exampleHanzi: string;
  examplePinyin: string;
  exampleKhPhonetic: string;
  exampleKhMeaning: string;
  contour: string;
  tipKh: string;
}
