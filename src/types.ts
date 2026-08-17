export type AppMode = "instructions" | "test" | "practice" | "results";
export type AppTheme = "light" | "warm" | "slate" | "midnight" | "sunset" | "emerald";
export type AppLayout = "split" | "stacked";

export interface MindMapNode {
  id: string;
  title: string;
  position: "top" | "left" | "bottom" | "right";
  isOwnIdea?: boolean;
  subPoints?: string[];
  explanationVi?: string;
}

export interface Part3FollowUpQuestion {
  id: string;
  questionNumber: number;
  question: string;
  guideTips?: string;
  sampleAnswerB1?: string;
  sampleAnswerB2?: string;
  vocabulary?: string[];
}

export interface VocabularyItem {
  phrase: string;
  meaningVi: string;
  type?: string; // e.g. "Topic Collocation", "Discourse Marker", "Academic Phrase", "Idiomatic Phrase"
  exampleUsage?: string;
}

export interface LevelLanguageInput {
  targetBand: "B1" | "B2";
  levelName: string; // e.g. "Band B1 (Intermediate 4.0 - 5.5)" or "Band B2 (Upper-Intermediate 6.0 - 8.0)"
  levelGoal: string; // Summary of expectations
  vocabulary: VocabularyItem[];
  transitionPhrases: string[];
  sentenceFrames: {
    stage: string; // e.g. "1. Topic Introduction", "2. Developing Idea 1 (Save time)", "3. Developing Idea 2 (Settings)", "4. Developing Idea 3 (Food choices)", "5. Candidate's Own Idea", "6. Answering Follow-up Questions"
    templates: string[];
  }[];
  responseFormula: string[];
  pronunciationGuide: {
    phonetics: string;
    intonation: string;
    stressAndLinking: string;
    vietnameseAdvice?: string;
  };
}

export interface Part3TopicQuestion {
  id: string;
  partTitle: string; // e.g. "PART 3: TOPIC DEVELOPMENT (5')"
  topic: string; // e.g. "There are reasons why people prefer eating out to eating at home."
  centralIdea: string; // e.g. "EATING OUT"
  mindMapNodes: MindMapNode[]; // Top, Left, Bottom, Right [Your own ideas]
  followUpQuestions: Part3FollowUpQuestion[]; // 3 follow-up questions
  keywords: string[];
  tips: string[];
  pronunciationGuide: {
    english: {
      phonetic: string;
      intonation: string;
      stressAndLinking: string;
    };
    vietnamese: {
      huongDanPhatAm: string;
      nguDieuVaNhanGiong: string;
      meoTraLoi: string;
    };
  };
  languageInputB1: LevelLanguageInput; // Level-specific language toolkit for Band B1
  languageInputB2: LevelLanguageInput; // Level-specific language toolkit for Band B2
  modelAnswerB1: string; // Target Band B1 (4.0 - 5.5) Complete 4-minute model answer (Topic + 3 Follow-ups)
  modelAnswerB2: string; // Target Band B2 (6.0 - 8.0) Complete 4-minute model answer (Topic + 3 Follow-ups)
  modelAnswer: string; // Fallback / Default (Band B2)
  modelAnswerTopicDevB1?: string;
  modelAnswerTopicDevB2?: string;
  modelAnswerPhonetics?: string;
}

export interface QuestionSet {
  id: string;
  title: string;
  level: string;
  description: string;
  iconName: string;
  question: Part3TopicQuestion;
}

export interface RecordingChunk {
  questionId?: string;
  blob: Blob;
  url: string;
  durationMs: number;
  timestamp: number;
  transcript?: string;
}

export interface TestResult {
  setId: string;
  setTitle: string;
  mode: "test" | "practice";
  prepDurationSeconds: number;
  responseDurationSeconds: number;
  totalDurationSeconds: number;
  recordedAt: string;
  notesTaken: string; // User notes taken during 1-min prep time
  combinedAudioBlob?: Blob;
  combinedAudioUrl?: string;
  userTranscripts: Record<string, string>;
  audioChunks: RecordingChunk[];
}


