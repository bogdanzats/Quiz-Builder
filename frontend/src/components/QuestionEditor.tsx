'use client';

import { useFieldArray, useFormContext, useWatch } from 'react-hook-form';
import type { QuizFormValues } from '@/lib/schema';
import { emptyQuestion, questionTypes } from '@/lib/schema';

const typeLabels: Record<QuizFormValues['questions'][number]['type'], string> = {
  BOOLEAN: 'True / False',
  INPUT: 'Short answer',
  CHECKBOX: 'Multiple choice',
};

interface QuestionEditorProps {
  index: number;
  onRemove: () => void;
  canRemove: boolean;
}

export function QuestionEditor({ index, onRemove, canRemove }: QuestionEditorProps) {
  const {
    register,
    control,
    setValue,
    formState: { errors },
  } = useFormContext<QuizFormValues>();

  const type = useWatch({ control, name: `questions.${index}.type` });

  const {
    fields: optionFields,
    append: appendOption,
    remove: removeOption,
  } = useFieldArray({ control, name: `questions.${index}.options` });

  const questionErrors = errors.questions?.[index];

  function handleTypeChange(nextType: QuizFormValues['questions'][number]['type']) {
    const defaults = emptyQuestion(nextType);
    setValue(`questions.${index}.type`, nextType);
    setValue(`questions.${index}.options`, defaults.options);
  }

  return (
    <fieldset className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-500">Question {index + 1}</span>
        <button
          type="button"
          onClick={onRemove}
          disabled={!canRemove}
          className="text-sm font-medium text-red-600 transition hover:text-red-700 disabled:cursor-not-allowed disabled:text-slate-300"
        >
          Remove
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Question type</span>
          <select
            {...register(`questions.${index}.type`)}
            onChange={(event) =>
              handleTypeChange(event.target.value as QuizFormValues['questions'][number]['type'])
            }
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          >
            {questionTypes.map((value) => (
              <option key={value} value={value}>
                {typeLabels[value]}
              </option>
            ))}
          </select>
        </label>

        <label className="block sm:col-span-2">
          <span className="mb-1 block text-sm font-medium text-slate-700">Question text</span>
          <input
            {...register(`questions.${index}.text`)}
            placeholder="e.g. Is the sky blue?"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          {questionErrors?.text && (
            <p className="mt-1 text-sm text-red-600">{questionErrors.text.message}</p>
          )}
        </label>
      </div>

      {type === 'BOOLEAN' && (
        <div className="mt-4">
          <span className="mb-2 block text-sm font-medium text-slate-700">Correct answer</span>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="radio"
                value="true"
                {...register(`questions.${index}.booleanAnswer`, {
                  setValueAs: (value) => value === 'true' || value === true,
                })}
                defaultChecked
                className="h-4 w-4 text-indigo-600"
              />
              True
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-700">
              <input
                type="radio"
                value="false"
                {...register(`questions.${index}.booleanAnswer`, {
                  setValueAs: (value) => value === 'true' || value === true,
                })}
                className="h-4 w-4 text-indigo-600"
              />
              False
            </label>
          </div>
        </div>
      )}

      {type === 'INPUT' && (
        <label className="mt-4 block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Expected answer</span>
          <input
            {...register(`questions.${index}.inputAnswer`)}
            placeholder="e.g. Paris"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          {questionErrors?.inputAnswer && (
            <p className="mt-1 text-sm text-red-600">{questionErrors.inputAnswer.message}</p>
          )}
        </label>
      )}

      {type === 'CHECKBOX' && (
        <div className="mt-4 space-y-3">
          <span className="block text-sm font-medium text-slate-700">
            Options (check the correct ones)
          </span>
          {optionFields.map((option, optionIndex) => (
            <div key={option.id} className="flex items-center gap-3">
              <input
                type="checkbox"
                {...register(`questions.${index}.options.${optionIndex}.isCorrect`)}
                className="h-4 w-4 rounded text-indigo-600"
              />
              <input
                {...register(`questions.${index}.options.${optionIndex}.text`)}
                placeholder={`Option ${optionIndex + 1}`}
                className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={() => removeOption(optionIndex)}
                disabled={optionFields.length <= 2}
                className="text-sm text-red-600 transition hover:text-red-700 disabled:cursor-not-allowed disabled:text-slate-300"
              >
                ✕
              </button>
            </div>
          ))}
          {typeof questionErrors?.options?.message === 'string' && (
            <p className="text-sm text-red-600">{questionErrors.options.message}</p>
          )}
          <button
            type="button"
            onClick={() => appendOption({ text: '', isCorrect: false })}
            className="text-sm font-medium text-indigo-600 transition hover:text-indigo-700"
          >
            + Add option
          </button>
        </div>
      )}
    </fieldset>
  );
}
