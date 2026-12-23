export interface CreateAnswerInput {
  text: string;
  isCorrect: boolean;
}

export interface CreateQuestionInput {
  text: string;
  answers: CreateAnswerInput[];
}

export interface CreateQuestionsBulkInput {
  questions: CreateQuestionInput[];
}
