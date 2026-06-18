import { z } from 'zod';

export const questionTypes = ['BOOLEAN', 'INPUT', 'CHECKBOX'] as const;

export const optionSchema = z.object({
  text: z.string().trim().min(1, 'Option text is required'),
  isCorrect: z.boolean(),
});

// A single flat question shape used by the form. Type-specific fields are
// validated conditionally in `superRefine` so every field-array item keeps a
// consistent shape for react-hook-form.
export const questionFormSchema = z
  .object({
    type: z.enum(questionTypes),
    text: z.string().trim().min(1, 'Question text is required'),
    booleanAnswer: z.boolean(),
    inputAnswer: z.string(),
    options: z.array(optionSchema),
  })
  .superRefine((question, ctx) => {
    if (question.type === 'INPUT' && question.inputAnswer.trim().length === 0) {
      ctx.addIssue({
        code: 'custom',
        message: 'Expected answer is required',
        path: ['inputAnswer'],
      });
    }

    if (question.type === 'CHECKBOX') {
      if (question.options.length < 2) {
        ctx.addIssue({
          code: 'custom',
          message: 'Provide at least two options',
          path: ['options'],
        });
      }
      if (!question.options.some((option) => option.isCorrect)) {
        ctx.addIssue({
          code: 'custom',
          message: 'Mark at least one option as correct',
          path: ['options'],
        });
      }
    }
  });

export const quizFormSchema = z.object({
  title: z.string().trim().min(1, 'Quiz title is required'),
  questions: z.array(questionFormSchema).min(1, 'Add at least one question'),
});

export type QuizFormValues = z.infer<typeof quizFormSchema>;
export type QuestionFormValues = z.infer<typeof questionFormSchema>;

export const emptyQuestion = (
  type: QuestionFormValues['type'] = 'BOOLEAN',
): QuestionFormValues => ({
  type,
  text: '',
  booleanAnswer: true,
  inputAnswer: '',
  options:
    type === 'CHECKBOX'
      ? [
          { text: '', isCorrect: false },
          { text: '', isCorrect: false },
        ]
      : [],
});
