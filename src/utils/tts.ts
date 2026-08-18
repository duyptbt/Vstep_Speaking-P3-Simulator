/**
 * Comprehensive Text-to-Speech Engine with Voice Selector, Regional Accents & Speed Control
 */

let selectedVoice: SpeechSynthesisVoice | null = null;
let currentUtterance: SpeechSynthesisUtterance | null = null;

const SPEED_STORAGE_KEY = "vstep_tts_speed";
const VOICE_STORAGE_KEY = "vstep_selected_voice_uri";

export interface VoiceOption {
  voice: SpeechSynthesisVoice;
  name: string;
  lang: string;
  regionLabel: string;
  flag: string;
  gender: "female" | "male" | "neutral";
  isRecommended?: boolean;
}

export const TTS_SPEED_OPTIONS = [
  { label: "0.75x (Slow)", value: 0.75 },
  { label: "0.85x", value: 0.85 },
  { label: "0.95x (Natural)", value: 0.95 },
  { label: "1.0x (Standard)", value: 1.0 },
  { label: "1.15x (Brisk)", value: 1.15 },
  { label: "1.25x (Fast)", value: 1.25 }
];

export function getTTSPlaybackRate(): number {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem(SPEED_STORAGE_KEY);
    if (saved) {
      const parsed = parseFloat(saved);
      if (!isNaN(parsed) && parsed >= 0.5 && parsed <= 2.0) {
        return parsed;
      }
    }
  }
  return 0.95; // Default natural cadence
}

export function setTTSPlaybackRate(rate: number): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(SPEED_STORAGE_KEY, rate.toString());
    window.dispatchEvent(new CustomEvent("vstep_tts_speed_changed", { detail: { rate } }));
  }
}

/**
 * Determine gender guess based on voice name conventions
 */
function inferVoiceGender(name: string): "female" | "male" | "neutral" {
  const lower = name.toLowerCase();
  if (
    lower.includes("female") ||
    lower.includes("hazel") ||
    lower.includes("sonia") ||
    lower.includes("serena") ||
    lower.includes("samantha") ||
    lower.includes("victoria") ||
    lower.includes("zira") ||
    lower.includes("karen") ||
    lower.includes("moira") ||
    lower.includes("fiona") ||
    lower.includes("tessa") ||
    lower.includes("kate") ||
    lower.includes("jenny") ||
    lower.includes("aria") ||
    lower.includes("anna") ||
    lower.includes("ava")
  ) {
    return "female";
  }
  if (
    lower.includes("male") ||
    lower.includes("george") ||
    lower.includes("daniel") ||
    lower.includes("oliver") ||
    lower.includes("alex") ||
    lower.includes("fred") ||
    lower.includes("david") ||
    lower.includes("guy") ||
    lower.includes("tom") ||
    lower.includes("ryan") ||
    lower.includes("brian") ||
    lower.includes("arthur")
  ) {
    return "male";
  }
  return "neutral";
}

/**
 * Format region label and flag from language code
 */
function getRegionInfo(lang: string, name: string): { regionLabel: string; flag: string } {
  const l = lang.toLowerCase();
  const n = name.toLowerCase();

  if (l.includes("en-gb") || l.includes("en_gb") || n.includes("uk") || n.includes("british")) {
    return { regionLabel: "British English (UK)", flag: "🇬🇧" };
  }
  if (l.includes("en-us") || l.includes("en_us") || n.includes("us") || n.includes("american")) {
    return { regionLabel: "American English (US)", flag: "🇺🇸" };
  }
  if (l.includes("en-au") || l.includes("en_au") || n.includes("australia")) {
    return { regionLabel: "Australian English", flag: "🇦🇺" };
  }
  if (l.includes("en-ca") || l.includes("en_ca") || n.includes("canada")) {
    return { regionLabel: "Canadian English", flag: "🇨🇦" };
  }
  if (l.includes("en-ie") || l.includes("en_ie") || n.includes("ireland") || n.includes("irish")) {
    return { regionLabel: "Irish English", flag: "🇮🇪" };
  }
  if (l.includes("en-in") || l.includes("en_in") || n.includes("india")) {
    return { regionLabel: "Indian English", flag: "🇮🇳" };
  }
  if (l.includes("en-nz") || l.includes("en_nz") || n.includes("new zealand")) {
    return { regionLabel: "New Zealand English", flag: "🇳🇿" };
  }
  if (l.includes("en-za") || l.includes("en_za") || n.includes("south africa")) {
    return { regionLabel: "South African English", flag: "🇿🇦" };
  }
  return { regionLabel: "English", flag: "🌐" };
}

/**
 * Initialize Speech Synthesis voices and select preferred voice from storage or British Female default
 */
export function initializeTTSVoices(onVoicesLoaded?: (voices: SpeechSynthesisVoice[]) => void) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return;
  }

  const loadVoices = () => {
    const rawVoices = window.speechSynthesis.getVoices();
    if (!rawVoices || rawVoices.length === 0) return;

    // Filter to English voices primarily
    const englishVoices = rawVoices.filter((v) => v.lang.toLowerCase().startsWith("en"));
    const voicesPool = englishVoices.length > 0 ? englishVoices : rawVoices;

    // Check if user previously picked a voice URI
    const savedVoiceURI = localStorage.getItem(VOICE_STORAGE_KEY);
    if (savedVoiceURI) {
      const match = rawVoices.find((v) => v.voiceURI === savedVoiceURI || v.name === savedVoiceURI);
      if (match) {
        selectedVoice = match;
        if (onVoicesLoaded) onVoicesLoaded(rawVoices);
        window.dispatchEvent(new CustomEvent("vstep_tts_voice_changed", { detail: { voice: match } }));
        return;
      }
    }

    // Default search for Female British Voice (en-GB)
    const britishFemale = voicesPool.find(
      (v) =>
        (v.lang.toLowerCase().includes("gb") || v.name.toLowerCase().includes("uk")) &&
        inferVoiceGender(v.name) === "female"
    );

    if (britishFemale) {
      selectedVoice = britishFemale;
    } else {
      // Fallback 1: Any British voice (en-GB)
      const anyBritish = voicesPool.find((v) => v.lang.toLowerCase().includes("gb") || v.name.toLowerCase().includes("uk"));
      if (anyBritish) {
        selectedVoice = anyBritish;
      } else {
        // Fallback 2: Any English Female voice
        const anyEnglishFemale = voicesPool.find((v) => inferVoiceGender(v.name) === "female");
        selectedVoice = anyEnglishFemale || voicesPool[0];
      }
    }

    if (onVoicesLoaded) {
      onVoicesLoaded(rawVoices);
    }
    window.dispatchEvent(new CustomEvent("vstep_tts_voice_changed", { detail: { voice: selectedVoice } }));
  };

  loadVoices();

  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
}

/**
 * Returns formatted and categorized voice list for the selector UI
 */
export function getAvailableVoiceOptions(): VoiceOption[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return [];
  }

  const rawVoices = window.speechSynthesis.getVoices();
  if (!rawVoices || rawVoices.length === 0) return [];

  // Filter for English voices
  const englishVoices = rawVoices.filter((v) => v.lang.toLowerCase().startsWith("en"));
  const pool = englishVoices.length > 0 ? englishVoices : rawVoices;

  // Deduplicate and decorate
  const seenNames = new Set<string>();
  const options: VoiceOption[] = [];

  for (const voice of pool) {
    if (seenNames.has(voice.name)) continue;
    seenNames.add(voice.name);

    const { regionLabel, flag } = getRegionInfo(voice.lang, voice.name);
    const gender = inferVoiceGender(voice.name);
    const isUK = regionLabel.includes("British");
    const isRecommended = isUK && gender === "female";

    options.push({
      voice,
      name: voice.name.replace(/Google\s+|Microsoft\s+|Apple\s+/gi, "").trim(),
      lang: voice.lang,
      regionLabel,
      flag,
      gender,
      isRecommended
    });
  }

  // Sort options: Recommended British female first, then British, then US, then others
  return options.sort((a, b) => {
    if (a.isRecommended && !b.isRecommended) return -1;
    if (!a.isRecommended && b.isRecommended) return 1;
    if (a.regionLabel.includes("British") && !b.regionLabel.includes("British")) return -1;
    if (!a.regionLabel.includes("British") && b.regionLabel.includes("British")) return 1;
    return a.name.localeCompare(b.name);
  });
}

export function getSelectedTTSVoice(): SpeechSynthesisVoice | null {
  if (!selectedVoice && typeof window !== "undefined" && "speechSynthesis" in window) {
    initializeTTSVoices();
  }
  return selectedVoice;
}

export function setSelectedTTSVoice(voice: SpeechSynthesisVoice): void {
  selectedVoice = voice;
  if (typeof window !== "undefined") {
    localStorage.setItem(VOICE_STORAGE_KEY, voice.voiceURI || voice.name);
    window.dispatchEvent(new CustomEvent("vstep_tts_voice_changed", { detail: { voice } }));
  }
}

/**
 * Formats text for natural TTS output, ensuring proper pronunciation of acronyms like VSTEP -> [vi: step] ("Vee-step")
 */
export function formatTextForSpeech(text: string): string {
  if (!text) return "";
  return text
    // Pronounce VSTEP as [vi: step] ("Vee-step")
    .replace(/\bVSTEP\b/gi, "Vee-step")
    .replace(/\bB1\b/g, "B-one")
    .replace(/\bB2\b/g, "B-two")
    .replace(/\bPart 3:?\b/gi, "Part Three:")
    .replace(/\b\(5'\)\b/g, "5 minutes")
    .replace(/\b\(1'\)\b/g, "1 minute")
    .replace(/\b\(4'\)\b/g, "4 minutes");
}

export function speakText(
  text: string,
  options?: {
    rate?: number;
    pitch?: number;
    voice?: SpeechSynthesisVoice;
    onStart?: () => void;
    onEnd?: () => void;
    onError?: (err: any) => void;
  }
) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    console.warn("SpeechSynthesis API is not supported in this environment.");
    if (options?.onError) options.onError("SpeechSynthesis not supported.");
    return;
  }

  // Cancel any ongoing speech
  stopSpeaking();

  const formattedText = formatTextForSpeech(text);
  const utterance = new SpeechSynthesisUtterance(formattedText);
  currentUtterance = utterance;

  const targetVoice = options?.voice || getSelectedTTSVoice();
  if (targetVoice) {
    utterance.voice = targetVoice;
    utterance.lang = targetVoice.lang || "en-GB";
  } else {
    utterance.lang = "en-GB";
  }

  utterance.rate = options?.rate ?? getTTSPlaybackRate();
  utterance.pitch = options?.pitch ?? 1.0;

  utterance.onstart = () => {
    if (options?.onStart) options.onStart();
  };

  utterance.onend = () => {
    currentUtterance = null;
    if (options?.onEnd) options.onEnd();
  };

  utterance.onerror = (e) => {
    currentUtterance = null;
    if (options?.onError) options.onError(e);
  };

  window.speechSynthesis.speak(utterance);
}

/**
 * Preview / test a specific voice
 */
export function previewVoice(voice: SpeechSynthesisVoice, speed?: number) {
  const samplePhrase = `Welcome to Vee-step Speaking Part 3 Simulator. I am ${voice.name.replace(/Google\s+|Microsoft\s+/gi, "")}, ready to assist your topic development.`;
  speakText(samplePhrase, { voice, rate: speed });
}

export function stopSpeaking() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    currentUtterance = null;
  }
}

export function isSpeaking(): boolean {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    return window.speechSynthesis.speaking;
  }
  return false;
}
