export type AnalysisMode =
  | "idea-analysis"
  | "devils-advocate"
  | "project-evaluation";

export interface AnalysisRequest {
  idea: string;
  mode: AnalysisMode;
}

export interface AnalysisResult {
  mode: AnalysisMode;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  risks: string[];
  opportunities: string[];
  recommendations: string[];
  criticalConclusion: string;
  insufficientContext: boolean;
  missingInformationNote?: string;
}