import { Volume2, Turtle } from 'lucide-react';
import { TONE_GUIDES } from '../data/curriculum';
import { speakChinese, TONE_COLORS } from '../utils/speech';

const TONE_PATHS: Record<number, string> = {
  1: 'M 10 20 L 90 20',
  2: 'M 10 60 Q 50 45 90 15',
  3: 'M 10 45 Q 45 80 90 30',
  4: 'M 10 15 L 90 75',
};

export function ToneLabView() {
  return (
    <div className="tone-lab">
      <div className="card intro-banner">
        <h2>មន្ទីរពិសោធន៍សំឡេងទាំង ៤ (Mandarin 4 Tones)</h2>
        <p>
          ក្នុងភាសាចិន សំឡេងឡើងចុះផ្លាស់ប្តូរអត្ថន័យទាំងស្រុង! ឧទាហរណ៍៖ ពាក្យ <strong>ma</strong>{' '}
          អាចមានន័យថា ម្តាយ (妈), ធ្មៃ (麻), សេះ (马) ឬ ជេរ (骂)។ ចុចស្តាប់ដើម្បីហាត់បញ្ចេញសំឡេងតាម។
        </p>
      </div>

      <div className="tones-grid">
        {TONE_GUIDES.map((t) => {
          const color = TONE_COLORS[t.tone];
          return (
            <div key={t.tone} className="card tone-card">
              <div className="tone-card-header">
                <span
                  className="tone-badge"
                  style={{ backgroundColor: color.bg, color: color.text }}
                >
                  {t.nameKh}
                </span>
                <span className="tone-zh">{t.nameZh}</span>
              </div>

              <div className="tone-visual">
                <svg viewBox="0 0 100 90" className="tone-svg">
                  <line x1="10" y1="20" x2="90" y2="20" stroke="#e2e8f0" strokeDasharray="3 3" />
                  <line x1="10" y1="48" x2="90" y2="48" stroke="#e2e8f0" strokeDasharray="3 3" />
                  <line x1="10" y1="75" x2="90" y2="75" stroke="#e2e8f0" strokeDasharray="3 3" />
                  <path
                    d={TONE_PATHS[t.tone]}
                    fill="none"
                    stroke={color.text}
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="tone-example">
                  <div className="hanzi-xl">{t.exampleHanzi}</div>
                  <div className="pinyin-lg">{t.examplePinyin}</div>
                </div>
              </div>

              <div className="tone-meaning">
                <div className="khmer-meaning-md">{t.exampleKhMeaning}</div>
                <div className="khmer-phonetic-sm">{t.exampleKhPhonetic}</div>
              </div>

              <p className="tone-tip">{t.tipKh}</p>

              <div className="tone-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => speakChinese(t.exampleHanzi, 0.85)}
                >
                  <Volume2 size={16} /> ស្តាប់សំឡេង
                </button>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => speakChinese(t.exampleHanzi, 0.55)}
                >
                  <Turtle size={16} /> យឺតៗ
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
