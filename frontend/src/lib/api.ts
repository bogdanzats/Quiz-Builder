import type { QuizFormValues } from './schema';
import type { Quiz, QuizListItem } from './types';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });

  if (!res.ok) {
    let message = `Request failed with status ${res.status}`;
    try {
      const body = await res.json();
      if (body?.error) message = body.error;
    } catch {
      // response had no JSON body
    }
    throw new Error(message);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return res.json() as Promise<T>;
}

// Maps the flat form shape into the discriminated payload the API expects.
function toCreatePayload(values: QuizFormValues) {
  return {
    title: values.title,
    questions: values.questions.map((question) => {
      switch (question.type) {
        case 'BOOLEAN':
          return {
            type: 'BOOLEAN' as const,
            text: question.text,
            booleanAnswer: question.booleanAnswer,
          };
        case 'INPUT':
          return {
            type: 'INPUT' as const,
            text: question.text,
            inputAnswer: question.inputAnswer,
          };
        case 'CHECKBOX':
          return {
            type: 'CHECKBOX' as const,
            text: question.text,
            options: question.options,
          };
      }
    }),
  };
}

export function createQuiz(values: QuizFormValues): Promise<Quiz> {
  return request<Quiz>('/quizzes', {
    method: 'POST',
    body: JSON.stringify(toCreatePayload(values)),
  });
}

export function listQuizzes(): Promise<QuizListItem[]> {
  return request<QuizListItem[]>('/quizzes', { cache: 'no-store' });
}

export function getQuiz(id: string): Promise<Quiz> {
  return request<Quiz>(`/quizzes/${id}`, { cache: 'no-store' });
}

export function deleteQuiz(id: string): Promise<void> {
  return request<void>(`/quizzes/${id}`, { method: 'DELETE' });
}
