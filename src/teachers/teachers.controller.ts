import { Controller, Get, Query, Param, UseGuards, ParseIntPipe, DefaultValuePipe } from '@nestjs/common';
import { TeachersService } from './teachers.service';
import { AuthGuard } from '../auth/auth.guard';

@UseGuards(AuthGuard)
@Controller('teachers')
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}

  @Get()
  getTeachers(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('search') search?: string,
    @Query('department') department?: string,
  ) {
    return this.teachersService.findAll(page, limit, search, department);
  }

  @Get(':id')
  getTeacherById(@Param('id') id: string) {
    return this.teachersService.findOne(id);
  }

  @Get(':id/evaluations')
  getTeacherEvaluations(
    @Param('id') teacherId: string,
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ) {
    return this.teachersService.findEvaluations(teacherId, page, limit);
  }
}