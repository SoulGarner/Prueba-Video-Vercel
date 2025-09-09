export interface SessionMomentActivity {
  activity: string;
  resources: string;
  time: string;
}

export interface SessionMoments {
  inicio: [SessionMomentActivity, SessionMomentActivity];
  desarrollo: [SessionMomentActivity, SessionMomentActivity];
  cierre: [SessionMomentActivity];
}

export interface RubricLevel {
  levelName: string;
  description: string;
}

export interface RubricCriterion {
  criterion: string;
  levels: [RubricLevel, RubricLevel, RubricLevel, RubricLevel];
}

export interface SessionData {
  sessionTitle: string;
  competencies: string[];
  performances: string[];
  evaluationCriteria: string[];
  transversalPerformances: string[];
  transversalEvaluationCriteria: string[];
  evidence: [string];
  evaluationInstrument: [string];
  sessionMoments: SessionMoments;
  rubricGestiona: RubricCriterion[];
  rubricCurso: RubricCriterion[];
}

export interface FormInput {
  course: string;
  grade: string;
  teacher: string;
  section: string;
  sessionNumber: string;
  sessionTopic: string;
}