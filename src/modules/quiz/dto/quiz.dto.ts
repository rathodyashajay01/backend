import { IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateQuizDto {
  @IsString()
  title!: string;

  @IsString()
  courseId!: string;

  @IsOptional()
  @IsNumber()
  passingMark?: number;
}
