export function speakChinese(text: string, rate = 0.9): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'zh-CN';
  utterance.rate = rate;

  const voices = window.speechSynthesis.getVoices();
  const zhVoice =
    voices.find((v) => v.lang.toLowerCase().startsWith('zh-cn')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
  if (zhVoice) {
    utterance.voice = zhVoice;
  }

  window.speechSynthesis.speak(utterance);
  return true;
}

export const TONE_COLORS: Record<number, { bg: string; text: string; label: string }> = {
  1: { bg: '#fee2e2', text: '#b91c1c', label: 'សំឡេង ១' },
  2: { bg: '#fef3c7', text: '#b45309', label: 'សំឡេង ២' },
  3: { bg: '#dcfce7', text: '#15803d', label: 'សំឡេង ៣' },
  4: { bg: '#dbeafe', text: '#1d4ed8', label: 'សំឡេង ៤' },
  0: { bg: '#f1f5f9', text: '#475569', label: 'ស្រាល' },
};
