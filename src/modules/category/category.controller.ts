import {
  Controller,
  Post,
  Get,
  Body,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CategoryService } from './category.service';

@Controller('categories')
export class CategoryController {
  constructor(private categoryService: CategoryService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() body: { name: string }) {
    return this.categoryService.create(body.name);
  }

  @Get()
  findAll() {
    return this.categoryService.findAll();
  }
}
