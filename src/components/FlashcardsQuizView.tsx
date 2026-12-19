import { useState, useMemo } from 'react';
import { RotateCw, Volume2, CheckCircle2, Trophy, RefreshCw, Layers, Brain } from 'lucide-react';
import { ALL_VOCAB, SKILL_MODULES } from '../data/curriculum';
import { VocabItem } from '../types';
import { speakChinese } from '../utils/speech';

interface FlashcardsQuizViewProps {
  masteredIds: Set<string>;
  onMarkMastered: (id: string) => void;
}

type Mode = 'flashcards' | 'quiz';

export function FlashcardsQuizView({ masteredIds, onMarkMastered }: FlashcardsQuizViewProps) {
  const [mode, setMode] = useState<Mode>('flashcards');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [quizSeed, setQuizSeed] = useState(1);

  const deck = useMemo(() => {
    if (selectedCategory === 'all') return ALL_VOCAB;
    return ALL_VOCAB.filter((v) => v.category === selectedCategory);
  }, [selectedCategory]);

  const safeCardIndex = cardIndex % Math.max(deck.length, 1);
  const currentCard: VocabItem | undefined = deck[safeCardIndex];

  const quizQuestions = useMemo(() => {
    const shuffled = [...deck].sort((a, b) => {
      const ha = (a.hanzi.charCodeAt(0) * quizSeed) % 97;
      const hb = (b.hanzi.charCodeAt(0) * quizSeed) % 97;
      return ha - hb;
    });
    return shuffled.slice(0, Math.min(8, shuffled.length)).map((item) => {
      const distractors = ALL_VOCAB.filter((v) => v.id !== item.id)
        .sort((a, b) => ((a.id.charCodeAt(0) * quizSeed) % 31) - ((b.id.charCodeAt(0) * quizSeed) % 31))
        .slice(0, 3);
      const options = [item, ...distractors].sort((a, b) =>
        a.khmerMeaning.localeCompare(b.khmerMeaning)
      );
      return { item, options };
    });
  }, [deck, quizSeed]);

  const currentQuestion = quizQuestions[quizIndex];
  const quizFinished = quizIndex >= quizQuestions.length;

  function handleNextCard(markDone: boolean) {
    if (markDone && currentCard) {
      onMarkMastered(currentCard.id);
    }
    setFlipped(false);
    setCardIndex((i) => (i + 1) % deck.length);
  }

  function handleSelectQuizOption(optionId: string) {
    if (selectedAnswer || !currentQuestion) return;
    setSelectedAnswer(optionId);
    if (optionId === currentQuestion.item.id) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
      onMarkMastered(currentQuestion.item.id);
    } else {
      setStreak(0);
    }
  }

  function handleNextQuestion() {
    setSelectedAnswer(null);
    setQuizIndex((i) => i + 1);
  }

  function handleRestartQuiz() {
    setQuizIndex(0);
    setSelectedAnswer(null);
    setScore(0);
    setStreak(0);
    setQuizSeed((s) => s + 1);
  }

  return (
    <div className="practice-section">
      <div className="practice-toolbar card">
        <div className="mode-switch">
          <button
            type="button"
            className={`mode-btn ${mode === 'flashcards' ? 'active' : ''}`}
            onClick={() => setMode('flashcards')}
          >
            <Layers size={16} /> កាតពាក្យ (Flashcards)
          </button>
          <button
            type="button"
            className={`mode-btn ${mode === 'quiz' ? 'active' : ''}`}
            onClick={() => {
              setMode('quiz');
              handleRestartQuiz();
            }}
          >
            <Brain size={16} /> តេស្តសមត្ថភាព (Quiz)
          </button>
        </div>

        <select
          className="category-select"
          value={selectedCategory}
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            setCardIndex(0);
            setFlipped(false);
            setQuizIndex(0);
            setSelectedAnswer(null);
          }}
        >
          <option value="all">មេរៀនទាំងអស់ ({ALL_VOCAB.length} ពាក្យ)</option>
          {SKILL_MODULES.map((m) => (
            <option key={m.id} value={m.id}>
              {m.icon} {m.titleKh} ({m.items.length})
            </option>
          ))}
        </select>
      </div>

      {mode === 'flashcards' && currentCard && (
        <div className="flashcard-stage">
          <div className="deck-counter">
            កាតទី {safeCardIndex + 1} / {deck.length} ·{' '}
            {masteredIds.has(currentCard.id) ? '✅ ចេះច្បាស់' : '📖 កំពុងរៀន'}
          </div>

          <div
            className={`flashcard ${flipped ? 'is-flipped' : ''}`}
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setFlipped((f) => !f);
            }}
          >
            {!flipped ? (
              <div className="flashcard-face">
                <span className="face-hint">ចុចលើកាតដើម្បីមើលអត្ថន័យខ្មែរ</span>
                <div className="hanzi-2xl">{currentCard.hanzi}</div>
                <div className="pinyin-lg">{currentCard.pinyin}</div>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={(e) => {
                    e.stopPropagation();
                    speakChinese(currentCard.hanzi, 0.85);
                  }}
                >
                  <Volume2 size={16} /> ស្តាប់សំឡេង
                </button>
              </div>
            ) : (
              <div className="flashcard-face flashcard-back">
                <span className="face-hint">អត្ថន័យ និងសំឡេងអានខ្មែរ</span>
                <div className="khmer-meaning-2xl">{currentCard.khmerMeaning}</div>
                <div className="khmer-phonetic-box">
                  សំឡេងអាន៖ {currentCard.khmerPhonetic}
                </div>
                <div className="english-gloss">
                  {currentCard.hanzi} ({currentCard.pinyin}) · {currentCard.english}
                </div>
              </div>
            )}
          </div>

          <div className="flashcard-controls">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setFlipped((f) => !f)}
            >
              <RotateCw size={16} /> ត្រឡប់កាត
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => handleNextCard(false)}
            >
              រំលង / រៀនបន្ត
            </button>
            <button
              type="button"
              className="btn btn-success"
              onClick={() => handleNextCard(true)}
            >
              <CheckCircle2 size={16} /> ចាំច្បាស់ហើយ
            </button>
          </div>
        </div>
      )}

      {mode === 'quiz' && (
        <div className="quiz-stage">
          {quizFinished ? (
            <div className="card quiz-result">
              <Trophy size={48} className="trophy-icon" />
              <h2>អបអរសាទរ! អ្នកបានបញ្ចប់តេស្ត</h2>
              <p className="quiz-score-big">
                ពិន្ទុ៖ {score} / {quizQuestions.length}
              </p>
              <button type="button" className="btn btn-primary" onClick={handleRestartQuiz}>
                <RefreshCw size={16} /> ធ្វើតេស្តម្តងទៀត
              </button>
            </div>
          ) : (
            currentQuestion && (
              <div className="card quiz-card">
                <div className="quiz-top">
                  <span>
                    សំណួរទី {quizIndex + 1} / {quizQuestions.length}
                  </span>
                  <span className="streak-pill">🔥 ត្រូវជាប់គ្នា៖ {streak}</span>
                </div>

                <div className="quiz-prompt">
                  <div className="hanzi-2xl">{currentQuestion.item.hanzi}</div>
                  <div className="pinyin-lg">{currentQuestion.item.pinyin}</div>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => speakChinese(currentQuestion.item.hanzi, 0.85)}
                  >
                    <Volume2 size={16} /> ស្តាប់សំឡេង
                  </button>
                </div>

                <div className="quiz-options">
                  {currentQuestion.options.map((opt) => {
                    const isSelected = selectedAnswer === opt.id;
                    const isCorrect = opt.id === currentQuestion.item.id;
                    let cls = 'quiz-option';
                    if (selectedAnswer) {
                      if (isCorrect) cls += ' correct';
                      else if (isSelected) cls += ' wrong';
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        className={cls}
                        onClick={() => handleSelectQuizOption(opt.id)}
                        disabled={!!selectedAnswer}
                      >
                        <div className="opt-km">{opt.khmerMeaning}</div>
                        <div className="opt-ph">({opt.khmerPhonetic})</div>
                      </button>
                    );
                  })}
                </div>

                {selectedAnswer && (
                  <div className="quiz-next-row">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={handleNextQuestion}
                    >
                      សំណួរបន្ទាប់ →
                    </button>
                  </div>
                )}
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
}
