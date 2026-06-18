import type { Question } from '@/lib/types';

const typeLabels: Record<Question['type'], string> = {
  BOOLEAN: 'True / False',
  INPUT: 'Short answer',
  CHECKBOX: 'Multiple choice',
};

function CheckIcon({ checked }: { checked: boolean }) {
  return (
    <span
      className={`flex h-4 w-4 items-center justify-center rounded border text-[10px] ${
        checked ? 'border-green-600 bg-green-600 text-white' : 'border-slate-300 text-transparent'
      }`}
    >
      ✓
    </span>
  );
}

export function QuestionView({ question, index }: { question: Question; index: number }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="mb-2 flex items-center justify-between gap-3">
        <h3 className="font-medium text-slate-900">
          {index + 1}. {question.text}
        </h3>
        <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
          {typeLabels[question.type]}
        </span>
      </div>

      {question.type === 'BOOLEAN' && (
        <p className="text-sm text-slate-600">
          Correct answer:{' '}
          <span className="font-medium text-slate-900">
            {question.booleanAnswer ? 'True' : 'False'}
          </span>
        </p>
      )}

      {question.type === 'INPUT' && (
        <p className="text-sm text-slate-600">
          Expected answer:{' '}
          <span className="font-medium text-slate-900">{question.inputAnswer}</span>
        </p>
      )}

      {question.type === 'CHECKBOX' && (
        <ul className="space-y-1.5">
          {question.options.map((option) => (
            <li key={option.id} className="flex items-center gap-2 text-sm text-slate-700">
              <CheckIcon checked={option.isCorrect} />
              <span className={option.isCorrect ? 'font-medium text-slate-900' : ''}>
                {option.text}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
