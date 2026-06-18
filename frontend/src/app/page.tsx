import Link from 'next/link';

export default function HomePage() {
  return (
    <section className="flex flex-col items-start gap-6 py-10">
      <div className="space-y-3">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">Build custom quizzes</h1>
        <p className="max-w-xl text-lg text-slate-600">
          Create quizzes with true/false, short answer and multiple choice questions. Browse every
          quiz and inspect its structure in detail.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/create"
          className="rounded-md bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          Create a quiz
        </Link>
        <Link
          href="/quizzes"
          className="rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
        >
          View all quizzes
        </Link>
      </div>
    </section>
  );
}
