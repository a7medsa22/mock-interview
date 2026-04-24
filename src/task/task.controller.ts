import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';
import { Public } from 'src/auth/decorators/public-role.decorator';
import { PaginationDto } from './dto/pagination.dto';
import { GetUser } from 'src/common/decorators/get-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('tasks')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Post()
  @ApiResponse({
    status: 201,
    description: 'The task has been successfully created.',
  })
  @ApiResponse({ status: 403, description: 'Forbidden.' })
  create(@GetUser('id') userId: string, @Body() createTaskDto: CreateTaskDto) {
    return this.taskService.create(userId, createTaskDto);
  }

  @Public() // Keeping @Public but standardizing it usually requires more config, but for now I'll fix the signature.
  @Get()
  @ApiResponse({ status: 200, description: 'Successfully retrieved tasks' })
  findAll(@Query() queryDto: PaginationDto, @GetUser('id') userId: string) {
    return this.taskService.findAll(userId, queryDto);
  }

  @Get(':id')
  @ApiResponse({ status: 200, description: 'Successfully retrieved task' })
  @ApiResponse({ status: 404, description: 'Task not found' })
  findOne(@Param('id') id: string, @GetUser('id') userId: string) {
    return this.taskService.findOne(userId, id);
  }

  @Patch(':id')
  @ApiResponse({ status: 200, description: 'Successfully updated task' })
  @ApiResponse({ status: 404, description: 'Task not found' })
  update(
    @Param('id') id: string,
    @GetUser('id') userId: string,
    @Body() updateTaskDto: UpdateTaskDto,
  ) {
    return this.taskService.update(userId, id, updateTaskDto);
  }

  @Delete(':id')
  @ApiResponse({ status: 200, description: 'Successfully deleted task' })
  @ApiResponse({ status: 404, description: 'Task not found' })
  remove(@Param('id') id: string, @GetUser('id') userId: string) {
    return this.taskService.remove(userId, id);
  }
}
