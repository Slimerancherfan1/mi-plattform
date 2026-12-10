export function speakGerman(text: string): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const clean = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!clean) return false;
    const utter = new SpeechSynthesisUtterance(clean);
    const voices = window.speechSynthesis.getVoices();
    const chOrDe =
      voices.find((v) => v.lang.toLowerCase().startsWith('de-ch')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('de'));
    if (chOrDe) utter.voice = chOrDe;
    utter.lang = chOrDe?.lang || 'de-CH';
    utter.rate = 0.96;
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}
