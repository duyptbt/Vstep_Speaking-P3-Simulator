/**
 * Text-to-Speech Utility with Female British Voice as Primary Selection & Configurable Playback Speed
 */

let selectedVoice: SpeechSynthesisVoice | null = null;
let currentUtterance: SpeechSynthesisUtterance | null = null;

const SPEED_STORAGE_KEY = "vstep_tts_speed";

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

export function initializeTTSVoices(onVoicesLoaded?: (voices: SpeechSynthesisVoice[]) => void) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return;
  }

  const loadVoices = () => {
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return;

    // Search for Female British Voice (en-GB)
    // Common British Female voices: Google UK English Female, Microsoft Hazel, Sonia, Serena, Fiona
    const britishFemale = voices.find(
      (v) =>
        (v.lang.toLowerCase() === "en-gb" || v.lang.toLowerCase().startsWith("en_gb")) &&
        (v.name.toLowerCase().includes("female") ||
          v.name.toLowerCase().includes("google uk english female") ||
          v.name.toLowerCase().includes("hazel") ||
          v.name.toLowerCase().includes("sonia") ||
          v.name.toLowerCase().includes("serena") ||
          v.name.toLowerCase().includes("fiona") ||
          v.name.toLowerCase().includes("victoria"))
    );

    if (britishFemale) {
      selectedVoice = britishFemale;
    } else {
      // Fallback 1: Any British voice (en-GB)
      const anyBritish = voices.find((v) => v.lang.toLowerCase().includes("en-gb") || v.lang.toLowerCase().includes("en_gb"));
      if (anyBritish) {
        selectedVoice = anyBritish;
      } else {
        // Fallback 2: Any English Female voice
        const anyEnglishFemale = voices.find(
          (v) =>
            v.lang.toLowerCase().startsWith("en") &&
            (v.name.toLowerCase().includes("female") || v.name.toLowerCase().includes("samantha") || v.name.toLowerCase().includes("zira"))
        );
        selectedVoice = anyEnglishFemale || voices.find((v) => v.lang.toLowerCase().startsWith("en")) || voices[0];
      }
    }

    if (onVoicesLoaded) {
      onVoicesLoaded(voices);
    }
  };

  loadVoices();

  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }
}

export function getSelectedTTSVoice(): SpeechSynthesisVoice | null {
  if (!selectedVoice && typeof window !== "undefined" && "speechSynthesis" in window) {
    initializeTTSVoices();
  }
  return selectedVoice;
}

export function getAllTTSVoices(): SpeechSynthesisVoice[] {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    return window.speechSynthesis.getVoices();
  }
  return [];
}

export function setCustomTTSVoice(voice: SpeechSynthesisVoice) {
  selectedVoice = voice;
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

  const voice = getSelectedTTSVoice();
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang || "en-GB";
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

