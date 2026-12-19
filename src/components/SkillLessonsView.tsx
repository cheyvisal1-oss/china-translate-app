import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Circle, Volume2, Turtle, Lightbulb } from 'lucide-react';
import { SKILL_MODULES } from '../data/curriculum';
import { SkillModule } from '../types';
import { speakChinese, TONE_COLORS } from '../utils/speech';

interface SkillLessonsViewProps {
  masteredIds: Set<string>;
  onToggleMastered: (id: string) => void;
}

export function SkillLessonsView({ masteredIds, onToggleMastered }: SkillLessonsViewProps) {
  const [activeModule, setActiveModule] = useState<SkillModule | null>(null);

  if (!activeModule) {
    return (
      <div className="skills-overview">
        <div className="card intro-banner">
          <h2>ផ្លូវរៀន Master Skill (ភាសាចិន → ភាសាខ្មែរ)</h2>
          <p>
            ជ្រើសរើសមេរៀនខាងក្រោមដើម្បីរៀនអក្សរចិន ភីងអ៊ីង (Pinyin) សំឡេងអានជាភាសាខ្មែរ
            និងអត្ថន័យខ្មែរ។
          </p>
        </div>

        <div className="modules-grid">
          {SKILL_MODULES.map((mod) => {
            const doneCount = mod.items.filter((i) => masteredIds.has(i.id)).length;
            const pct = Math.round((doneCount / mod.items.length) * 100);
            return (
              <button
                key={mod.id}
                type="button"
                className="card module-card"
                onClick={() => setActiveModule(mod)}
              >
                <div className="module-top">
                  <span className="module-icon" style={{ backgroundColor: `${mod.color}18` }}>
                    {mod.icon}
                  </span>
                  <span className="level-badge">{mod.level}</span>
                </div>
                <div className="module-titles">
                  <div className="module-title-kh">{mod.titleKh}</div>
                  <div className="module-title-sub">
                    {mod.titleZh} · {mod.titleEn}
                  </div>
                </div>
                <p className="module-desc">{mod.descriptionKh}</p>
                <div className="module-progress">
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${pct}%`, backgroundColor: mod.color }}
                    />
                  </div>
                  <span className="progress-text">
                    {doneCount}/{mod.items.length} ចេះច្បាស់
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const doneInModule = activeModule.items.filter((i) => masteredIds.has(i.id)).length;

  return (
    <div className="lesson-detail">
      <div className="lesson-header card">
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => setActiveModule(null)}
        >
          <ArrowLeft size={18} /> ត្រឡប់ក្រោយ
        </button>
        <div className="lesson-header-info">
          <div className="lesson-header-title">
            <span>{activeModule.icon}</span> {activeModule.titleKh}
          </div>
          <div className="lesson-header-sub">
            {activeModule.titleZh} · {doneInModule}/{activeModule.items.length} ចេះច្បាស់
          </div>
        </div>
      </div>

      <div className="lesson-cards-list">
        {activeModule.items.map((item) => {
          const isMastered = masteredIds.has(item.id);
          return (
            <div
              key={item.id}
              className={`card vocab-detail-card ${isMastered ? 'mastered' : ''}`}
            >
              <div className="vocab-detail-main">
                <div className="vocab-zh-col">
                  <div className="hanzi-xl">{item.hanzi}</div>
                  <div className="pinyin-lg">{item.pinyin}</div>
                  <div className="tone-dots">
                    {item.tones.map((t, idx) => {
                      const c = TONE_COLORS[t] || TONE_COLORS[0];
                      return (
                        <span
                          key={idx}
                          className="tone-mini-pill"
                          style={{ backgroundColor: c.bg, color: c.text }}
                        >
                          {c.label}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <div className="vocab-km-col">
                  <div className="km-block">
                    <span className="km-label">អត្ថន័យខ្មែរ</span>
                    <div className="khmer-meaning-xl">{item.khmerMeaning}</div>
                  </div>
                  <div className="km-block">
                    <span className="km-label">សំឡេងអានខ្មែរ</span>
                    <div className="khmer-phonetic-box">{item.khmerPhonetic}</div>
                  </div>
                  <div className="english-gloss">English: {item.english}</div>
                </div>
              </div>

              {item.note && (
                <div className="vocab-note">
                  <Lightbulb size={16} /> <span>{item.note}</span>
                </div>
              )}

              {item.example && (
                <div className="vocab-example-box">
                  <div className="example-header">
                    <span>ឧទាហរណ៍ប្រយោគ (Example)</span>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => speakChinese(item.example!.hanzi, 0.85)}
                      title="ស្តាប់ប្រយោគឧទាហរណ៍"
                    >
                      <Volume2 size={15} />
                    </button>
                  </div>
                  <div className="example-zh">{item.example.hanzi}</div>
                  <div className="example-py">{item.example.pinyin}</div>
                  <div className="example-km-ph">អាន៖ {item.example.khmerPhonetic}</div>
                  <div className="example-km-tr">ប្រែ៖ {item.example.khmerMeaning}</div>
                </div>
              )}

              <div className="vocab-detail-actions">
                <div className="audio-group">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => speakChinese(item.hanzi, 0.9)}
                  >
                    <Volume2 size={16} /> អានធម្មតា
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => speakChinese(item.hanzi, 0.6)}
                  >
                    <Turtle size={16} /> អានយឺតៗ
                  </button>
                </div>

                <button
                  type="button"
                  className={`btn ${isMastered ? 'btn-success' : 'btn-outline'}`}
                  onClick={() => onToggleMastered(item.id)}
                >
                  {isMastered ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                  {isMastered ? 'ចេះច្បាស់ហើយ' : 'សម្គាល់ថាចេះ'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
