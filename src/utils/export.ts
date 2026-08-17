import { QuestionSet } from "../types";

/**
 * Exports a text document containing Part 3 Topic Development details, mind map nodes,
 * 3 follow-up questions, candidate's notes taken during prep time, recorded speech transcripts,
 * keywords, tips, phonetics, and model answers (Band B1 & B2).
 */
export function generateQuestionsTextReport(
  questionSet: QuestionSet,
  userTranscripts: Record<string, string> = {},
  notesTaken: string = "",
  sessionTitle: string = "VSTEP SPEAKING PART 3 SESSION REPORT"
): string {
  const { question } = questionSet;

  let report = `=========================================================================\n`;
  report += `                  ${sessionTitle.toUpperCase()}\n`;
  report += `=========================================================================\n`;
  report += `Question Set: ${questionSet.title}\n`;
  report += `Target Level: ${questionSet.level}\n`;
  report += `Generated Date: ${new Date().toLocaleString("vi-VN")}\n`;
  report += `=========================================================================\n\n`;

  report += `PART 3: TOPIC DEVELOPMENT (5 MINUTES TOTAL)\n`;
  report += `Topic Statement: "${question.topic}"\n`;
  report += `Central Idea Theme: [ ${question.centralIdea} ]\n\n`;

  report += `-------------------------------------------------------------------------\n`;
  report += `MIND MAP SUGGESTIONS & IDEAS:\n`;
  report += `-------------------------------------------------------------------------\n`;
  question.mindMapNodes.forEach((node, idx) => {
    report += `Idea ${idx + 1} (${node.position.toUpperCase()}): ${node.title}\n`;
    if (node.subPoints && node.subPoints.length > 0) {
      node.subPoints.forEach((sp) => {
        report += `  • ${sp}\n`;
      });
    }
    if (node.explanationVi) {
      report += `  [Giải thích]: ${node.explanationVi}\n`;
    }
    report += `\n`;
  });

  report += `-------------------------------------------------------------------------\n`;
  report += `PART 3 FOLLOW-UP QUESTIONS (3 QUESTIONS):\n`;
  report += `-------------------------------------------------------------------------\n`;
  question.followUpQuestions.forEach((fu) => {
    report += `Question ${fu.questionNumber}: ${fu.question}\n`;
    if (fu.guideTips) {
      report += `  • Strategy Tip: ${fu.guideTips}\n`;
    }
    report += `\n`;
  });

  report += `=========================================================================\n`;
  report += `[CANDIDATE SCRATCHPAD NOTES (WRITTEN DURING 1-MIN PREP TIME)]:\n`;
  report += `=========================================================================\n`;
  report += `${notesTaken || "(No notes taken during prep time)"}\n\n`;

  report += `=========================================================================\n`;
  report += `[YOUR RECORDED RESPONSE TRANSCRIPT (4-MIN RESPONSE TIME)]:\n`;
  report += `=========================================================================\n`;
  const userAns = userTranscripts[question.id] || userTranscripts["part3-main"] || "No speech transcript recorded.";
  report += `"${userAns}"\n\n`;

  report += `-------------------------------------------------------------------------\n`;
  report += `[BAND B1 LANGUAGE INPUT KIT (INTERMEDIATE 4.0 - 5.5)]:\n`;
  report += `-------------------------------------------------------------------------\n`;
  report += `Goal: ${question.languageInputB1?.levelGoal || "Direct, clear and structured delivery"}\n\n`;
  report += `Vocabulary & Phrases:\n`;
  (question.languageInputB1?.vocabulary || []).forEach((v) => {
    report += `  • ${v.phrase} (${v.meaningVi}) [${v.type || "Vocab"}]\n`;
  });
  report += `\nConnectors & Transition Phrases:\n`;
  (question.languageInputB1?.transitionPhrases || []).forEach((t) => {
    report += `  • ${t}\n`;
  });
  report += `\nResponse Steps:\n`;
  (question.languageInputB1?.responseFormula || []).forEach((rf) => {
    report += `  • ${rf}\n`;
  });
  report += `\n`;

  report += `-------------------------------------------------------------------------\n`;
  report += `[BAND B2 LANGUAGE INPUT KIT (UPPER-INTERMEDIATE 6.0 - 8.0)]:\n`;
  report += `-------------------------------------------------------------------------\n`;
  report += `Goal: ${question.languageInputB2?.levelGoal || "Advanced collocations, complex sentence structures and nuanced justification"}\n\n`;
  report += `Advanced Collocations & Idioms:\n`;
  (question.languageInputB2?.vocabulary || []).forEach((v) => {
    report += `  • ${v.phrase} (${v.meaningVi}) [${v.type || "Collocation"}]\n`;
  });
  report += `\nDiscourse Markers & Complex Connectors:\n`;
  (question.languageInputB2?.transitionPhrases || []).forEach((t) => {
    report += `  • ${t}\n`;
  });
  report += `\nStrategic Steps:\n`;
  (question.languageInputB2?.responseFormula || []).forEach((rf) => {
    report += `  • ${rf}\n`;
  });
  report += `\n`;

  report += `-------------------------------------------------------------------------\n`;
  report += `[PRONUNCIATION & INTONATION GUIDE]:\n`;
  report += `-------------------------------------------------------------------------\n`;
  report += `  • Phonetic: ${question.pronunciationGuide.english.phonetic}\n`;
  report += `  • Intonation: ${question.pronunciationGuide.english.intonation}\n`;
  report += `  • Stress & Linking: ${question.pronunciationGuide.english.stressAndLinking}\n`;
  report += `  • Vietnamese Guide: ${question.pronunciationGuide.vietnamese.huongDanPhatAm}\n\n`;

  report += `-------------------------------------------------------------------------\n`;
  report += `[MODEL B1 TOPIC DEVELOPMENT ANSWER (TARGET BAND 4.0 - 5.5)]:\n`;
  report += `-------------------------------------------------------------------------\n`;
  report += `"${question.modelAnswerB1 || question.modelAnswer}"\n\n`;

  report += `-------------------------------------------------------------------------\n`;
  report += `[MODEL B2 TOPIC DEVELOPMENT ANSWER (TARGET BAND 6.0 - 8.0)]:\n`;
  report += `-------------------------------------------------------------------------\n`;
  report += `"${question.modelAnswerB2 || question.modelAnswer}"\n\n`;

  return report;
}

/**
 * Triggers a file download in the browser.
 */
export function triggerFileDownload(contentUrlOrBlob: string | Blob, filename: string) {
  const a = document.createElement("a");
  if (typeof contentUrlOrBlob === "string") {
    a.href = contentUrlOrBlob;
  } else {
    a.href = URL.createObjectURL(contentUrlOrBlob);
  }
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

/**
 * Downloads both the questions & notes text file and the recorded audio file.
 */
export function downloadQuestionsAndAudioPackage(
  questionSet: QuestionSet,
  userTranscripts: Record<string, string> = {},
  notesTaken: string = "",
  combinedAudioUrl?: string | null
) {
  // 1. Download Questions, Notes & Transcripts Text Document
  const reportText = generateQuestionsTextReport(
    questionSet,
    userTranscripts,
    notesTaken,
    "VSTEP Speaking Part 3 - Topic Development, Notes & Transcripts Report"
  );
  const textBlob = new Blob([reportText], { type: "text/plain;charset=utf-8" });
  const sanitizedTitle = questionSet.title.replace(/[^a-zA-Z0-9]/g, "_");
  triggerFileDownload(textBlob, `${sanitizedTitle}_Part3_Notes_and_Report.txt`);

  // 2. Download Combined Audio File if available
  if (combinedAudioUrl) {
    setTimeout(() => {
      triggerFileDownload(combinedAudioUrl, `${sanitizedTitle}_Part3_Recorded_Answer.wav`);
    }, 500);
  }
}

/**
 * Downloads the complete Question Bank for all Part 3 sets.
 */
export function downloadFullQuestionBank(questionSets: QuestionSet[]) {
  let report = `=========================================================================\n`;
  report += `         VSTEP SPEAKING PART 3 - COMPLETE TOPIC BANK REPORT\n`;
  report += `=========================================================================\n\n`;

  questionSets.forEach((set) => {
    report += generateQuestionsTextReport(set, {}, "", `TOPIC SET: ${set.title}`);
    report += `\n\n`;
  });

  const blob = new Blob([report], { type: "text/plain;charset=utf-8" });
  triggerFileDownload(blob, `VSTEP_Speaking_Part3_Complete_Topic_Bank.txt`);
}
