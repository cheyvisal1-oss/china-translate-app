import { useState, useMemo } from 'react';
import { ArrowLeftRight, Volume2, Copy, Check, Sparkles, Search, Turtle } from 'lucide-react';
import { ALL_VOCAB } from '../data/curriculum';
import { speakChinese } from '../utils/speech';

type Direction = 'zh-km' | 'km-zh';

export function TranslatorView() {
  const [direction, setDirection] = useState<Direction>('zh-km');
  const [input, setInput] = useState('你好');
  const [apiResult, setApiResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const localMatches = useMemo(() => {
    const q = input.trim().toLowerCase();
    if (!q) return ALL_VOCAB.slice(0, 6);
    return ALL_VOCAB.filter(
      (item) =>
        item.hanzi.toLowerCase().includes(q) ||
        item.pinyin.toLowerCase().includes(q) ||
        item.khmerMeaning.toLowerCase().includes(q) ||
        item.khmerPhonetic.toLowerCase().includes(q) ||
        item.english.toLowerCase().includes(q)
    );
  }, [input]);

  const exactMatch = useMemo(() => {
    const q = input.trim().toLowerCase();
    if (!q) return null;
    return (
      ALL_VOCAB.find(
        (item) =>
          item.hanzi.toLowerCase() === q ||
          item.khmerMeaning.toLowerCase() === q ||
          item.pinyin.toLowerCase() === q
      ) || null
    );
  }, [input]);

  async function handleTranslateOnline() {
    const text = input.trim();
    if (!text) return;
    setLoading(true);
    setError(null);
    setApiResult(null);

    const langpair = direction === 'zh-km' ? 'zh-CN|km' : 'km|zh-CN';
    try {
      const res = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langpair}`
      );
      if (!res.ok) throw new Error('Network error');
      const data = await res.json();
      const translated = data?.responseData?.translatedText;
      if (translated) {
        setApiResult(translated);
      } else {
        setError('មិនអាចបកប្រែបានទេ សូមព្យាយាមម្តងទៀត។');
      }
    } catch {
      setError('មិនមានអ៊ីនធឺណិត ឬសេវាបកប្រែអនឡាញកំពុងរវល់ — សូមមើលលទ្ធផលក្នុងវចនានុក្រមខាងក្រោម។');
    } finally {
      setLoading(false);
    }
  }

  function handleSwap() {
    setDirection((d) => (d === 'zh-km' ? 'km-zh' : 'zh-km'));
    setApiResult(null);
    setError(null);
    if (exactMatch) {
      setInput(direction === 'zh-km' ? exactMatch.khmerMeaning : exactMatch.hanzi);
    }
  }

  function handleCopy(text: string) {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  const quickChips =
    direction === 'zh-km'
      ? ['你好', '谢谢', '多少钱？', '很好吃', '不要辣', '买单']
      : ['សួស្តី', 'អរគុណ', 'តម្លៃប៉ុន្មាន?', 'ឆ្ងាញ់ណាស់', 'គិតលុយ'];

  return (
    <div className="translator-section">
      <div className="card translator-card">
        <div className="translator-header">
          <div className="lang-pill">
            {direction === 'zh-km' ? '🇨🇳 中文 (ចិន)' : '🇰🇭 ភាសាខ្មែរ'}
          </div>
          <button
            type="button"
            className="icon-btn swap-btn"
            onClick={handleSwap}
            title="ប្តូរទិសដៅបកប្រែ"
          >
            <ArrowLeftRight size={18} />
          </button>
          <div className="lang-pill">
            {direction === 'zh-km' ? '🇰🇭 ភាសាខ្មែរ' : '🇨🇳 中文 (ចិន)'}
          </div>
        </div>

        <div className="translator-body">
          <textarea
            className="translator-input"
            rows={3}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              setApiResult(null);
              setError(null);
            }}
            placeholder={
              direction === 'zh-km'
                ? 'វាយអក្សរចិន Pinyin ឬពាក្យអង់គ្លេស (ឧ. 你好, xiexie)...'
                : 'វាយភាសាខ្មែរ (ឧ. សួស្តី, អរគុណ)...'
            }
          />

          <div className="quick-chips">
            {quickChips.map((chip) => (
              <button
                key={chip}
                type="button"
                className="chip-btn"
                onClick={() => {
                  setInput(chip);
                  setApiResult(null);
                  setError(null);
                }}
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="translator-actions">
            {direction === 'zh-km' && input.trim() && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => speakChinese(input.trim(), 0.9)}
              >
                <Volume2 size={16} /> ស្តាប់សំឡេង
              </button>
            )}
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleTranslateOnline}
              disabled={loading || !input.trim()}
            >
              <Sparkles size={16} />
              {loading ? 'កំពុងបកប្រែ...' : 'បកប្រែប្រយោគ (Translate)'}
            </button>
          </div>
        </div>

        {(exactMatch || apiResult || error) && (
          <div className="translation-output">
            {exactMatch && (
              <div className="exact-match-box">
                <div className="match-badge">វចនានុក្រម Master Skill</div>
                <div className="match-main">
                  <div>
                    <div className="hanzi-lg">{exactMatch.hanzi}</div>
                    <div className="pinyin-md">{exactMatch.pinyin}</div>
                  </div>
                  <div className="match-khmer">
                    <div className="khmer-meaning-lg">{exactMatch.khmerMeaning}</div>
                    <div className="khmer-phonetic-tag">
                      សំឡេងអាន៖ {exactMatch.khmerPhonetic}
                    </div>
                  </div>
                </div>
                <div className="match-footer">
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => speakChinese(exactMatch.hanzi, 0.9)}
                  >
                    <Volume2 size={15} /> អានធម្មតា
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => speakChinese(exactMatch.hanzi, 0.6)}
                  >
                    <Turtle size={15} /> អានយឺតៗ
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() =>
                      handleCopy(
                        direction === 'zh-km' ? exactMatch.khmerMeaning : exactMatch.hanzi
                      )
                    }
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? 'បានចម្លង' : 'ចម្លង'}
                  </button>
                </div>
              </div>
            )}

            {apiResult && (
              <div className="api-result-box">
                <div className="api-label">លទ្ធផលបកប្រែ (Live Translation)</div>
                <div className="api-text">{apiResult}</div>
                <div className="match-footer">
                  {direction === 'km-zh' && (
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => speakChinese(apiResult, 0.9)}
                    >
                      <Volume2 size={15} /> ស្តាប់សំឡេងចិន
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => handleCopy(apiResult)}
                  >
                    {copied ? <Check size={15} /> : <Copy size={15} />}
                    {copied ? 'បានចម្លង' : 'ចម្លង'}
                  </button>
                </div>
              </div>
            )}

            {error && <div className="error-banner">{error}</div>}
          </div>
        )}
      </div>

      <div className="dictionary-matches">
        <div className="section-title-row">
          <h3>
            <Search size={18} /> ពាក្យ និងឃ្លាពាក់ព័ន្ធ ({localMatches.length})
          </h3>
        </div>
        <div className="vocab-grid">
          {localMatches.map((item) => (
            <div key={item.id} className="card vocab-mini-card">
              <div className="vocab-mini-top">
                <div>
                  <span className="hanzi-md">{item.hanzi}</span>
                  <span className="pinyin-sm">{item.pinyin}</span>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => speakChinese(item.hanzi, 0.9)}
                  title="ស្តាប់សំឡេង"
                >
                  <Volume2 size={16} />
                </button>
              </div>
              <div className="khmer-meaning-md">{item.khmerMeaning}</div>
              <div className="khmer-phonetic-sm">សំឡេង៖ {item.khmerPhonetic}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
