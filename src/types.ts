export type EngineeringDomain =
  | "Mechanical"
  | "Electrical"
  | "Electronics"
  | "Civil"
  | "Computer Science";

export type SupportedLanguage =
  | "English"
  | "Hindi"
  | "Bengali"
  | "Tamil"
  | "Telugu"
  | "Marathi"
  | "Spanish"
  | "French";

export interface LanguageMeta {
  code: string;
  name: string;
  nativeName: string;
  speechCode: string;
}

export interface DomainMeta {
  id: EngineeringDomain;
  icon: string;
  color: string;
  bgLight: string;
  borderCol: string;
  desc: string;
  keywords: string[];
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  // If sent/received under a specific domain
  domain?: EngineeringDomain;
  language?: SupportedLanguage;
  // Structured data returned by the Gemini AI API
  structuredData?: AIResponse;
  isAudioInput?: boolean;
}

export interface FormulaBreakdown {
  title: string;
  latex: string;
  explanation: string;
}

export interface PracticeQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  userSelectedIndex?: number;
  isSubmitted?: boolean;
}

export interface AIDiagram {
  title: string;
  svgContent: string;
}

export interface AIResponse {
  explanation: string;
  localizedExamples: string[];
  formulaBreakdowns: FormulaBreakdown[];
  practiceQuestions: PracticeQuestion[];
  diagram: AIDiagram;
}

export interface UserSession {
  userId: string;
  username: string;
  email: string;
  preferredLanguage: SupportedLanguage;
  selectedDomain: EngineeringDomain;
  xpPoints: number;
  completedQuizzes: number;
  savedFormulas: string[];
}
