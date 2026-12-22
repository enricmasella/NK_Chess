
export interface LearningPath {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  level: "beginner" | "intermediate" | "advanced";
  accent: string;
  courseIds: string[];
}

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: "cimientos",
    title: "Cimientos del Ajedrez",
    subtitle: "De 0 a 1200 ELO",
    description: "Las reglas del buen desarrollo, los mates más comunes, una primera apertura con blancas y los finales básicos.",
    level: "beginner",
    accent: "#f39c12",
    courseIds: ["basics", "beginner-openings", "common-checkmates", "italian-center", "beginner-endgames"],
  },
  {
    id: "ataque-total",
    title: "Ataque Total & Gambitos",
    subtitle: "Agresividad y Rupturas",
    description: "Aprende a desequilibrar la partida desde la jugada dos con aperturas punzantes y ataques directos al rey rival.",
    level: "intermediate",
    accent: "#e74c3c",
    courseIds: ["danish", "smith-morra", "center-game", "latvian", "budapest"],
  },
  {
    id: "maestria-siciliana",
    title: "Maestría Siciliana",
    subtitle: "El repertorio negro definitivo",
    description: "Un repertorio siciliano contra 1.e4: Cuatro Caballos, Dragón y Kalashnikov, y qué hacer cuando el blanco evita la variante abierta.",
    level: "advanced",
    accent: "#9b59b6",
    courseIds: ["four-knights-sicilian", "dragon", "kalashnikov", "anti-sicilian-black"],
  },
  {
    id: "peon-rey-blancas",
    title: "Repertorio 1.e4 Pro",
    subtitle: "Blancas implacables",
    description: "Construye un repertorio completo con blancas basado en 1.e4 dominando las respuestas principales del negro.",
    level: "intermediate",
    accent: "#3498db",
    courseIds: ["vienna", "ruy-lopez", "e4-sicilian", "e4-parts3", "exchange-caro"],
  },
];
