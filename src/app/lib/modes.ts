import type { AnalysisMode } from "@/app/types/analysis";

export interface AnalysisModeConfig {
  id: AnalysisMode;
  title: string;
  shortDescription: string;
  criticalFocus: string;
  placeholderExample: string;
}

export const ANALYSIS_MODES: AnalysisModeConfig[] = [
  {
    id: "idea-analysis",
    title: "Análisis de ideas",
    shortDescription:
      "Evalúa una idea de negocio, aplicación o proyecto con mirada objetiva.",
    criticalFocus:
      "Identifica supuestos no validados, propuesta de valor difusa y puntos ciegos iniciales.",
    placeholderExample:
      "Ej.: Una app web para que equipos pequeños prioricen tareas según impacto y esfuerzo.",
  },
  {
    id: "devils-advocate",
    title: "Abogado del diablo",
    shortDescription:
      "Cuestiona la propuesta y busca argumentos en contra o motivos de fallo.",
    criticalFocus:
      "Desafía el entusiasmo inicial, expone objeciones reales y señala dónde el plan puede romperse.",
    placeholderExample:
      "Ej.: Un marketplace local de servicios técnicos sin comisiones durante el primer año.",
  },
  {
    id: "project-evaluation",
    title: "Evaluación de proyectos",
    shortDescription:
      "Analiza viabilidad, dificultades, recursos necesarios y oportunidades.",
    criticalFocus:
      "Examina alcance, complejidad técnica/operativa, dependencias y pasos realistas para avanzar.",
    placeholderExample:
      "Ej.: Lanzar un MVP en 4 semanas con un desarrollador y presupuesto acotado.",
  },
];

export const ANALYSIS_MODE_MAP: Record<AnalysisMode, AnalysisModeConfig> =
  ANALYSIS_MODES.reduce(
    (acc, mode) => {
      acc[mode.id] = mode;
      return acc;
    },
    {} as Record<AnalysisMode, AnalysisModeConfig>
  );

export function getAnalysisModeConfig(mode: AnalysisMode): AnalysisModeConfig {
  return ANALYSIS_MODE_MAP[mode];
}