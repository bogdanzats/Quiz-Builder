import { Request, Response } from 'express';
import { NotFoundError } from '../errors';
import { createQuizSchema } from './quiz.schema';
import * as quizService from './quiz.service';

export async function createQuizHandler(req: Request, res: Response) {
  const data = createQuizSchema.parse(req.body);
  const quiz = await quizService.createQuiz(data);
  res.status(201).json(quiz);
}

export async function listQuizzesHandler(_req: Request, res: Response) {
  const quizzes = await quizService.listQuizzes();
  res.json(quizzes);
}

export async function getQuizHandler(req: Request, res: Response) {
  const quiz = await quizService.getQuizById(req.params.id);
  if (!quiz) {
    throw new NotFoundError('Quiz not found');
  }
  res.json(quiz);
}

export async function deleteQuizHandler(req: Request, res: Response) {
  try {
    await quizService.deleteQuiz(req.params.id);
  } catch {
    throw new NotFoundError('Quiz not found');
  }
  res.status(204).send();
}
