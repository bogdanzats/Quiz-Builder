import { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma';
import { CreateQuizInput } from './quiz.schema';

function buildQuestionCreateInput(
  questions: CreateQuizInput['questions'],
): Prisma.QuestionCreateWithoutQuizInput[] {
  return questions.map((question, index) => {
    const base = {
      type: question.type,
      text: question.text,
      order: index,
    };

    switch (question.type) {
      case 'BOOLEAN':
        return { ...base, booleanAnswer: question.booleanAnswer };
      case 'INPUT':
        return { ...base, inputAnswer: question.inputAnswer };
      case 'CHECKBOX':
        return {
          ...base,
          options: {
            create: question.options.map((option, optionIndex) => ({
              text: option.text,
              isCorrect: option.isCorrect,
              order: optionIndex,
            })),
          },
        };
    }
  });
}

export async function createQuiz(input: CreateQuizInput) {
  return prisma.quiz.create({
    data: {
      title: input.title,
      questions: {
        create: buildQuestionCreateInput(input.questions),
      },
    },
    include: {
      questions: {
        orderBy: { order: 'asc' },
        include: { options: { orderBy: { order: 'asc' } } },
      },
    },
  });
}

export async function listQuizzes() {
  const quizzes = await prisma.quiz.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true,
      title: true,
      createdAt: true,
      _count: { select: { questions: true } },
    },
  });

  return quizzes.map(({ _count, ...quiz }) => ({
    ...quiz,
    questionCount: _count.questions,
  }));
}

export async function getQuizById(id: string) {
  return prisma.quiz.findUnique({
    where: { id },
    include: {
      questions: {
        orderBy: { order: 'asc' },
        include: { options: { orderBy: { order: 'asc' } } },
      },
    },
  });
}

export async function deleteQuiz(id: string) {
  return prisma.quiz.delete({ where: { id } });
}
