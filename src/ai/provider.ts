/**
 * AI integration boundary (NOT CONNECTED).
 *
 * The Atelier ships without any AI service. This interface describes what a
 * future content-generation or examiner service would implement. Whatever it
 * returns must go through the review queue (`CurriculumDraft` / a draft
 * lesson) and be accepted by the learner before it becomes curriculum.
 *
 * The UI checks `aiProvider.available` and shows disabled controls with an
 * explanation when it is false. Nothing in the app pretends to call a model.
 */
import type { DraftNode, ID, Lesson, NodeKind, Question } from '../domain/types';

export interface GenerateOutlineRequest {
  subjectName: string;
  scope: string;
  level: string;
  priorKnowledge: string;
  parentKind: NodeKind | null;
}

export interface ExplanationFeedback {
  /** Points from the rubric judged present. */
  satisfied: number[];
  missingReasoning: string[];
  followUp?: string;
  /** Must be shown to the learner: model output is not verified. */
  disclaimer: string;
}

export interface AIProvider {
  readonly available: boolean;
  readonly name: string;
  generateOutline(req: GenerateOutlineRequest): Promise<DraftNode[]>;
  draftLesson(nodeId: ID, context: string): Promise<Omit<Lesson, 'id' | 'provenance' | 'updatedAt'>>;
  draftQuestions(nodeId: ID, count: number): Promise<Omit<Question, 'id' | 'provenance'>[]>;
  evaluateExplanation(q: Question, answer: string): Promise<ExplanationFeedback>;
}

const notConnected = () => Promise.reject(new Error('No AI provider is connected to The Atelier.'));

export const aiProvider: AIProvider = {
  available: false,
  name: 'None',
  generateOutline: notConnected,
  draftLesson: notConnected,
  draftQuestions: notConnected,
  evaluateExplanation: notConnected,
};
