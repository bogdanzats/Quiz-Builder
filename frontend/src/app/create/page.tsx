import { QuizForm } from '@/components/QuizForm';

export default function CreateQuizPage() {
  return (
    <section className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Create a quiz</h1>
        <p className="text-sm text-slate-600">
          Add a title and at least one question. Each question can be true/false, a short answer or
          multiple choice.
        </p>
      </div>
      <QuizForm />
    </section>
  );
}
