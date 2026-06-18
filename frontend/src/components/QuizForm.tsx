'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { FormProvider, useFieldArray, useForm } from 'react-hook-form';
import { createQuiz } from '@/lib/api';
import { emptyQuestion, quizFormSchema, type QuizFormValues } from '@/lib/schema';
import { QuestionEditor } from './QuestionEditor';

export function QuizForm() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const methods = useForm<QuizFormValues>({
    resolver: zodResolver(quizFormSchema),
    defaultValues: {
      title: '',
      questions: [emptyQuestion('BOOLEAN')],
    },
  });

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = methods;

  const { fields, append, remove } = useFieldArray({ control, name: 'questions' });

  const onSubmit = handleSubmit(async (values) => {
    setSubmitError(null);
    try {
      const quiz = await createQuiz(values);
      router.push(`/quizzes/${quiz.id}`);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Failed to create quiz');
    }
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit} className="space-y-6">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Quiz title</span>
          <input
            {...register('title')}
            placeholder="e.g. General knowledge"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
        </label>

        <div className="space-y-4">
          {fields.map((field, index) => (
            <QuestionEditor
              key={field.id}
              index={index}
              onRemove={() => remove(index)}
              canRemove={fields.length > 1}
            />
          ))}
        </div>

        {typeof errors.questions?.message === 'string' && (
          <p className="text-sm text-red-600">{errors.questions.message}</p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => append(emptyQuestion('BOOLEAN'))}
            className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            + Add question
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-md bg-indigo-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? 'Saving…' : 'Create quiz'}
          </button>
        </div>

        {submitError && (
          <p className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">{submitError}</p>
        )}
      </form>
    </FormProvider>
  );
}
