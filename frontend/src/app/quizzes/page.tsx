'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { deleteQuiz, listQuizzes } from '@/lib/api';
import type { QuizListItem } from '@/lib/types';

export default function QuizzesPage() {
  const [quizzes, setQuizzes] = useState<QuizListItem[]>([]);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    listQuizzes()
      .then((data) => {
        setQuizzes(data);
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  async function handleDelete(id: string) {
    if (!confirm('Delete this quiz? This cannot be undone.')) return;
    setDeletingId(id);
    try {
      await deleteQuiz(id);
      setQuizzes((current) => current.filter((quiz) => quiz.id !== id));
    } catch {
      alert('Failed to delete quiz. Please try again.');
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">All quizzes</h1>
        <Link
          href="/create"
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          Create quiz
        </Link>
      </div>

      {status === 'loading' && <p className="text-sm text-slate-500">Loading quizzes…</p>}

      {status === 'error' && (
        <p className="rounded-md bg-red-50 px-4 py-3 text-sm text-red-700">
          Could not load quizzes. Make sure the backend API is running.
        </p>
      )}

      {status === 'ready' && quizzes.length === 0 && (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <p className="text-slate-600">No quizzes yet.</p>
          <Link href="/create" className="mt-2 inline-block text-sm font-medium text-indigo-600">
            Create your first quiz →
          </Link>
        </div>
      )}

      {status === 'ready' && quizzes.length > 0 && (
        <ul className="space-y-3">
          {quizzes.map((quiz) => (
            <li
              key={quiz.id}
              className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-4 py-3 transition hover:border-slate-300"
            >
              <Link href={`/quizzes/${quiz.id}`} className="min-w-0 flex-1">
                <p className="truncate font-medium text-slate-900">{quiz.title}</p>
                <p className="text-sm text-slate-500">
                  {quiz.questionCount} {quiz.questionCount === 1 ? 'question' : 'questions'}
                </p>
              </Link>
              <button
                type="button"
                onClick={() => handleDelete(quiz.id)}
                disabled={deletingId === quiz.id}
                aria-label={`Delete ${quiz.title}`}
                className="ml-4 rounded-md p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="h-5 w-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"
                  />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
