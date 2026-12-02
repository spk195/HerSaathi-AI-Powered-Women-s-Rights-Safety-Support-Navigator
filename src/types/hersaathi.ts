export type SectionId =
  | "home"
  | "identify"
  | "rights"
  | "support"
  | "protect"
  | "consentclarity";

export type ProblemCategoryId =
  | "family"
  | "workplace"
  | "property"
  | "senior"
  | "cybercrime"
  | "safety";

export interface ProblemSubOption {
  id: string;
  label: string;
  immediateAdvice: string;
  recommendedSteps: string[];
  rightsTopicId: string;
  supportCategory: SupportCategory | "All";
  digitalSectionId?: string;
}

export interface ProblemCategory {
  id: ProblemCategoryId;
  title: string;
  shortLabel: string;
  description: string;
  examples: string[];
  subOptions: ProblemSubOption[];
}

export interface LegalSource {
  label: string;
  url: string;
}

export interface RightsTopic {
  id: string;
  title: string;
  categoryLabel: string;
  plainSummary: string;
  keyLaws: string[];
  whatItMeansForYou: string[];
  practicalFirstSteps: string[];
  officialSources: LegalSource[];
}

export type SupportCategory =
  | "Women Helplines"
  | "Legal Aid"
  | "Cybercrime Support"
  | "NGOs & Community"
  | "Emergency Services";

export interface SupportResource {
  id: string;
  name: string;
  category: SupportCategory;
  phone?: string;
  hours: string;
  coverage: string;
  description: string;
  officialUrl: string;
  urlLabel: string;
  verifiedType: "Government Portal" | "Statutory Body" | "National Helpline" | "NGO / Support";
}

export interface DigitalChecklistItem {
  id: string;
  text: string;
  tip: string;
}

export interface DigitalSafetyTopic {
  id: string;
  title: string;
  subtitle: string;
  overview: string;
  keyRisks: string[];
  checklist: DigitalChecklistItem[];
  reportingSteps: {
    label: string;
    detail: string;
    url?: string;
  }[];
}

export interface AnalysisSection {
  summary: string;
  points: string[];
}

export interface PermissionVerdict {
  permission: string;
  verdict: "Necessary" | "Optional" | "Red Flag";
  reason: string;
  actionTip: string;
}

export interface ConsentAnalysisResult {
  summary: string;
  whatCollected: AnalysisSection;
  whyCollected: AnalysisSection;
  howUsed: AnalysisSection;
  isShared: AnalysisSection;
  userChoices: AnalysisSection;
  unclearOrMissing: AnalysisSection;
  permissionChecks: PermissionVerdict[];
  indiaContextNote: string;
}

export interface StandalonePermissionResult {
  overallAssessment: string;
  checks: {
    permission: string;
    verdict: "Necessary" | "Optional" | "Red Flag";
    explanation: string;
    recommendation: string;
  }[];
}

export type ProblemConcernCategory =
  | "Domestic violence or family abuse"
  | "Dowry harassment"
  | "Workplace sexual harassment"
  | "Cybercrime or online harassment"
  | "Stalking or threats"
  | "Property, inheritance or Streedhan"
  | "Marriage, divorce or maintenance"
  | "Child-related concerns"
  | "Financial fraud or exploitation"
  | "Senior citizen abuse"
  | "Discrimination"
  | "Other legal or personal concerns";

export type ProblemAnalyzerMode = "live" | "demo";

export interface ProblemLawOption {
  lawName: string;
  sectionsOrProvisions: string;
  verificationStatus: "Verified Core Statute" | "Requires Legal Verification";
  verificationNote: string;
  simpleExplanation: string;
}

export interface ProblemSupportSuggestion {
  id: string;
  name: string;
  whyItHelps: string;
  phone?: string;
  hours: string;
  coverage: string;
  officialUrl?: string;
  urlLabel?: string;
  email?: string;
  verifiedType: string;
}

export interface ProblemAnalysisResult {
  concern: {
    primaryCategory: ProblemConcernCategory;
    secondaryConcerns: string[];
    immediateDanger: boolean;
    dangerAssessment: string;
    plainExplanation: string;
    followUpQuestions: string[];
  };
  safetyGuidance?: {
    headline: string;
    steps: string[];
  };
  legalOptions: {
    overview: string;
    relevantLaws: ProblemLawOption[];
    possibleRemedies: string[];
    whereToApproach: string[];
    practicalNextSteps: string[];
    disclaimer: string;
    relatedRightsTopicId: string;
    relatedDigitalTopicId?: string;
    suggestConsentClarity?: boolean;
  };
  support: {
    locationNote: string;
    recommendedResourceIds: string[];
    whyByResourceId: Record<string, string>;
    includeTelanganaScw?: boolean;
    telanganaScwReason?: string;
  };
}

