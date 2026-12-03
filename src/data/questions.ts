import { Question } from '../types/quiz';
import { questionsGroupA } from './questionsGroupA';
import { questionsGroupB } from './questionsGroupB';

export const QUESTIONS: Question[] = [...questionsGroupA, ...questionsGroupB];
