import { IsString, IsObject } from 'class-validator';

export class SubmitQuizDto {
  @IsString()
  userId!: string;

  @IsObject()
  answers!: Record<string, string>;
}
