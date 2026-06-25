import { IsEnum, IsInt, IsString, Max, Min } from 'class-validator';

export enum QuizDifficulty {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard',
}

export class GenerateQuizDto {
  @IsString()
  lessonId!: string;

  @IsEnum(QuizDifficulty)
  difficulty!: QuizDifficulty;

  @IsInt()
  @Min(1)
  @Max(20)
  questionCount!: number;
}
