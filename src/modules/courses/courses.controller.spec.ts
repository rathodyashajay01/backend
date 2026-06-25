import { Test, TestingModule } from '@nestjs/testing';
import { CoursesController } from './courses.controller';
import { beforeEach, describe, it, expect } from '@jest/globals';

describe('CoursesController', () => {
  let controller: CoursesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CoursesController],
    }).compile();

    controller = module.get<CoursesController>(CoursesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
