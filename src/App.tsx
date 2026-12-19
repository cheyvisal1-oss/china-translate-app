import { useState, useEffect } from 'react';
import { Languages, BookOpen, Layers, AudioWaveform, Award, Sparkles } from 'lucide-react';
import { ALL_VOCAB } from './data/curriculum';
import { TranslatorView } from './components/TranslatorView';
import { SkillLessonsView } from './components/SkillLessonsView';
import { FlashcardsQuizView } from './components/FlashcardsQuizView';
import { ToneLabView } from './components/ToneLabView';
import { FoundationsView } from './components/FoundationsView';

type Tab = 'foundations' | 'skills' | 'translator' | 'practice' | 'tones';

const STORAGE_KEY = 'master_zh_km_mastered_v1';

export function App() {
  const [activeTab, setActiveTab] = useState<Tab>('skills');
  const [masteredIds, setMasteredIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return new Set(JSON.parse(raw));
    } catch {
      // ignore storage errors
    }
    return new Set();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...masteredIds]));
    } catch {
      // ignore storage errors
    }
  }, [masteredIds]);

  function toggleMastered(id: string) {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function markMastered(id: string) {
    setMasteredIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  }

  const totalCount = ALL_VOCAB.length;
  const masteredCount = masteredIds.size;
  const progressPct = Math.round((masteredCount / totalCount) * 100);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-logo">中⇄ខ្មែរ</div>
            <div>
              <h1 className="brand-title">Master Chinese → Khmer</h1>
              <p className="brand-subtitle">រៀនភាសាចិន និងបកប្រែជាភាសាខ្មែរ</p>
            </div>
          </div>

          <div className="mastery-pill" title="វឌ្ឍនភាពនៃការសិក្សារបស់អ្នក">
            <Award size={18} className="award-icon" />
            <div>
              <div className="mastery-count">
                {masteredCount} / {totalCount} ពាក្យ ({progressPct}%)
              </div>
              <div className="mastery-mini-bar">
                <div className="mastery-mini-fill" style={{ width: `${progressPct}%` }} />
              </div>
            </div>
          </div>
        </div>

        <nav className="nav-tabs" aria-label="Primary Navigation">
          <button
            type="button"
            className={`nav-tab ${activeTab === 'skills' ? 'active' : ''}`}
            onClick={() => setActiveTab('skills')}
          >
            <BookOpen size={17} /> មេរៀន (Skills)
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === 'foundations' ? 'active' : ''}`}
            onClick={() => setActiveTab('foundations')}
          >
            <Sparkles size={17} /> មូលដ្ឋានគ្រឹះ (Pinyin &amp; 笔画)
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === 'translator' ? 'active' : ''}`}
            onClick={() => setActiveTab('translator')}
          >
            <Languages size={17} /> បកប្រែ (Translate)
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === 'practice' ? 'active' : ''}`}
            onClick={() => setActiveTab('practice')}
          >
            <Layers size={17} /> ហាត់រៀន (Practice)
          </button>
          <button
            type="button"
            className={`nav-tab ${activeTab === 'tones' ? 'active' : ''}`}
            onClick={() => setActiveTab('tones')}
          >
            <AudioWaveform size={17} /> សំឡេង ៤ (Tones)
          </button>
        </nav>
      </header>

      <main className="app-main">
        {activeTab === 'foundations' && <FoundationsView />}
        {activeTab === 'skills' && (
          <SkillLessonsView
            masteredIds={masteredIds}
            onToggleMastered={toggleMastered}
          />
        )}
        {activeTab === 'translator' && <TranslatorView />}
        {activeTab === 'practice' && (
          <FlashcardsQuizView
            masteredIds={masteredIds}
            onMarkMastered={markMastered}
          />
        )}
        {activeTab === 'tones' && <ToneLabView />}
      </main>
    </div>
  );
}

export default App;
