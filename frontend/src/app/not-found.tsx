import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="flex flex-col items-start gap-4 py-16">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900">Quiz not found</h1>
      <p className="text-slate-600">The quiz you are looking for does not exist or was deleted.</p>
      <Link
        href="/quizzes"
        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
      >
        Back to quizzes
      </Link>
    </section>
  );
}
