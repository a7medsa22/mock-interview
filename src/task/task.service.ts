import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { UserService } from 'src/user/user.service';
import { PaginationDto } from './dto/pagination.dto';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepo: Repository<Task>,
    private readonly userService: UserService,
  ) { }

  async create(userId: string, dto: CreateTaskDto) {
    const user = await this.userService.findOne(userId);
    if (!user) throw new NotFoundException('User not found');

    const task = this.taskRepo.create({
      ...dto,
      user: { id: userId },
    });
    return this.taskRepo.save(task);
  }

  async findAll(userId: string, queryDto: PaginationDto) {
    const { limit = 5, offset = 0 } = queryDto;

    // Using findAndCount ensures we get clean numeric values
    const [tasks, total] = await this.taskRepo.findAndCount({
      where: {
        user: { id: userId },
      },
      take: limit,
      skip: offset,
      order: { createdAt: 'DESC' },
      select: {
        id: true,
        title: true,
        status: true,
        createdAt: true,
      },
    });

    return {
      data: tasks,
      total,
      limit,
      offset,
      nextPage: total > limit + offset ? limit + offset : null,
    };
  }

  async findOne(userId: string, id: string) {
    const task = await this.taskRepo.findOne({
      where: {
        id,
        user: { id: userId },
      },
    });

    if (!task)
      throw new NotFoundException('Task not found or unauthorized access');
    return task;
  }

  async update(userId: string, id: string, dto: UpdateTaskDto) {
    const task = await this.findOne(userId, id);
    Object.assign(task, dto);
    return this.taskRepo.save(task);
  }

  async remove(userId: string, id: string) {
    const task = await this.findOne(userId, id);
    await this.taskRepo.remove(task);
    return { message: 'Task successfully deleted' };
  }
}
