import Link from 'next/link';
import { notFound } from 'next/navigation';
import { QuestionView } from '@/components/QuestionView';
import { getQuiz } from '@/lib/api';
import type { Quiz } from '@/lib/types';

export default async function QuizDetailPage({ params }: PageProps<'/quizzes/[id]'>) {
  const { id } = await params;

  let quiz: Quiz;
  try {
    quiz = await getQuiz(id);
  } catch {
    notFound();
  }

  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <Link href="/quizzes" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
          ← Back to quizzes
        </Link>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">{quiz.title}</h1>
        <p className="text-sm text-slate-500">
          {quiz.questions.length} {quiz.questions.length === 1 ? 'question' : 'questions'}
        </p>
      </div>

      <div className="space-y-3">
        {quiz.questions.map((question, index) => (
          <QuestionView key={question.id} question={question} index={index} />
        ))}
      </div>
    </section>
  );
}
