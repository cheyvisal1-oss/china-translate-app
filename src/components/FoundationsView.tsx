import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import {
  INITIALS_23,
  FINALS_36,
  WHOLE_SYLLABLES_16,
  TONE_CHANGE_RULES,
  STROKES_LIST,
  RADICALS_LIST,
  STROKE_ORDER_RULES,
  PinyinSymbol,
} from '../data/foundations';
import { speakChinese } from '../utils/speech';

type SubTab = 'initials' | 'finals' | 'whole' | 'tone-change' | 'strokes';

function PinyinGrid({ items }: { items: PinyinSymbol[] }) {
  return (
    <div className="pinyin-grid">
      {items.map((item) => (
        <button
          key={item.symbol}
          type="button"
          className="card pinyin-tile"
          onClick={() => speakChinese(item.speakAs, 0.8)}
          title={`ចុចដើម្បីស្តាប់សំឡេង ${item.symbol}`}
        >
          <div className="pinyin-tile-top">
            <span className="pinyin-symbol">{item.symbol}</span>
            <Volume2 size={14} className="pinyin-speaker" />
          </div>
          <div className="pinyin-kh">{item.khmerSound}</div>
        </button>
      ))}
    </div>
  );
}

export function FoundationsView() {
  const [subTab, setSubTab] = useState<SubTab>('initials');

  const finalGroups = Array.from(new Set(FINALS_36.map((f) => f.group || '')));

  return (
    <div className="foundations-section">
      <div className="card intro-banner">
        <h2>មូលដ្ឋានគ្រឹះនៃភាសាចិន (汉语基础)</h2>
        <p>
          ក្បួនប្រកបអានអក្សរ (汉语拼音) ការប្រែប្រួលសំឡេង (变调) និងគំនូសសរសេរអក្សរចិន (汉字笔画)។
          ចុចលើអក្សរនីមួយៗដើម្បីស្តាប់សំឡេង!
        </p>
      </div>

      <div className="subtab-bar">
        <button
          type="button"
          className={`subtab-btn ${subTab === 'initials' ? 'active' : ''}`}
          onClick={() => setSubTab('initials')}
        >
          ១. ព្យញ្ជនៈ (23 声母)
        </button>
        <button
          type="button"
          className={`subtab-btn ${subTab === 'finals' ? 'active' : ''}`}
          onClick={() => setSubTab('finals')}
        >
          ២. ស្រៈ (36 韵母)
        </button>
        <button
          type="button"
          className={`subtab-btn ${subTab === 'whole' ? 'active' : ''}`}
          onClick={() => setSubTab('whole')}
        >
          ៣. ស្រៈពេញតួ (16 整体认读)
        </button>
        <button
          type="button"
          className={`subtab-btn ${subTab === 'tone-change' ? 'active' : ''}`}
          onClick={() => setSubTab('tone-change')}
        >
          ៤. ការប្រែប្រួលសំឡេង (变调)
        </button>
        <button
          type="button"
          className={`subtab-btn ${subTab === 'strokes' ? 'active' : ''}`}
          onClick={() => setSubTab('strokes')}
        >
          ៥. គំនូស &amp; ក្បួនសរសេរ (笔画)
        </button>
      </div>

      {subTab === 'initials' && (
        <div>
          <h3 className="sub-heading">ព្យញ្ជនៈទាំង ២៣ តួ (声母 23 个)</h3>
          <PinyinGrid items={INITIALS_23} />
        </div>
      )}

      {subTab === 'finals' && (
        <div className="finals-groups">
          {finalGroups.map((group) => (
            <div key={group} className="group-block">
              <h3 className="sub-heading">{group}</h3>
              <PinyinGrid items={FINALS_36.filter((f) => f.group === group)} />
            </div>
          ))}
        </div>
      )}

      {subTab === 'whole' && (
        <div>
          <h3 className="sub-heading">ស្រៈពេញតួទាំង ១៦ (整体认读音节 16 个)</h3>
          <p className="sub-desc">អានដោយផ្ទាល់ មិនបាច់ប្រកបព្យញ្ជនៈនិងស្រៈបំបែកគ្នាទេ។</p>
          <PinyinGrid items={WHOLE_SYLLABLES_16} />
        </div>
      )}

      {subTab === 'tone-change' && (
        <div className="tone-change-list">
          {TONE_CHANGE_RULES.map((rule) => (
            <div key={rule.titleZh} className="card rule-card">
              <div className="rule-header">
                <h3>{rule.titleKh}</h3>
                <span className="rule-zh">{rule.titleZh}</span>
              </div>
              <p className="rule-desc">{rule.ruleKh}</p>
              <div className="rule-examples">
                {rule.examples.map((ex) => (
                  <button
                    key={ex.hanzi}
                    type="button"
                    className="rule-ex-chip"
                    onClick={() => speakChinese(ex.hanzi, 0.85)}
                  >
                    <div className="ex-top">
                      <span className="hanzi-md">{ex.hanzi}</span>
                      <Volume2 size={14} />
                    </div>
                    <div className="ex-flow">
                      <span className="ex-orig">{ex.original}</span> →{' '}
                      <span className="ex-spoken">{ex.spoken}</span>
                    </div>
                    <div className="ex-km">{ex.meaningKh}</div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {subTab === 'strokes' && (
        <div className="strokes-section">
          <h3 className="sub-heading">គំនូសសរសេរអក្សរចិនមូលដ្ឋាន (汉字笔画)</h3>
          <div className="strokes-grid">
            {STROKES_LIST.map((s) => (
              <div key={s.nameZh} className="card stroke-card">
                <div className="stroke-glyph">{s.glyph}</div>
                <div className="stroke-info">
                  <div className="stroke-title">
                    {s.nameZh} <span className="pinyin-sm">({s.pinyin})</span>
                  </div>
                  <div className="stroke-kh">{s.nameKh}</div>
                  <div className="stroke-ex">ឧទាហរណ៍៖ {s.example}</div>
                </div>
              </div>
            ))}
          </div>

          <h3 className="sub-heading" style={{ marginTop: 24 }}>
            ឈ្មោះផ្នែកខាងនៃអក្សរចិនសំខាន់ៗ (汉字偏旁名称)
          </h3>
          <div className="strokes-grid">
            {RADICALS_LIST.map((r) => (
              <div key={r.nameZh} className="card stroke-card">
                <div className="stroke-glyph">{r.radical}</div>
                <div className="stroke-info">
                  <div className="stroke-title">
                    {r.nameZh} <span className="pinyin-sm">({r.pinyin})</span>
                  </div>
                  <div className="stroke-kh">{r.meaningKh}</div>
                  <div className="stroke-ex">ឧទាហរណ៍៖ {r.examples}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="card rule-card" style={{ marginTop: 24 }}>
            <h3 style={{ marginTop: 0 }}>ក្បួនសរសេរអក្សរចិនតាមលំដាប់លំដោយ (写字笔顺规则)</h3>
            <ul className="order-rules-list">
              {STROKE_ORDER_RULES.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
